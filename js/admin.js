/* ==========================================================================
   NŌR & CLAY — Supabase Admin Dashboard Controller
   ========================================================================== */

(function () {
    'use strict';

    const FALLBACK_IMG = 'https://placehold.co/600x750/E6DEC8/2C2523?text=Nor+%26+Clay';

    let adminProducts = [];
    let searchQuery = '';
    let categoryFilter = 'all';
    let pendingDeleteProduct = null;
    let isEditingMode = false;
    let authSubscription = null;

    /* ----------------------------------------------------------------------
       Toast Helper
       ---------------------------------------------------------------------- */
    function showToast(message, icon = 'ph-sparkle') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'nc-toast px-4 py-3 rounded-2xl flex items-center gap-3 text-xs sm:text-sm transform transition-all duration-300 translate-y-2 opacity-0 pointer-events-auto';
        const iconEl = document.createElement('i');
        iconEl.className = `ph-fill ${icon} text-terracotta-light text-lg shrink-0`;
        const textEl = document.createElement('span');
        textEl.textContent = message;
        toast.appendChild(iconEl);
        toast.appendChild(textEl);
        container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.remove('translate-y-2', 'opacity-0');
        });

        setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-y-2');
            setTimeout(() => toast.remove(), 300);
        }, 3200);
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /* ----------------------------------------------------------------------
       View Switching (Setup / Login / Dashboard)
       ---------------------------------------------------------------------- */
    function showView(view) {
        const setupEl = document.getElementById('setup-section');
        const loginEl = document.getElementById('login-section');
        const dashEl = document.getElementById('dashboard-section');
        const signOutBtn = document.getElementById('admin-signout-btn');

        setupEl.classList.toggle('hidden', view !== 'setup');
        loginEl.classList.toggle('hidden', view !== 'login');
        dashEl.classList.toggle('hidden', view !== 'dashboard');
        signOutBtn.classList.toggle('hidden', view !== 'dashboard');

        const usingLocalKeys = NCSupabase.isConfigured() && !NCSupabase.isHardcodedConfigured();
        document.getElementById('reset-local-config-btn').classList.toggle('hidden', !usingLocalKeys);
        document.getElementById('local-config-notice').classList.toggle('hidden', !usingLocalKeys);
    }

    async function bootstrapAuth() {
        if (!NCSupabase.isConfigured()) {
            showView('setup');
            return;
        }

        const client = NCSupabase.getClient();
        if (!client) {
            showView('setup');
            return;
        }

        if (authSubscription) {
            authSubscription.unsubscribe();
            authSubscription = null;
        }

        const { data: { session } } = await client.auth.getSession();
        if (session && session.user) {
            enterDashboard(session.user);
        } else {
            showView('login');
        }

        const { data: listener } = client.auth.onAuthStateChange((_event, newSession) => {
            if (newSession && newSession.user) {
                enterDashboard(newSession.user);
            } else if (NCSupabase.isConfigured()) {
                showView('login');
            }
        });
        authSubscription = listener ? listener.subscription : null;
    }

    async function enterDashboard(user) {
        document.getElementById('admin-user-email').textContent = user.email || '';
        showView('dashboard');
        await loadAdminProducts();
    }

    /* ----------------------------------------------------------------------
       Data Loading & Rendering
       ---------------------------------------------------------------------- */
    async function loadAdminProducts() {
        const client = NCSupabase.getClient();
        const grid = document.getElementById('admin-products-grid');
        if (!client || !grid) return;

        grid.innerHTML = `
            <div class="col-span-full py-14 text-center bg-alabaster/60 rounded-3xl border border-sand text-sm text-charcoal/80">
                <i class="ph ph-spinner-gap animate-spin text-2xl text-terracotta inline-block mb-2"></i>
                <p>${escapeHtml(NCApp.t('admin.loadingProducts'))}</p>
            </div>
        `;

        const { data, error } = await client
            .from('products')
            .select('*')
            .order('sort_order', { ascending: true })
            .order('created_at', { ascending: false });

        if (error) {
            grid.innerHTML = `
                <div class="col-span-full py-12 px-6 text-center bg-terracotta/10 rounded-3xl border border-terracotta/30 text-sm text-espresso">
                    <i class="ph ph-warning-circle text-3xl text-terracotta mb-2 inline-block"></i>
                    <p class="font-medium">${escapeHtml(error.message)}</p>
                </div>
            `;
            return;
        }

        adminProducts = (data || []).map(row => ({
            raw: row,
            mapped: NCSupabase.mapRowToProduct(row)
        }));

        updateKPIs();
        renderAdminProducts();
    }

    function updateKPIs() {
        const total = adminProducts.length;
        const active = adminProducts.filter(p => p.mapped.isActive).length;
        const hidden = total - active;
        const avg = total > 0
            ? Math.round(adminProducts.reduce((sum, p) => sum + p.mapped.price, 0) / total)
            : 0;

        document.getElementById('kpi-total').textContent = total;
        document.getElementById('kpi-active').textContent = active;
        document.getElementById('kpi-hidden').textContent = hidden;
        document.getElementById('kpi-avg-price').textContent = NCApp.formatPrice(avg);
    }

    function renderAdminProducts() {
        const grid = document.getElementById('admin-products-grid');
        if (!grid) return;

        const filtered = adminProducts.filter(({ mapped }) => {
            const matchesCat = categoryFilter === 'all' || mapped.category === categoryFilter;
            const matchesSearch = NCApp.matchesLocalizedSearch(mapped, searchQuery);
            return matchesCat && matchesSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full py-16 text-center bg-alabaster/70 rounded-3xl border border-sand">
                    <i class="ph ph-flame text-4xl text-terracotta mb-2"></i>
                    <h3 class="font-serif text-2xl text-espresso">${escapeHtml(NCApp.t('admin.noProductsTitle'))}</h3>
                    <p class="text-xs text-charcoal/80 mt-1">${escapeHtml(NCApp.t('admin.noProductsSub'))}</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filtered.map(({ mapped }) => {
            const loc = NCApp.translateProduct(mapped);
            const isAr = NCApp.getLang() === 'ar';
            const secondaryTitle = isAr ? mapped.name : mapped.nameAr;
            const statusClass = mapped.isActive
                ? 'bg-sage/20 text-sage-dark border border-sage/30'
                : 'bg-terracotta/15 text-terracotta border border-terracotta/30';
            const statusText = mapped.isActive ? NCApp.t('admin.statusActive') : NCApp.t('admin.statusHidden');
            const toggleLabel = mapped.isActive ? NCApp.t('admin.hideBtn') : NCApp.t('admin.showBtn');
            const toggleIcon = mapped.isActive ? 'ph-eye-slash' : 'ph-eye';

            return `
            <article class="bg-cream rounded-3xl border border-sand shadow-soft overflow-hidden flex flex-col justify-between">
                <div class="p-4 flex gap-4">
                    <div class="relative w-24 h-28 rounded-2xl overflow-hidden bg-alabaster border border-sand shrink-0">
                        <img src="${escapeHtml(mapped.image || FALLBACK_IMG)}" alt="${escapeHtml(loc.name)}"
                             onerror="this.src='${FALLBACK_IMG}'"
                             class="w-full h-full object-cover">
                        <span class="absolute top-1.5 start-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full nc-photo-pill">
                            #${mapped.sortOrder}
                        </span>
                    </div>

                    <div class="flex-1 min-w-0 space-y-1">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[11px] uppercase tracking-wider text-sage-dark font-semibold truncate">${escapeHtml(loc.category)}</span>
                            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${statusClass}">${escapeHtml(statusText)}</span>
                        </div>
                        <h3 class="font-serif text-xl text-espresso leading-snug truncate">${escapeHtml(loc.name)}</h3>
                        ${secondaryTitle && secondaryTitle !== loc.name
                            ? `<p class="text-xs text-charcoal/75 truncate">${escapeHtml(secondaryTitle)}</p>`
                            : ''}
                        <p class="text-[11px] text-charcoal/80 truncate">
                            <i class="ph-fill ph-drop text-terracotta"></i> ${escapeHtml(loc.defaultScent)} • ${escapeHtml(loc.defaultColor)}
                        </p>
                    </div>
                </div>

                <!-- Quick Inline Price Update -->
                <div class="px-4 py-3 bg-alabaster/70 border-y border-sand/80 flex items-center gap-2">
                    <label for="quick-price-${escapeHtml(mapped.id)}" class="text-[11px] font-semibold text-charcoal whitespace-nowrap">
                        ${escapeHtml(NCApp.t('admin.quickPriceLabel'))}
                    </label>
                    <input id="quick-price-${escapeHtml(mapped.id)}" type="number" min="0" step="1" value="${mapped.price}"
                        class="quick-price-input w-24 px-2.5 py-1.5 rounded-xl bg-cream border border-sand text-xs font-semibold text-espresso focus:outline-none focus:border-terracotta">
                    <button type="button" data-action="save-price" data-id="${escapeHtml(mapped.id)}"
                        class="ms-auto px-3 py-1.5 rounded-xl bg-espresso hover:bg-terracotta text-cream text-xs font-medium transition">
                        ${escapeHtml(NCApp.t('admin.savePriceBtn'))}
                    </button>
                </div>

                <!-- Card Actions -->
                <div class="px-4 py-3 flex items-center justify-between gap-2">
                    <button type="button" data-action="edit" data-id="${escapeHtml(mapped.id)}"
                        class="flex-1 py-2 px-3 rounded-xl bg-alabaster hover:bg-sand/80 border border-sand text-xs font-medium text-espresso transition inline-flex items-center justify-center gap-1.5">
                        <i class="ph ph-pencil-simple text-sm"></i>
                        <span>${escapeHtml(NCApp.t('admin.editBtn'))}</span>
                    </button>
                    <button type="button" data-action="toggle" data-id="${escapeHtml(mapped.id)}"
                        class="py-2 px-3 rounded-xl bg-alabaster hover:bg-sand/80 border border-sand text-xs font-medium text-charcoal transition inline-flex items-center gap-1">
                        <i class="ph ${toggleIcon} text-sm"></i>
                        <span>${escapeHtml(toggleLabel)}</span>
                    </button>
                    <button type="button" data-action="delete" data-id="${escapeHtml(mapped.id)}" aria-label="${escapeHtml(NCApp.t('admin.deleteBtn'))}" title="${escapeHtml(NCApp.t('admin.deleteBtn'))}"
                        class="p-2 rounded-xl bg-terracotta/10 hover:bg-terracotta/25 text-terracotta transition">
                        <i class="ph ph-trash text-base"></i>
                    </button>
                </div>
            </article>
        `;
        }).join('');
    }

    /* ----------------------------------------------------------------------
       Quick Actions (Price Update, Visibility Toggle, Delete)
       ---------------------------------------------------------------------- */
    async function handleQuickPriceSave(productId, buttonEl) {
        const input = document.getElementById(`quick-price-${productId}`);
        const newPrice = parseInt(input && input.value, 10);
        if (!Number.isFinite(newPrice) || newPrice < 0) return;

        const client = NCSupabase.getClient();
        if (!client) return;

        buttonEl.disabled = true;
        const { error } = await client
            .from('products')
            .update({ price: newPrice })
            .eq('id', productId);

        buttonEl.disabled = false;
        if (error) {
            showToast(error.message, 'ph-warning-circle');
            return;
        }

        const item = adminProducts.find(p => p.mapped.id === productId);
        if (item) {
            item.mapped.price = newPrice;
            item.raw.price = newPrice;
        }
        updateKPIs();
        showToast(NCApp.t('admin.toastPriceUpdated', { price: NCApp.formatPrice(newPrice) }), 'ph-check-circle');
    }

    async function handleToggleVisibility(productId) {
        const item = adminProducts.find(p => p.mapped.id === productId);
        const client = NCSupabase.getClient();
        if (!item || !client) return;

        const nextActive = !item.mapped.isActive;
        const { error } = await client
            .from('products')
            .update({ is_active: nextActive })
            .eq('id', productId);

        if (error) {
            showToast(error.message, 'ph-warning-circle');
            return;
        }

        item.mapped.isActive = nextActive;
        item.raw.is_active = nextActive;
        updateKPIs();
        renderAdminProducts();
        const locName = NCApp.translateProduct(item.mapped).name;
        showToast(NCApp.t('admin.toastStatusUpdated', { name: locName }), 'ph-check-circle');
    }

    function openDeleteModal(productId) {
        const item = adminProducts.find(p => p.mapped.id === productId);
        if (!item) return;
        pendingDeleteProduct = item.mapped;
        const locName = NCApp.translateProduct(item.mapped).name;
        document.getElementById('delete-confirm-text').textContent = NCApp.t('admin.deleteConfirmText', { name: locName });
        document.getElementById('delete-modal').classList.remove('hidden');
    }

    function closeDeleteModal() {
        pendingDeleteProduct = null;
        document.getElementById('delete-modal').classList.add('hidden');
    }

    async function confirmDeleteProduct() {
        if (!pendingDeleteProduct) return;
        const client = NCSupabase.getClient();
        if (!client) return;

        const target = pendingDeleteProduct;
        const btn = document.getElementById('delete-confirm-btn');
        btn.disabled = true;

        const { error } = await client
            .from('products')
            .delete()
            .eq('id', target.id);

        btn.disabled = false;
        closeDeleteModal();

        if (error) {
            showToast(error.message, 'ph-warning-circle');
            return;
        }

        adminProducts = adminProducts.filter(p => p.mapped.id !== target.id);
        updateKPIs();
        renderAdminProducts();
        const locName = NCApp.translateProduct(target).name;
        showToast(NCApp.t('admin.toastDeleted', { name: locName }), 'ph-trash');
    }

    /* ----------------------------------------------------------------------
       Add / Edit Modal & Supabase Storage Image Upload
       ---------------------------------------------------------------------- */
    function translateSelectOptions() {
        const scentSel = document.getElementById('field-scent');
        if (scentSel) {
            Array.from(scentSel.options).forEach(opt => {
                opt.textContent = NCApp.translateScent(opt.value);
            });
        }
        const colorSel = document.getElementById('field-color');
        if (colorSel) {
            Array.from(colorSel.options).forEach(opt => {
                opt.textContent = NCApp.translateColor(opt.value);
            });
        }
    }

    function openProductModal(productId) {
        const form = document.getElementById('product-form');
        const heading = document.getElementById('product-modal-heading');
        const errEl = document.getElementById('product-form-error');
        errEl.classList.add('hidden');
        errEl.textContent = '';

        document.getElementById('upload-status-text').textContent = NCApp.t('admin.uploadLabel');
        document.getElementById('field-image-file').value = '';

        if (productId) {
            const found = adminProducts.find(p => p.mapped.id === productId);
            if (!found) return;
            const r = found.raw;
            isEditingMode = true;
            heading.textContent = NCApp.t('admin.modalEditTitle');

            document.getElementById('field-id').value = r.id;
            document.getElementById('field-name-en').value = r.name_en || '';
            document.getElementById('field-name-ar').value = r.name_ar || '';
            document.getElementById('field-category').value = r.category || 'Jar Candles';
            document.getElementById('field-price').value = r.price ?? 0;
            document.getElementById('field-sort-order').value = r.sort_order ?? 10;
            document.getElementById('field-burn-en').value = r.burn_time_en || '45 hrs';
            document.getElementById('field-burn-ar').value = r.burn_time_ar || '45 ساعة';
            document.getElementById('field-scent').value = r.default_scent || 'Nile Jasmine & Neroli';
            document.getElementById('field-color').value = r.default_color || 'Warm Cream';
            document.getElementById('field-badge-en').value = r.badge_en || 'Signature';
            document.getElementById('field-badge-ar').value = r.badge_ar || 'مميّزة';
            document.getElementById('field-desc-en').value = r.description_en || '';
            document.getElementById('field-desc-ar').value = r.description_ar || '';
            document.getElementById('field-image-url').value = r.image_url || '';
            document.getElementById('field-image-preview').src = r.image_url || FALLBACK_IMG;
            document.getElementById('field-is-active').checked = r.is_active !== false;
        } else {
            isEditingMode = false;
            heading.textContent = NCApp.t('admin.modalAddTitle');
            form.reset();
            document.getElementById('field-id').value = '';
            document.getElementById('field-sort-order').value = adminProducts.length + 1;
            document.getElementById('field-burn-en').value = '45 hrs';
            document.getElementById('field-burn-ar').value = '45 ساعة';
            document.getElementById('field-badge-en').value = 'New';
            document.getElementById('field-badge-ar').value = 'جديد';
            document.getElementById('field-is-active').checked = true;
            document.getElementById('field-image-preview').src = FALLBACK_IMG;
        }

        translateSelectOptions();
        document.getElementById('product-modal').classList.remove('hidden');
    }

    function closeProductModal() {
        document.getElementById('product-modal').classList.add('hidden');
    }

    async function handleImageFileUpload(file) {
        if (!file) return;
        const maxBytes = 5 * 1024 * 1024;
        if (file.size > maxBytes) {
            showToast('Image must be 5 MB or smaller.', 'ph-warning-circle');
            return;
        }

        const client = NCSupabase.getClient();
        if (!client) return;

        const statusText = document.getElementById('upload-status-text');
        const previewImg = document.getElementById('field-image-preview');
        const urlInput = document.getElementById('field-image-url');

        // Show instant local preview while uploading
        const localObjectUrl = URL.createObjectURL(file);
        previewImg.src = localObjectUrl;
        statusText.textContent = NCApp.t('admin.uploading');

        const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
        const safeBase = file.name
            .replace(/\.[^/.]+$/, '')
            .toLowerCase()
            .replace(/[^a-z0-9-_]/g, '-')
            .slice(0, 40) || 'candle';
        const filePath = `products/${Date.now()}-${safeBase}.${ext}`;
        const bucket = NCSupabase.getConfig().bucket || 'product-images';

        const { error: uploadError } = await client.storage
            .from(bucket)
            .upload(filePath, file, {
                cacheControl: '3600',
                upsert: false,
                contentType: file.type || undefined
            });

        if (uploadError) {
            statusText.textContent = NCApp.t('admin.uploadLabel');
            showToast(uploadError.message, 'ph-warning-circle');
            return;
        }

        const { data: publicData } = client.storage.from(bucket).getPublicUrl(filePath);
        if (publicData && publicData.publicUrl) {
            urlInput.value = publicData.publicUrl;
            previewImg.src = publicData.publicUrl;
        }
        statusText.textContent = NCApp.t('admin.uploadSuccess');
        showToast(NCApp.t('admin.uploadSuccess'), 'ph-image');
    }

    async function handleProductFormSubmit(e) {
        e.preventDefault();
        const client = NCSupabase.getClient();
        if (!client) return;

        const errEl = document.getElementById('product-form-error');
        const saveBtn = document.getElementById('product-save-btn');
        errEl.classList.add('hidden');

        const existingId = document.getElementById('field-id').value.trim();
        const payload = {
            name_en: document.getElementById('field-name-en').value.trim(),
            name_ar: document.getElementById('field-name-ar').value.trim(),
            category: document.getElementById('field-category').value,
            price: parseInt(document.getElementById('field-price').value, 10) || 0,
            sort_order: parseInt(document.getElementById('field-sort-order').value, 10) || 100,
            burn_time_en: document.getElementById('field-burn-en').value.trim() || '45 hrs',
            burn_time_ar: document.getElementById('field-burn-ar').value.trim() || '45 ساعة',
            default_scent: document.getElementById('field-scent').value,
            default_color: document.getElementById('field-color').value,
            badge_en: document.getElementById('field-badge-en').value.trim() || 'Signature',
            badge_ar: document.getElementById('field-badge-ar').value.trim() || 'مميّزة',
            description_en: document.getElementById('field-desc-en').value.trim(),
            description_ar: document.getElementById('field-desc-ar').value.trim(),
            image_url: document.getElementById('field-image-url').value.trim(),
            is_active: document.getElementById('field-is-active').checked
        };

        saveBtn.disabled = true;
        saveBtn.textContent = NCApp.t('admin.saving');

        let result;
        if (existingId) {
            result = await client.from('products').update(payload).eq('id', existingId);
        } else {
            result = await client.from('products').insert(payload);
        }

        saveBtn.disabled = false;
        saveBtn.innerHTML = `<span data-i18n="admin.saveProductBtn">${escapeHtml(NCApp.t('admin.saveProductBtn'))}</span>`;

        if (result.error) {
            errEl.textContent = result.error.message;
            errEl.classList.remove('hidden');
            return;
        }

        closeProductModal();
        const displayName = NCApp.getLang() === 'ar' ? (payload.name_ar || payload.name_en) : payload.name_en;
        showToast(NCApp.t('admin.toastSaved', { name: displayName }), 'ph-check-circle');
        await loadAdminProducts();
    }

    /* ----------------------------------------------------------------------
       Event Wiring
       ---------------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', () => {
        translateSelectOptions();
        bootstrapAuth();

        // Sync dynamic admin text when toggling EN <-> AR
        window.addEventListener('nc:langchange', () => {
            translateSelectOptions();
            updateKPIs();
            renderAdminProducts();
            const heading = document.getElementById('product-modal-heading');
            if (heading) {
                heading.textContent = isEditingMode
                    ? NCApp.t('admin.modalEditTitle')
                    : NCApp.t('admin.modalAddTitle');
            }
            if (pendingDeleteProduct) {
                const locName = NCApp.translateProduct(pendingDeleteProduct).name;
                document.getElementById('delete-confirm-text').textContent = NCApp.t('admin.deleteConfirmText', { name: locName });
            }
        });

        // Supabase Quick-Setup Form (browser-local override)
        document.getElementById('supabase-setup-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const urlVal = document.getElementById('setup-supabase-url').value;
            const keyVal = document.getElementById('setup-supabase-key').value;
            const errEl = document.getElementById('setup-error-msg');

            if (!NCSupabase.saveLocalConfig(urlVal, keyVal)) {
                errEl.textContent = NCApp.t('admin.setupInvalid');
                errEl.classList.remove('hidden');
                return;
            }
            errEl.classList.add('hidden');
            showToast(NCApp.t('admin.setupConnected'), 'ph-check-circle');
            await bootstrapAuth();
        });

        // Reset local config buttons
        const handleResetKeys = () => {
            NCSupabase.clearLocalConfig();
            showView('setup');
        };
        document.getElementById('reset-local-config-btn').addEventListener('click', handleResetKeys);
        document.getElementById('banner-reset-keys-btn').addEventListener('click', handleResetKeys);

        // Login Form
        document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const client = NCSupabase.getClient();
            if (!client) return;

            const email = document.getElementById('admin-email').value.trim();
            const password = document.getElementById('admin-password').value;
            const errEl = document.getElementById('login-error-msg');
            const submitBtn = document.getElementById('login-submit-btn');

            errEl.classList.add('hidden');
            submitBtn.disabled = true;
            submitBtn.textContent = NCApp.t('admin.signingIn');

            const { error } = await client.auth.signInWithPassword({ email, password });

            submitBtn.disabled = false;
            submitBtn.innerHTML = `<span data-i18n="admin.loginBtn">${escapeHtml(NCApp.t('admin.loginBtn'))}</span>`;

            if (error) {
                errEl.textContent = error.message;
                errEl.classList.remove('hidden');
            }
        });

        // Sign Out
        document.getElementById('admin-signout-btn').addEventListener('click', async () => {
            const client = NCSupabase.getClient();
            if (client) {
                await client.auth.signOut();
            }
            showToast(NCApp.t('admin.toastSignedOut'), 'ph-sign-out');
            showView('login');
        });

        // Search & Filter & Refresh & Add
        document.getElementById('admin-search-input').addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderAdminProducts();
        });
        document.getElementById('admin-category-filter').addEventListener('change', (e) => {
            categoryFilter = e.target.value;
            renderAdminProducts();
        });
        document.getElementById('admin-refresh-btn').addEventListener('click', loadAdminProducts);
        document.getElementById('admin-add-btn').addEventListener('click', () => openProductModal(null));

        // Delegated card actions
        document.getElementById('admin-products-grid').addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-action]');
            if (!btn) return;
            const action = btn.dataset.action;
            const id = btn.dataset.id;
            if (action === 'save-price') handleQuickPriceSave(id, btn);
            else if (action === 'edit') openProductModal(id);
            else if (action === 'toggle') handleToggleVisibility(id);
            else if (action === 'delete') openDeleteModal(id);
        });

        // Modal Events
        document.getElementById('product-modal-close').addEventListener('click', closeProductModal);
        document.getElementById('product-modal-cancel').addEventListener('click', closeProductModal);
        document.getElementById('product-form').addEventListener('submit', handleProductFormSubmit);

        document.getElementById('field-image-file').addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (file) handleImageFileUpload(file);
        });

        document.getElementById('field-image-url').addEventListener('input', (e) => {
            const val = e.target.value.trim();
            document.getElementById('field-image-preview').src = val || FALLBACK_IMG;
        });

        // Delete Modal Events
        document.getElementById('delete-cancel-btn').addEventListener('click', closeDeleteModal);
        document.getElementById('delete-confirm-btn').addEventListener('click', confirmDeleteProduct);
    });
})();
