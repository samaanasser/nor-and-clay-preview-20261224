/* ==========================================================================
   NŌR & CLAY — Supabase Client Configuration & Storefront Data Helpers
   ==========================================================================
   Replace the two placeholder values below with your project's PUBLIC keys
   from Supabase Dashboard -> Project Settings -> API:
     1. Project URL          (e.g. https://abcdefghijkl.supabase.co)
     2. Publishable / anon   (public client key — safe with RLS enabled)

   IMPORTANT: NEVER put your secret / service_role key in this file.
   ========================================================================== */

(function () {
    'use strict';

    const DEFAULT_CONFIG = {
        url: 'https://yzkpxlqqbrtyriqzdplj.supabase.co',
        anonKey: 'sb_publishable_e8nSTNKbPiA06SQzlhQEJg_Rw5Es_ZS',
        bucket: 'product-images',
        whatsappNumber: '201558481596',
        phoneDisplay: '01558481596'
    };

    const OVERRIDE_KEYS = {
        url: 'nc-supabase-url',
        anonKey: 'nc-supabase-anon-key'
    };

    let cachedClient = null;
    let cachedSignature = '';

    function normalizeSupabaseUrl(rawUrl) {
        const trimmed = String(rawUrl || '').trim();
        if (!trimmed || trimmed.includes('YOUR_SUPABASE')) return '';

        // If user accidentally pasted their Supabase Dashboard URL, convert to API Project URL
        const dashMatch = trimmed.match(/^https:\/\/supabase\.com\/dashboard\/project\/([a-z0-9]+)/i);
        if (dashMatch && dashMatch[1]) {
            return `https://${dashMatch[1]}.supabase.co`;
        }

        try {
            const parsed = new URL(trimmed);
            if (parsed.protocol !== 'https:') return '';
            // Reject dashboard/docs URLs without a project ref
            if (parsed.hostname === 'supabase.com' || parsed.hostname.endsWith('.supabase.com')) {
                return '';
            }
            // Strip any accidental path like /rest/v1 or /auth/v1
            return parsed.origin;
        } catch (_) {
            return '';
        }
    }

    function isValidValues(url, anonKey) {
        const normalizedUrl = normalizeSupabaseUrl(url);
        return (
            normalizedUrl.length > 0 &&
            typeof anonKey === 'string' &&
            anonKey.length > 20 &&
            !anonKey.includes('YOUR_SUPABASE')
        );
    }

    function readConfig() {
        let url = normalizeSupabaseUrl(DEFAULT_CONFIG.url);
        let anonKey = (DEFAULT_CONFIG.anonKey || '').trim();

        // Allow optional browser-local config override for quick testing in admin.html
        if (!isValidValues(url, anonKey)) {
            try {
                const storedUrl = normalizeSupabaseUrl(localStorage.getItem(OVERRIDE_KEYS.url));
                const storedKey = (localStorage.getItem(OVERRIDE_KEYS.anonKey) || '').trim();
                if (isValidValues(storedUrl, storedKey)) {
                    url = storedUrl;
                    anonKey = storedKey;
                }
            } catch (_) {}
        }

        return {
            url,
            anonKey,
            bucket: DEFAULT_CONFIG.bucket,
            whatsappNumber: DEFAULT_CONFIG.whatsappNumber,
            phoneDisplay: DEFAULT_CONFIG.phoneDisplay
        };
    }

    function isConfigured() {
        const cfg = readConfig();
        return isValidValues(cfg.url, cfg.anonKey);
    }

    function isHardcodedConfigured() {
        return isValidValues(DEFAULT_CONFIG.url, DEFAULT_CONFIG.anonKey);
    }

    function saveLocalConfig(url, anonKey) {
        if (isHardcodedConfigured()) {
            return false;
        }
        const cleanUrl = normalizeSupabaseUrl(url);
        const cleanKey = String(anonKey || '').trim();
        if (!isValidValues(cleanUrl, cleanKey)) {
            return false;
        }
        try {
            localStorage.setItem(OVERRIDE_KEYS.url, cleanUrl);
            localStorage.setItem(OVERRIDE_KEYS.anonKey, cleanKey);
        } catch (_) {
            return false;
        }
        cachedClient = null;
        cachedSignature = '';
        return true;
    }

    function clearLocalConfig() {
        try {
            localStorage.removeItem(OVERRIDE_KEYS.url);
            localStorage.removeItem(OVERRIDE_KEYS.anonKey);
        } catch (_) {}
        cachedClient = null;
        cachedSignature = '';
    }

    function sanitizeImageUrl(rawUrl, fallback) {
        const safeFallback = fallback || 'https://placehold.co/600x750/E6DEC8/2C2523?text=Nor+%26+Clay';
        const trimmed = String(rawUrl || '').trim();
        if (!trimmed) return safeFallback;
        try {
            const parsed = new URL(trimmed);
            if (parsed.protocol === 'https:') {
                return parsed.href;
            }
        } catch (_) {}
        return safeFallback;
    }

    function getClient() {
        const cfg = readConfig();
        if (!isValidValues(cfg.url, cfg.anonKey)) return null;
        if (!window.supabase || typeof window.supabase.createClient !== 'function') {
            console.warn('[NŌR & CLAY] Supabase SDK not loaded.');
            return null;
        }
        const sig = cfg.url + '::' + cfg.anonKey;
        if (cachedClient && cachedSignature === sig) {
            return cachedClient;
        }
        cachedClient = window.supabase.createClient(cfg.url, cfg.anonKey);
        cachedSignature = sig;
        return cachedClient;
    }

    async function verifyAdminAccess() {
        const client = getClient();
        if (!client || !client.auth) {
            return { authorized: false, user: null, reason: 'unconfigured' };
        }
        try {
            const { data: { session } } = await client.auth.getSession();
            if (!session) {
                return { authorized: false, user: null, reason: 'no_session' };
            }
            const { data, error } = await client.auth.getUser();
            if (error || !data || !data.user) {
                return { authorized: false, user: null, reason: 'revoked' };
            }
            // Enforce database-level admin allowlist when public.is_active_admin() exists
            const { data: isAdmin, error: rpcError } = await client.rpc('is_active_admin');
            if (!rpcError && isAdmin === false) {
                return { authorized: false, user: null, reason: 'not_admin' };
            }
            return { authorized: true, user: data.user, reason: 'ok' };
        } catch (_) {
            return { authorized: false, user: null, reason: 'error' };
        }
    }

    function mapRowToProduct(row) {
        return {
            id: row.id,
            name: row.name_en || '',
            nameAr: row.name_ar || row.name_en || '',
            category: row.category || 'Jar Candles',
            price: Number(row.price) || 0,
            burnTime: row.burn_time_en || '40 hrs',
            burnTimeAr: row.burn_time_ar || row.burn_time_en || '40 ساعة',
            defaultScent: row.default_scent || 'Nile Jasmine & Neroli',
            defaultColor: row.default_color || 'Warm Cream',
            badge: row.badge_en || 'Signature',
            badgeAr: row.badge_ar || row.badge_en || 'مميّزة',
            image: sanitizeImageUrl(row.image_url),
            description: row.description_en || '',
            descriptionAr: row.description_ar || row.description_en || '',
            isActive: row.is_active !== false,
            sortOrder: Number.isFinite(Number(row.sort_order)) ? Number(row.sort_order) : 100
        };
    }

    async function fetchStorefrontProducts() {
        const client = getClient();
        if (!client) return null;

        const { data, error } = await client
            .from('products')
            .select('*')
            .eq('is_active', true)
            .order('sort_order', { ascending: true })
            .order('created_at', { ascending: false });

        if (error) {
            console.error('[NŌR & CLAY] Failed to load Supabase products:', error.message);
            return null;
        }

        return (data || []).map(mapRowToProduct);
    }

    function generateOrderCode() {
        const now = new Date();
        const yy = String(now.getFullYear()).slice(-2);
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        let randNum;
        if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
            const buf = new Uint32Array(1);
            window.crypto.getRandomValues(buf);
            randNum = 1000 + (buf[0] % 9000);
        } else {
            randNum = Math.floor(1000 + Math.random() * 9000);
        }
        return `NC-${yy}${mm}${dd}-${randNum}`;
    }

    async function createOrder(orderPayload) {
        const client = getClient();
        if (!client) {
            return { ok: false, error: 'Supabase not configured' };
        }
        // Do not chain .select() so anonymous storefront guests only need INSERT RLS permission
        const { error } = await client.from('orders').insert(orderPayload);
        if (error) {
            console.error('[NŌR & CLAY] Failed to save order:', error.message);
            return { ok: false, error: error.message };
        }
        return { ok: true };
    }

    function normalizeWhatsAppPhone(phone) {
        const digits = String(phone || '').replace(/[^\d]/g, '');
        if (!digits) return '';
        if (digits.startsWith('00')) return digits.slice(2);
        if (digits.startsWith('20')) return digits;
        if (digits.startsWith('0')) return '2' + digits;
        return digits;
    }

    function buildWhatsAppUrl(message, targetPhone) {
        const phone = targetPhone ? normalizeWhatsAppPhone(targetPhone) : DEFAULT_CONFIG.whatsappNumber;
        return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }

    window.NCSupabase = {
        getConfig: readConfig,
        isConfigured,
        isHardcodedConfigured,
        saveLocalConfig,
        clearLocalConfig,
        sanitizeImageUrl,
        getClient,
        verifyAdminAccess,
        mapRowToProduct,
        fetchStorefrontProducts,
        generateOrderCode,
        createOrder,
        normalizeWhatsAppPhone,
        buildWhatsAppUrl
    };
})();
