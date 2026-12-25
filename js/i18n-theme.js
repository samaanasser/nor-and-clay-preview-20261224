/* ==========================================================================
   NŌR & CLAY — Modular Theme (Light/Dark) & i18n (EN/AR + RTL) Controller
   ========================================================================== */

(function () {
    'use strict';

    const STORAGE_KEYS = {
        theme: 'nc-theme',
        lang: 'nc-lang'
    };

    const TRANSLATIONS = {
        en: {
            // Document Metadata
            'meta.title': 'NŌR & CLAY | Hand-Poured Botanical & Sculptural Candles',
            'meta.description': 'Artisanal hand-poured soy and organic beeswax candles crafted by three friends in Alexandria & Cairo, Egypt. Infused with botanical oils like Nile Jasmine, Coastal Fig, and Siwa Amber.',

            // Announcement Bar
            'announcement.text': 'Complimentary shipping across Cairo & Alexandria on orders over 1,500 EGP | 100% Natural Soy & Beeswax',

            // Header & Navigation
            'nav.openMenu': 'Open Menu',
            'nav.shop': 'Shop Collection',
            'nav.build': 'Build Your Candle',
            'nav.story': 'Our Story',
            'nav.scents': 'Scent Notes',
            'nav.location': 'Alexandria • Cairo',
            'nav.searchAria': 'Search products',
            'nav.currency': 'EGP (ج.م)',
            'nav.cartAria': 'Shopping Cart',
            'nav.searchPlaceholder': 'Search by candle name, scent (e.g., Oud, Fig, Jasmine), or vessel...',
            'nav.clear': 'Clear',
            'nav.mobileShop': 'Shop Collection',
            'nav.mobileBuild': 'Build Your Custom Candle',
            'nav.mobileStory': 'Our Story (Three Friends)',
            'nav.mobileScents': 'Botanical Scent Library',
            'nav.admin': 'Admin',
            'nav.adminOpen': 'Open',

            // Theme & Language Toggles
            'theme.toDark': 'Switch to dark mode',
            'theme.toLight': 'Switch to light mode',
            'lang.toggleLabel': 'AR',
            'lang.toggleAria': 'Switch language to Arabic',
            'lang.toggleTitle': 'التبديل إلى العربية',

            // Hero Section
            'hero.badge': 'Hand-Poured in Small Batches',
            'hero.titleLine1': 'Sculpted Wax,',
            'hero.titleLine2': 'Warm Sanctuary.',
            'hero.subtitle': 'Artisanal soy & organic beeswax candles designed to elevate slow evenings. Infused with fine botanical oils—from Nile Jasmine and Mediterranean Fig to warm Siwa Amber.',
            'hero.ctaExplore': 'Explore Collection',
            'hero.ctaStudio': 'Custom Candle Studio',
            'hero.metric1Val': '100%',
            'hero.metric1Label': 'Clean Soy & Beeswax',
            'hero.metric2Val': '45–60 hrs',
            'hero.metric2Label': 'Slow, Even Burn',
            'hero.metric3Val': 'Cotton & Wood',
            'hero.metric3Label': 'Lead-Free Wicks',
            'hero.imageAlt': 'Aesthetic lit jar candle on linen',
            'hero.signatureLabel': 'Signature Vessel',
            'hero.signatureTitle': 'Alexandria Coastal Fig',
            'hero.signaturePrice': '580 EGP',
            'hero.badge1Title': 'Crackling Wood Wicks',
            'hero.badge1Sub': 'Soothing fireplace ambiance',
            'hero.badge2Title': 'Crafted by 3 Friends',
            'hero.badge2Sub': 'Artisanal studio in Egypt',

            // Catalog Section
            'catalog.eyebrow': 'Curated Sanctuary',
            'catalog.title': 'The Candle Collection',
            'catalog.subtitle': 'Every candle can be customized with your preferred botanical fragrance and wax tint before adding to your bag.',
            'catalog.filterAll': 'All Candles',
            'catalog.filterSculptural': 'Sculptural / Decorative',
            'catalog.filterJars': 'Jar Candles',
            'catalog.filterGifts': 'Gift Sets',
            'catalog.filterSeasonal': 'Seasonal Editions',
            'catalog.sortBy': 'Sort by:',
            'catalog.sortFeatured': 'Featured',
            'catalog.sortPriceAsc': 'Price: Low to High',
            'catalog.sortPriceDesc': 'Price: High to Low',
            'catalog.emptyTitle': 'No candles match your filter',
            'catalog.emptySub': 'Try clearing your search or selecting "All Candles".',
            'catalog.defaultLabel': 'Default:',
            'catalog.priceLabel': 'Price',
            'catalog.customize': 'Customize',
            'catalog.customizeTitle': 'Customize Scent & Wax Color',
            'catalog.quickAddAria': 'Quick Add',

            // Custom Builder Section
            'builder.eyebrow': 'Bespoke Apothecary',
            'builder.title': 'Build Your Custom Candle',
            'builder.subtitle': 'Design a one-of-a-kind piece tailored to your space or engraved with a personal message for someone special.',
            'builder.livePreview': 'Live Studio Preview',
            'builder.svgSubtitle': 'HAND-POURED IN EGYPT',
            'builder.defaultLabelTitle': 'Warm Sanctuary',
            'builder.step1': '1. Select Vessel & Size',
            'builder.vessel1Name': 'Terracotta Clay',
            'builder.vessel1Meta': '250g • 45 hr burn',
            'builder.vessel1Price': '650 EGP',
            'builder.vessel2Name': 'Amber Apothecary',
            'builder.vessel2Meta': '250g • 45 hr burn',
            'builder.vessel2Price': '590 EGP',
            'builder.vessel3Name': 'Sage Stoneware',
            'builder.vessel3Meta': '400g • 65 hr burn',
            'builder.vessel3Price': '820 EGP',
            'builder.step2': '2. Natural Wax Tint',
            'builder.step3': '3. Signature Fragrance Oil',
            'builder.scentOpt1': 'Nile Jasmine & Neroli (Floral)',
            'builder.scentOpt2': 'Alexandria Fig & Cedar (Earthy)',
            'builder.scentOpt3': 'Siwa Amber & Oud (Warm Spiced)',
            'builder.scentOpt4': 'White Tea & Sage (Fresh Botanical)',
            'builder.scentOpt5': 'Roasted Cardamom & Vanilla (Gourmand)',
            'builder.step4': '4. Wick Experience',
            'builder.wick1': 'Braided Cotton (+0 EGP)',
            'builder.wick2': 'Crackling Wood (+50 EGP)',
            'builder.step5': '5. Custom Label Title',
            'builder.maxChars': '(Max 20 chars)',
            'builder.labelPlaceholder': 'e.g., Happy Birthday Nour',
            'builder.studioNote': 'Hand-poured to order within 48 hours in our studio.',
            'builder.addBtnPrefix': 'Add Custom Candle —',
            'builder.waxSuffix': 'Wax',

            // Botanical Scent Notes Section
            'scents.eyebrow': 'Olfactory Palette',
            'scents.title': 'Signature Scent Profiles',
            'scents.c1Tag': '01 • Earthy & Coastal',
            'scents.c1Title': 'Alexandria Fig & Cedar',
            'scents.c1Desc': 'Sun-ripened green fig leaf, sea breeze mist, grounded with warm Atlas cedarwood.',
            'scents.c2Tag': '02 • Floral Nocturne',
            'scents.c2Title': 'Nile Jasmine & Neroli',
            'scents.c2Desc': 'Night-blooming Egyptian sambac jasmine, bitter orange blossom, and soft white musk.',
            'scents.c3Tag': '03 • Desert Warmth',
            'scents.c3Title': 'Siwa Amber & Oud',
            'scents.c3Desc': 'Golden resinous amber, smoky agarwood, sandalwood, and a whisper of black pepper.',
            'scents.c4Tag': '04 • Spiced Comfort',
            'scents.c4Title': 'Cardamom & Vanilla',
            'scents.c4Desc': 'Crushed green cardamom pods, Madagascar vanilla bean, and toasted brown sugar.',

            // Our Story Section
            'story.badge': 'Our Story • Born in 2024',
            'story.titleStart': 'Handcrafted Artistry by',
            'story.titleAccent': 'Three Friends.',
            'story.p1': 'NŌR & CLAY began around a sunlit kitchen table in Alexandria, where three childhood friends—an architect, a ceramicist, and a botanical perfumer—shared a desire to bring slow, tactile beauty back into modern Egyptian homes.',
            'story.p2': 'Every sculptural silhouette is hand-molded, every ceramic vessel is thrown on local wheels, and each batch is hand-poured using sustainable soy and organic beeswax that burns cleanly without toxins.',
            'story.f1Initial': 'L',
            'story.f1Name': 'Laila Mansour',
            'story.f1Role': 'Sculptural Forms',
            'story.f1Bio': 'Architect designing our ribbed arches & geometric molds.',
            'story.f2Initial': 'F',
            'story.f2Name': 'Farida Zaki',
            'story.f2Role': 'Scent Nose',
            'story.f2Bio': 'Botanical blender pairing pure essential oils & resins.',
            'story.f3Initial': 'Y',
            'story.f3Name': 'Youssef Nabil',
            'story.f3Role': 'Clay & Wax Master',
            'story.f3Bio': 'Ceramicist crafting reusable vessels & perfecting burn time.',
            'story.img1Alt': 'Sculptural pillar candles',
            'story.img2Alt': 'Warm minimal candle ambiance',
            'story.quote': '“When your candle finishes burning, the vessel begins its second life as a planter or espresso cup.”',
            'story.smallBatchTag': 'Small Batch',
            'story.smallBatchTitle': 'Zero Paraffin. Zero Phthalates.',

            // Newsletter & Footer
            'newsletter.eyebrow': 'Join the Sanctuary',
            'newsletter.title': 'Receive 10% Off Your First Pour',
            'newsletter.body': 'Be the first to know about seasonal Ramadan & Winter releases, pottery workshops in Zamalek & Kafr Abdu, and private sales.',
            'newsletter.placeholder': 'Enter your email address...',
            'newsletter.cta': 'Subscribe',
            'footer.blurb': 'Artisanal decorative and botanical scented candles hand-poured by three friends in Egypt.',
            'footer.instagramAria': 'Instagram',
            'footer.tiktokAria': 'TikTok',
            'footer.pinterestAria': 'Pinterest',
            'footer.col1Title': 'Collections',
            'footer.col1Link1': 'Sculptural & Decorative',
            'footer.col1Link2': 'Apothecary & Ceramic Jars',
            'footer.col1Link3': 'Curated Gift Boxes',
            'footer.col1Link4': 'Seasonal Releases',
            'footer.col2Title': 'Candle Care & Studio',
            'footer.col2Link1': 'Build Your Custom Candle',
            'footer.col2Link2': 'Meet the Three Founders',
            'footer.col2Tip1': 'Trim wick to 5mm before every burn',
            'footer.col2Tip2': 'Allow melt pool to reach edges on first light',
            'footer.col3Title': 'Visit & Contact',
            'footer.address': 'Online',
            'footer.hours': '(Sun–Thu, 10am–8pm)',
            'footer.copyright': '© 2026 NŌR & CLAY Artisanal Candles Egypt. All rights reserved. Prices inclusive of VAT in EGP.',

            // Product Customization Modal
            'modal.closeAria': 'Close modal',
            'modal.imgAlt': 'Product preview',
            'modal.scentLabel': 'Choose Scent Infusion',
            'modal.colorLabel': 'Choose Wax Color Palette',
            'modal.swatchCream': 'Warm Cream',
            'modal.swatchTerracotta': 'Terracotta',
            'modal.swatchSage': 'Sage',
            'modal.confirmBtn': 'Add Customized Candle to Bag',

            // Shopping Cart Drawer
            'cart.title': 'Your Sanctuary Bag',
            'cart.closeAria': 'Close Cart',
            'cart.subtotal': 'Subtotal',
            'cart.shipping': 'Shipping (Cairo & Alexandria)',
            'cart.free': 'FREE',
            'cart.total': 'Total',
            'cart.emptyTitle': 'Your bag is currently empty',
            'cart.emptySub': 'Explore our hand-poured collection or build a bespoke candle.',
            'cart.scentPrefix': 'Scent:',
            'cart.finishPrefix': 'Finish:',
            'cart.decreaseQty': 'Decrease quantity',
            'cart.increaseQty': 'Increase quantity',
            'cart.namePlaceholder': 'Full Name',
            'cart.phonePlaceholder': 'Egyptian Mobile (+20 1...)',
            'cart.addressPlaceholder': 'City, Neighborhood & Street Address',
            'cart.checkoutProceed': 'Proceed to Checkout (COD / Instapay)',
            'cart.checkoutConfirm': 'Confirm Order (Cash on Delivery / Instapay)',
            'cart.shippingUnlocked': 'You\'ve unlocked <strong>Complimentary Express Shipping</strong>!',
            'cart.shippingRemaining': 'Add <span class="font-semibold text-terracotta">{amount}</span> more for complimentary shipping',
            'cart.bespokePrefix': 'Bespoke',

            // Toast & Validation Messages
            'toast.added': 'Added "{name}" ({scent}) to your bag!',
            'toast.emptyCart': 'Your bag is empty! Add a candle first.',
            'toast.missingCheckout': 'Please enter your name and Egyptian mobile number.',
            'toast.orderSuccess': 'Shukran {name}! Your artisanal candle order has been received.',
            'toast.newsletterSuccess': 'Welcome to NŌR & CLAY! Use code <span dir="ltr" class="bidi-ltr font-semibold">SANCTUARY10</span> for 10% off.',

            // Currency unit
            'currency.unit': 'EGP',
            'footer.adminLink': 'Admin',

            // Admin Dashboard
            'admin.metaTitle': 'NŌR & CLAY | Admin',
            'admin.metaDescription': 'Manage NŌR & CLAY candle catalog items, pricing, bilingual descriptions, and product photography via Supabase.',
            'admin.badge': 'Admin',
            'admin.viewStore': 'View Storefront',
            'admin.signOut': 'Sign Out',
            'admin.setupBadge': 'Supabase Setup Required',
            'admin.setupTitle': 'Connect Your Supabase Project',
            'admin.setupDesc': 'Paste your public Supabase Project URL and Publishable (anon) key below to test immediately, or save them in js/supabase-config.js for all visitors.',
            'admin.setupUrlLabel': 'Supabase Project URL',
            'admin.setupKeyLabel': 'Publishable / Anon Public Key',
            'admin.setupKeyNote': 'Use the public anon/publishable key only — never paste your secret service_role key.',
            'admin.setupConnectBtn': 'Save & Connect',
            'admin.setupResetBtn': 'Clear Saved Keys',
            'admin.setupInvalid': 'Please enter a valid https:// Supabase URL and Publishable (anon) key.',
            'admin.setupConnected': 'Connected to Supabase! Sign in with your admin account below.',
            'admin.localConfigBanner': 'Using browser-saved Supabase keys for testing. Add them to js/supabase-config.js so all storefront visitors see live updates.',
            'admin.loginEyebrow': 'Founders Portal',
            'admin.loginTitle': 'Sign In to Manage Catalog',
            'admin.loginSubtitle': 'Update candles, EGP prices, Arabic/English copy, and product photos.',
            'admin.emailLabel': 'Admin Email',
            'admin.passwordLabel': 'Password',
            'admin.loginBtn': 'Sign In to Dashboard',
            'admin.signingIn': 'Signing in...',
            'admin.backToStore': 'Back to NŌR & CLAY Storefront',
            'admin.kpiTotal': 'Total Candles',
            'admin.kpiActive': 'Live on Store',
            'admin.kpiHidden': 'Hidden Drafts',
            'admin.kpiAvgPrice': 'Average Price',
            'admin.searchPlaceholder': 'Search products by English or Arabic name...',
            'admin.allCategories': 'All Categories',
            'admin.addProductBtn': 'Add New Candle',
            'admin.refreshBtn': 'Refresh',
            'admin.loadingProducts': 'Loading candles from Supabase...',
            'admin.noProductsTitle': 'No candles found',
            'admin.noProductsSub': 'Click "Add New Candle" to publish your first product.',
            'admin.statusActive': 'Live',
            'admin.statusHidden': 'Hidden',
            'admin.quickPriceLabel': 'Price (EGP)',
            'admin.savePriceBtn': 'Save',
            'admin.editBtn': 'Edit',
            'admin.deleteBtn': 'Delete',
            'admin.hideBtn': 'Hide',
            'admin.showBtn': 'Publish',
            'admin.modalAddTitle': 'Add New Candle',
            'admin.modalEditTitle': 'Edit Candle',
            'admin.imageSectionTitle': 'Product Image',
            'admin.uploadLabel': 'Upload Photo to Supabase Storage',
            'admin.uploadHint': 'PNG, JPG, or WEBP (recommended 4:5 portrait, max 5 MB)',
            'admin.uploading': 'Uploading image...',
            'admin.uploadSuccess': 'Image uploaded to Supabase Storage!',
            'admin.imageUrlLabel': 'Or Image URL',
            'admin.nameEnLabel': 'Product Name (English) *',
            'admin.nameArLabel': 'Product Name (Arabic)',
            'admin.categoryLabel': 'Category *',
            'admin.priceLabel': 'Price (EGP) *',
            'admin.sortOrderLabel': 'Display Order',
            'admin.burnEnLabel': 'Burn Time (English)',
            'admin.burnArLabel': 'Burn Time (Arabic)',
            'admin.scentLabel': 'Default Scent',
            'admin.colorLabel': 'Default Wax Color',
            'admin.badgeEnLabel': 'Badge (English)',
            'admin.badgeArLabel': 'Badge (Arabic)',
            'admin.descEnLabel': 'Description (English)',
            'admin.descArLabel': 'Description (Arabic)',
            'admin.activeToggleLabel': 'Visible on storefront (Live)',
            'admin.cancelBtn': 'Cancel',
            'admin.saveProductBtn': 'Save Candle',
            'admin.saving': 'Saving...',
            'admin.deleteTitle': 'Delete Candle?',
            'admin.deleteConfirmText': 'This will permanently remove "{name}" from your Supabase catalog.',
            'admin.deleteConfirmBtn': 'Yes, Delete',
            'admin.toastSaved': 'Saved "{name}" successfully!',
            'admin.toastPriceUpdated': 'Updated price to {price}!',
            'admin.toastDeleted': 'Deleted "{name}" from catalog.',
            'admin.toastStatusUpdated': 'Updated visibility for "{name}".',
            'admin.toastSignedOut': 'Signed out safely.',

            // Checkout Order & WhatsApp Confirmation
            'cart.submittingOrder': 'Submitting Order...',
            'cart.missingAddress': 'Please enter your name, phone number, and delivery address.',
            'cart.orderConfirmedTitle': 'Order Received!',
            'cart.orderCodeLabel': 'Order Reference',
            'cart.orderConfirmedNote': 'Tap below to send your order summary directly on WhatsApp to confirm delivery or Instapay.',
            'cart.sendWhatsappBtn': 'Send Order on WhatsApp',
            'cart.continueShoppingBtn': 'Continue Shopping',

            // Admin Orders Tab
            'admin.tabProducts': 'Candles',
            'admin.tabOrders': 'Orders',
            'admin.ordersKpiTotal': 'Total Orders',
            'admin.ordersKpiNew': 'New Orders',
            'admin.ordersKpiActive': 'In Progress',
            'admin.ordersKpiRevenue': 'Total Revenue',
            'admin.ordersSearchPlaceholder': 'Search by order code, customer name, or phone...',
            'admin.ordersAllStatuses': 'All Statuses',
            'admin.statusNew': 'New',
            'admin.statusPreparing': 'Preparing',
            'admin.statusShipped': 'Shipped',
            'admin.statusDelivered': 'Delivered',
            'admin.statusCancelled': 'Cancelled',
            'admin.ordersLoading': 'Loading orders from Supabase...',
            'admin.ordersEmptyTitle': 'No orders yet',
            'admin.ordersEmptySub': 'Customer orders placed from the storefront will appear here automatically.',
            'admin.ordersItemsLabel': 'Ordered Items',
            'admin.ordersWhatsappCustomer': 'WhatsApp Customer',
            'admin.ordersDeleteConfirm': 'Permanently delete order {code}?',
            'admin.ordersStatusSaved': 'Order {code} marked as {status}.',
            'admin.ordersDeleted': 'Order {code} deleted.',
            'admin.ordersTableMissing': 'Create the "orders" table in Supabase SQL Editor to start receiving orders here.'
        },

        ar: {
            // Document Metadata
            'meta.title': 'NŌR & CLAY | شموع نباتية ومنحوتة تُصب يدوياً في مصر',
            'meta.description': 'شموع حرفية من شمع الصويا وشمع العسل العضوي تُصب يدوياً بأنامل ثلاثة أصدقاء في الإسكندرية والقاهرة، معطّرة بزيوت نباتية فاخرة مثل ياسمين النيل وتين الساحل وعنبر سيوة.',

            // Announcement Bar
            'announcement.text': 'شحن مجاني للقاهرة والإسكندرية للطلبات فوق 1,500 ج.م | شمع صويا وعسل طبيعي 100%',

            // Header & Navigation
            'nav.openMenu': 'فتح القائمة',
            'nav.shop': 'تسوّق المجموعة',
            'nav.build': 'صمّم شمعتك',
            'nav.story': 'قصتنا',
            'nav.scents': 'نوتات العطور',
            'nav.location': 'الإسكندرية • القاهرة',
            'nav.searchAria': 'ابحث في المنتجات',
            'nav.currency': 'ج.م (EGP)',
            'nav.cartAria': 'سلة المشتريات',
            'nav.searchPlaceholder': 'ابحث باسم الشمعة أو العطر (مثل العود، التين، الياسمين) أو الإناء...',
            'nav.clear': 'مسح',
            'nav.mobileShop': 'تسوّق المجموعة',
            'nav.mobileBuild': 'صمّم شمعتك الخاصة',
            'nav.mobileStory': 'قصتنا (ثلاثة أصدقاء)',
            'nav.mobileScents': 'مكتبة العطور النباتية',
            'nav.admin': 'Admin',
            'nav.adminOpen': 'فتح',

            // Theme & Language Toggles
            'theme.toDark': 'التبديل إلى الوضع الداكن',
            'theme.toLight': 'التبديل إلى الوضع الفاتح',
            'lang.toggleLabel': 'EN',
            'lang.toggleAria': 'Switch language to English',
            'lang.toggleTitle': 'Switch to English',

            // Hero Section
            'hero.badge': 'تُصب يدوياً بكميات محدودة',
            'hero.titleLine1': 'شمع منحوت،',
            'hero.titleLine2': 'وملاذ دافئ.',
            'hero.subtitle': 'شموع حرفية من شمع الصويا وشمع العسل العضوي، صُمّمت لتمنح أمسياتك الهادئة دفئاً وسكينة. معطّرة بزيوت نباتية فاخرة من ياسمين النيل وتين المتوسط إلى عنبر سيوة الدافئ.',
            'hero.ctaExplore': 'استكشف المجموعة',
            'hero.ctaStudio': 'استوديو تصميم الشموع',
            'hero.metric1Val': '100%',
            'hero.metric1Label': 'شمع صويا وعسل نقي',
            'hero.metric2Val': '45–60 ساعة',
            'hero.metric2Label': 'احتراق بطيء ومتوازن',
            'hero.metric3Val': 'قطن وخشب',
            'hero.metric3Label': 'فتائل خالية من الرصاص',
            'hero.imageAlt': 'شمعة مضاءة في إناء زجاجي على قماش كتان',
            'hero.signatureLabel': 'إناء مميّز',
            'hero.signatureTitle': 'تين ساحل الإسكندرية',
            'hero.signaturePrice': '580 ج.م',
            'hero.badge1Title': 'فتائل خشبية بطقطقة دافئة',
            'hero.badge1Sub': 'أجواء مدفأة هادئة ومريحة',
            'hero.badge2Title': 'بأنامل 3 أصدقاء',
            'hero.badge2Sub': 'استوديو حرفي في مصر',

            // Catalog Section
            'catalog.eyebrow': 'مختارات الاستوديو',
            'catalog.title': 'مجموعة الشموع',
            'catalog.subtitle': 'يمكنك تخصيص كل شمعة بالعطر النباتي ودرجة لون الشمع التي تفضّلها قبل إضافتها إلى سلتك.',
            'catalog.filterAll': 'جميع الشموع',
            'catalog.filterSculptural': 'منحوتة وديكورية',
            'catalog.filterJars': 'شموع الأواني',
            'catalog.filterGifts': 'مجموعات الهدايا',
            'catalog.filterSeasonal': 'إصدارات موسمية',
            'catalog.sortBy': 'ترتيب حسب:',
            'catalog.sortFeatured': 'المميّزة',
            'catalog.sortPriceAsc': 'السعر: من الأقل للأعلى',
            'catalog.sortPriceDesc': 'السعر: من الأعلى للأقل',
            'catalog.emptyTitle': 'لا توجد شموع تطابق بحثك',
            'catalog.emptySub': 'جرّب مسح البحث أو اختيار «جميع الشموع».',
            'catalog.defaultLabel': 'الافتراضي:',
            'catalog.priceLabel': 'السعر',
            'catalog.customize': 'تخصيص',
            'catalog.customizeTitle': 'خصّص العطر ولون الشمع',
            'catalog.quickAddAria': 'إضافة سريعة إلى السلة',

            // Custom Builder Section
            'builder.eyebrow': 'تصميم خاص حسب ذوقك',
            'builder.title': 'صمّم شمعتك الخاصة',
            'builder.subtitle': 'ابتكر قطعة فريدة تليق بمساحتك، أو أضف عليها عنواناً شخصياً كهدية مميّزة لمن تحب.',
            'builder.livePreview': 'معاينة مباشرة من الاستوديو',
            'builder.svgSubtitle': 'تُصب يدوياً في مصر',
            'builder.defaultLabelTitle': 'ملاذ دافئ',
            'builder.step1': '1. اختر الإناء والحجم',
            'builder.vessel1Name': 'فخار تيراكوتا',
            'builder.vessel1Meta': '250 جم • 45 ساعة احتراق',
            'builder.vessel1Price': '650 ج.م',
            'builder.vessel2Name': 'زجاج كهرماني',
            'builder.vessel2Meta': '250 جم • 45 ساعة احتراق',
            'builder.vessel2Price': '590 ج.م',
            'builder.vessel3Name': 'خزف المريمية',
            'builder.vessel3Meta': '400 جم • 65 ساعة احتراق',
            'builder.vessel3Price': '820 ج.م',
            'builder.step2': '2. درجة لون الشمع الطبيعي',
            'builder.step3': '3. الزيت العطري المميّز',
            'builder.scentOpt1': 'ياسمين النيل والنيرولي (زهري)',
            'builder.scentOpt2': 'تين الإسكندرية وخشب الأرز (ترابي)',
            'builder.scentOpt3': 'عنبر سيوة والعود (دافئ ومتبّل)',
            'builder.scentOpt4': 'الشاي الأبيض والمريمية (نباتي منعش)',
            'builder.scentOpt5': 'الهيل المحمّص والفانيليا (دافئ وحلو)',
            'builder.step4': '4. تجربة الفتيل',
            'builder.wick1': 'قطن مجدول (+0 ج.م)',
            'builder.wick2': 'خشب بطقطقة دافئة (+50 ج.م)',
            'builder.step5': '5. عنوان الملصق الشخصي',
            'builder.maxChars': '(بحد أقصى 20 حرفاً)',
            'builder.labelPlaceholder': 'مثال: عيد ميلاد سعيد يا نور',
            'builder.studioNote': 'تُصب يدوياً عند الطلب خلال 48 ساعة في استوديو العمل.',
            'builder.addBtnPrefix': 'أضف الشمعة المصمّمة —',
            'builder.waxSuffix': 'شمع',

            // Botanical Scent Notes Section
            'scents.eyebrow': 'اللوحة العطرية',
            'scents.title': 'تركيباتنا العطرية المميّزة',
            'scents.c1Tag': '01 • ترابي وساحلي',
            'scents.c1Title': 'تين الإسكندرية وخشب الأرز',
            'scents.c1Desc': 'أوراق التين الأخضر الناضج تحت الشمس، مع نسمات البحر، يستقر على قاعدة دافئة من خشب أرز الأطلس.',
            'scents.c2Tag': '02 • زهري ليلي',
            'scents.c2Title': 'ياسمين النيل والنيرولي',
            'scents.c2Desc': 'ياسمين الفل المصري المتفتّح ليلاً مع زهر النارنج ولمسة ناعمة من المسك الأبيض.',
            'scents.c3Tag': '03 • دفء الصحراء',
            'scents.c3Title': 'عنبر سيوة والعود',
            'scents.c3Desc': 'عنبر راتنجي ذهبي وخشب العود المدخّن مع خشب الصندل وهمسة خفيفة من الفلفل الأسود.',
            'scents.c4Tag': '04 • دفء التوابل',
            'scents.c4Title': 'الهيل والفانيليا',
            'scents.c4Desc': 'حبّات الهيل الأخضر المطحون وفانيليا مدغشقر مع نفحة دافئة من السكر البني المحمّص.',

            // Our Story Section
            'story.badge': 'قصتنا • بدأت عام 2024',
            'story.titleStart': 'حرفية يدوية بأنامل',
            'story.titleAccent': 'ثلاثة أصدقاء.',
            'story.p1': 'بدأت حكاية NŌR & CLAY حول طاولة مطبخ مشمسة في الإسكندرية، حيث اجتمع ثلاثة أصدقاء طفولة — مهندسة معمارية، وخزّاف، ومصمّمة عطور نباتية — يجمعهم شغف بإعادة الجمال الحسي الهادئ إلى البيوت المصرية العصرية.',
            'story.p2': 'كل تصميم منحوت يُشكّل يدوياً، وكل إناء خزفي يُدار على عجلة الفخار المحلية، وتُصب كل دفعة يدوياً من شمع الصويا المستدام وشمع العسل العضوي لاحتراق نقي خالٍ من السموم.',
            'story.f1Initial': 'ل',
            'story.f1Name': 'ليلى منصور',
            'story.f1Role': 'التشكيل المنحوت',
            'story.f1Bio': 'مهندسة معمارية تصمّم أقواسنا المضلّعة وقوالبنا الهندسية.',
            'story.f2Initial': 'ف',
            'story.f2Name': 'فريدة زكي',
            'story.f2Role': 'خبيرة العطور',
            'story.f2Bio': 'تمزج الزيوت العطرية النقية والراتنجات النباتية بتوازن فريد.',
            'story.f3Initial': 'ي',
            'story.f3Name': 'يوسف نبيل',
            'story.f3Role': 'حرفي الفخار والشمع',
            'story.f3Bio': 'خزّاف يصنع الأواني القابلة لإعادة الاستخدام ويضبط جودة الاحتراق.',
            'story.img1Alt': 'شموع عمودية منحوتة',
            'story.img2Alt': 'أجواء شموع دافئة وبسيطة',
            'story.quote': '«حين تنتهي شمعتك من الاحتراق، تبدأ حياة ثانية للإناء كأصيص نباتات أو فنجان إسبريسو.»',
            'story.smallBatchTag': 'كميات محدودة',
            'story.smallBatchTitle': 'بلا بارافين. بلا فثالات.',

            // Newsletter & Footer
            'newsletter.eyebrow': 'انضم إلى عالمنا الدافئ',
            'newsletter.title': 'احصل على خصم 10% على طلبك الأول',
            'newsletter.body': 'كن أول من يعرف عن إصدارات رمضان والشتاء الموسمية، وورش الفخار في الزمالك وكفر عبده، والعروض الخاصة.',
            'newsletter.placeholder': 'أدخل بريدك الإلكتروني...',
            'newsletter.cta': 'اشترك الآن',
            'footer.blurb': 'شموع ديكورية ونباتية معطّرة تُصب يدوياً بأنامل ثلاثة أصدقاء في مصر.',
            'footer.instagramAria': 'إنستغرام',
            'footer.tiktokAria': 'تيك توك',
            'footer.pinterestAria': 'بينتريست',
            'footer.col1Title': 'المجموعات',
            'footer.col1Link1': 'شموع منحوتة وديكورية',
            'footer.col1Link2': 'أواني زجاجية وخزفية',
            'footer.col1Link3': 'صناديق الهدايا المختارة',
            'footer.col1Link4': 'الإصدارات الموسمية',
            'footer.col2Title': 'العناية بالشموع والاستوديو',
            'footer.col2Link1': 'صمّم شمعتك الخاصة',
            'footer.col2Link2': 'تعرّف على المؤسّسين الثلاثة',
            'footer.col2Tip1': 'قصّ الفتيل إلى 5 مم قبل كل إشعال',
            'footer.col2Tip2': 'اترك سطح الشمع يذوب حتى الحواف في أول إشعال',
            'footer.col3Title': 'الزيارة والتواصل',
            'footer.address': 'أونلاين',
            'footer.hours': '(الأحد–الخميس، 10 ص–8 م)',
            'footer.copyright': '© 2026 NŌR & CLAY للشموع الحرفية في مصر. جميع الحقوق محفوظة. الأسعار شاملة ضريبة القيمة المضافة بالجنيه المصري.',

            // Product Customization Modal
            'modal.closeAria': 'إغلاق النافذة',
            'modal.imgAlt': 'معاينة المنتج',
            'modal.scentLabel': 'اختر العطر النباتي',
            'modal.colorLabel': 'اختر درجة لون الشمع',
            'modal.swatchCream': 'كريمي دافئ',
            'modal.swatchTerracotta': 'تيراكوتا',
            'modal.swatchSage': 'مريمية',
            'modal.confirmBtn': 'أضف الشمعة المخصّصة إلى السلة',

            // Shopping Cart Drawer
            'cart.title': 'سلة مشترياتك',
            'cart.closeAria': 'إغلاق السلة',
            'cart.subtotal': 'المجموع الفرعي',
            'cart.shipping': 'الشحن (القاهرة والإسكندرية)',
            'cart.free': 'مجاني',
            'cart.total': 'الإجمالي',
            'cart.emptyTitle': 'سلة مشترياتك فارغة حالياً',
            'cart.emptySub': 'استكشف مجموعتنا المصبوبة يدوياً أو صمّم شمعتك الخاصة.',
            'cart.scentPrefix': 'العطر:',
            'cart.finishPrefix': 'التشطيب:',
            'cart.decreaseQty': 'تقليل الكمية',
            'cart.increaseQty': 'زيادة الكمية',
            'cart.namePlaceholder': 'الاسم الكامل',
            'cart.phonePlaceholder': 'رقم الموبايل المصري (+20 1...)',
            'cart.addressPlaceholder': 'المحافظة والحي وعنوان الشارع',
            'cart.checkoutProceed': 'إتمام الطلب (دفع عند الاستلام / إنستاباي)',
            'cart.checkoutConfirm': 'تأكيد الطلب (دفع عند الاستلام / إنستاباي)',
            'cart.shippingUnlocked': 'لقد حصلت على <strong>شحن سريع مجاني</strong>!',
            'cart.shippingRemaining': 'أضف <span class="font-semibold text-terracotta">{amount}</span> إضافية للحصول على شحن مجاني',
            'cart.bespokePrefix': 'تصميم خاص',

            // Toast & Validation Messages
            'toast.added': 'تمت إضافة «{name}» ({scent}) إلى سلتك!',
            'toast.emptyCart': 'سلة مشترياتك فارغة! أضف شمعة أولاً.',
            'toast.missingCheckout': 'يرجى إدخال اسمك ورقم الموبايل المصري.',
            'toast.orderSuccess': 'شكراً يا {name}! تم استلام طلب الشموع الحرفية بنجاح.',
            'toast.newsletterSuccess': 'أهلاً بك في NŌR & CLAY! استخدم كود <span dir="ltr" class="bidi-ltr font-semibold">SANCTUARY10</span> لخصم 10%.',

            // Currency unit
            'currency.unit': 'ج.م',
            'footer.adminLink': 'Admin',

            // Admin Dashboard
            'admin.metaTitle': 'NŌR & CLAY | Admin',
            'admin.metaDescription': 'إدارة منتجات شموع NŌR & CLAY والأسعار والوصف بالعربية والإنجليزية والصور مباشرة عبر Supabase.',
            'admin.badge': 'Admin',
            'admin.viewStore': 'عرض المتجر',
            'admin.signOut': 'تسجيل الخروج',
            'admin.setupBadge': 'مطلوب ربط Supabase',
            'admin.setupTitle': 'اربط مشروع Supabase الخاص بك',
            'admin.setupDesc': 'الصق رابط مشروع Supabase ومفتاح Publishable (anon) العام أدناه للتجربة الفورية، أو احفظهما داخل ملف js/supabase-config.js ليظهر التحديث لكل الزوّار.',
            'admin.setupUrlLabel': 'رابط مشروع Supabase (Project URL)',
            'admin.setupKeyLabel': 'المفتاح العام (Publishable / Anon Key)',
            'admin.setupKeyNote': 'استخدم المفتاح العام فقط (anon/publishable) — لا تضع مفتاح service_role السري أبداً.',
            'admin.setupConnectBtn': 'حفظ والاتصال',
            'admin.setupResetBtn': 'مسح المفاتيح المحفوظة',
            'admin.setupInvalid': 'يرجى إدخال رابط https:// صحيح ومفتاح Publishable (anon) سليم.',
            'admin.setupConnected': 'تم الاتصال بـ Supabase! سجّل الدخول بحساب الأدمن أدناه.',
            'admin.localConfigBanner': 'تستخدم حالياً مفاتيح Supabase المحفوظة في المتصفح للتجربة. أضفها داخل ملف js/supabase-config.js ليرى كل الزوّار التحديثات المباشرة.',
            'admin.loginEyebrow': 'بوابة المؤسّسين',
            'admin.loginTitle': 'تسجيل الدخول لإدارة المنتجات',
            'admin.loginSubtitle': 'عدّل الشموع والأسعار بالجنيه المصري والوصف العربي/الإنجليزي وصور المنتجات.',
            'admin.emailLabel': 'البريد الإلكتروني للأدمن',
            'admin.passwordLabel': 'كلمة المرور',
            'admin.loginBtn': 'دخول إلى لوحة الإدارة',
            'admin.signingIn': 'جارٍ تسجيل الدخول...',
            'admin.backToStore': 'العودة إلى متجر NŌR & CLAY',
            'admin.kpiTotal': 'إجمالي الشموع',
            'admin.kpiActive': 'معروضة بالمتجر',
            'admin.kpiHidden': 'مسودّات مخفية',
            'admin.kpiAvgPrice': 'متوسط السعر',
            'admin.searchPlaceholder': 'ابحث بالاسم العربي أو الإنجليزي...',
            'admin.allCategories': 'كل الفئات',
            'admin.addProductBtn': 'إضافة شمعة جديدة',
            'admin.refreshBtn': 'تحديث',
            'admin.loadingProducts': 'جارٍ تحميل الشموع من Supabase...',
            'admin.noProductsTitle': 'لا توجد شموع حالياً',
            'admin.noProductsSub': 'اضغط على «إضافة شمعة جديدة» لنشر أول منتج.',
            'admin.statusActive': 'منشور',
            'admin.statusHidden': 'مخفي',
            'admin.quickPriceLabel': 'السعر (ج.م)',
            'admin.savePriceBtn': 'حفظ',
            'admin.editBtn': 'تعديل',
            'admin.deleteBtn': 'حذف',
            'admin.hideBtn': 'إخفاء',
            'admin.showBtn': 'نشر',
            'admin.modalAddTitle': 'إضافة شمعة جديدة',
            'admin.modalEditTitle': 'تعديل الشمعة',
            'admin.imageSectionTitle': 'صورة المنتج',
            'admin.uploadLabel': 'رفع صورة إلى Supabase Storage',
            'admin.uploadHint': 'PNG أو JPG أو WEBP (يفضّل نسبة 4:5 طولية، بحد أقصى 5 ميجا)',
            'admin.uploading': 'جارٍ رفع الصورة...',
            'admin.uploadSuccess': 'تم رفع الصورة إلى Supabase Storage بنجاح!',
            'admin.imageUrlLabel': 'أو رابط الصورة المباشر',
            'admin.nameEnLabel': 'اسم المنتج (بالإنجليزية) *',
            'admin.nameArLabel': 'اسم المنتج (بالعربية)',
            'admin.categoryLabel': 'الفئة *',
            'admin.priceLabel': 'السعر (ج.م) *',
            'admin.sortOrderLabel': 'ترتيب العرض',
            'admin.burnEnLabel': 'مدة الاحتراق (بالإنجليزية)',
            'admin.burnArLabel': 'مدة الاحتراق (بالعربية)',
            'admin.scentLabel': 'العطر الافتراضي',
            'admin.colorLabel': 'لون الشمع الافتراضي',
            'admin.badgeEnLabel': 'الشارة (بالإنجليزية)',
            'admin.badgeArLabel': 'الشارة (بالعربية)',
            'admin.descEnLabel': 'الوصف (بالإنجليزية)',
            'admin.descArLabel': 'الوصف (بالعربية)',
            'admin.activeToggleLabel': 'ظاهر في المتجر للزوّار (منشور)',
            'admin.cancelBtn': 'إلغاء',
            'admin.saveProductBtn': 'حفظ الشمعة',
            'admin.saving': 'جارٍ الحفظ...',
            'admin.deleteTitle': 'حذف الشمعة؟',
            'admin.deleteConfirmText': 'سيتم حذف «{name}» نهائياً من قاعدة بيانات Supabase.',
            'admin.deleteConfirmBtn': 'نعم، احذف',
            'admin.toastSaved': 'تم حفظ «{name}» بنجاح!',
            'admin.toastPriceUpdated': 'تم تحديث السعر إلى {price}!',
            'admin.toastDeleted': 'تم حذف «{name}» من المتجر.',
            'admin.toastStatusUpdated': 'تم تحديث حالة العرض لـ «{name}».',
            'admin.toastSignedOut': 'تم تسجيل الخروج بأمان.',

            // Checkout Order & WhatsApp Confirmation
            'cart.submittingOrder': 'جارٍ إرسال الطلب...',
            'cart.missingAddress': 'يرجى إدخال الاسم ورقم الموبايل وعنوان التوصيل.',
            'cart.orderConfirmedTitle': 'تم استلام طلبك بنجاح!',
            'cart.orderCodeLabel': 'رقم الطلب',
            'cart.orderConfirmedNote': 'اضغط أدناه لإرسال ملخص طلبك مباشرة عبر واتساب لتأكيد التوصيل أو التحويل عبر إنستاباي.',
            'cart.sendWhatsappBtn': 'إرسال الطلب عبر واتساب',
            'cart.continueShoppingBtn': 'متابعة التسوّق',

            // Admin Orders Tab
            'admin.tabProducts': 'الشموع',
            'admin.tabOrders': 'الطلبات',
            'admin.ordersKpiTotal': 'إجمالي الطلبات',
            'admin.ordersKpiNew': 'طلبات جديدة',
            'admin.ordersKpiActive': 'قيد التجهيز / الشحن',
            'admin.ordersKpiRevenue': 'إجمالي المبيعات',
            'admin.ordersSearchPlaceholder': 'ابحث برقم الطلب أو اسم العميل أو الموبايل...',
            'admin.ordersAllStatuses': 'كل الحالات',
            'admin.statusNew': 'جديد',
            'admin.statusPreparing': 'جاري التجهيز',
            'admin.statusShipped': 'تم الشحن',
            'admin.statusDelivered': 'تم التسليم',
            'admin.statusCancelled': 'ملغي',
            'admin.ordersLoading': 'جارٍ تحميل الطلبات من Supabase...',
            'admin.ordersEmptyTitle': 'لا توجد طلبات حتى الآن',
            'admin.ordersEmptySub': 'الطلبات التي يقدّمها العملاء من المتجر ستظهر هنا تلقائياً.',
            'admin.ordersItemsLabel': 'المنتجات المطلوبة',
            'admin.ordersWhatsappCustomer': 'مراسلة العميل واتساب',
            'admin.ordersDeleteConfirm': 'هل تريد حذف الطلب {code} نهائياً؟',
            'admin.ordersStatusSaved': 'تم تحديث حالة الطلب {code} إلى «{status}».',
            'admin.ordersDeleted': 'تم حذف الطلب {code}.',
            'admin.ordersTableMissing': 'أنشئ جدول "orders" في Supabase SQL Editor لبدء استقبال الطلبات هنا.'
        }
    };

    // Structured Arabic mappings for dynamic catalog products & option values
    const PRODUCT_AR = {
        c1: {
            name: 'شمعة القوس المضلّع',
            badge: 'الأكثر مبيعاً',
            burnTime: '30 ساعة',
            description: 'قوس هندسي معماري مصبوب من مزيج شمع العسل العضوي وشمع الصويا.'
        },
        c2: {
            name: 'إناء ياسمين النيل الزجاجي',
            badge: 'مميّزة',
            burnTime: '50 ساعة',
            description: 'مصبوبة يدوياً في زجاج كهرماني قابل لإعادة الاستخدام مع فتيل خشبي بطقطقة دافئة.'
        },
        c3: {
            name: 'ثنائي فينوس والفقاعات المنحوت',
            badge: 'قطعة فنية',
            burnTime: '28 ساعة',
            description: 'ثنائي منحوت بتصميم بسيط يزيّن طاولات القهوة وصواني حجر الترافرتين.'
        },
        c4: {
            name: 'إناء غروب سيوة الخزفي',
            badge: 'فخار يدوي',
            burnTime: '55 ساعة',
            description: 'إناء تيراكوتا غير مطلي مشكّل على العجلة اليدوية، غني بعبق العود الصحراوي والعنبر.'
        },
        c5: {
            name: 'طقم هدايا الملاذ الثلاثي',
            badge: 'جاهز للإهداء',
            burnTime: '120 ساعة إجمالاً',
            description: 'ثلاث شموع نباتية بوزن 180 جم داخل صندوق تذكاري مبطّن بالكتان مع مقصّ فتيل نحاسي.'
        },
        c6: {
            name: 'فانوس الهيل المتبّل والتمر',
            badge: 'إصدار محدود',
            burnTime: '48 ساعة',
            description: 'مزيج احتفالي دافئ من الهيل الأخضر المطحون والتمر المحمّص وفانيليا مدغشقر.'
        },
        c7: {
            name: 'زوج الشموع الحلزونية (قطعتان)',
            badge: 'لمائدة العشاء',
            burnTime: '18 ساعة',
            description: 'شموع عشاء ملتوية يدوياً بلا تنقيط لأمسيات ومائدة حميمة.'
        },
        c8: {
            name: 'صندوق طقوس الخزف للأحبّة والأصدقاء',
            badge: 'مجموعة مختارة',
            burnTime: '85 ساعة إجمالاً',
            description: 'يضم شمعتنا الخزفية المميّزة وشمعة القوس المضلّع مع أعواد ثقاب طويلة.'
        }
    };

    const CATEGORY_AR = {
        'Sculptural/Decorative': 'منحوتة وديكورية',
        'Jar Candles': 'شموع الأواني',
        'Gift Sets': 'مجموعات الهدايا',
        'Seasonal': 'إصدارات موسمية'
    };

    const SCENT_AR = {
        'Alexandria Fig & Cedar': 'تين الإسكندرية وخشب الأرز',
        'Nile Jasmine & Neroli': 'ياسمين النيل والنيرولي',
        'Siwa Amber & Oud': 'عنبر سيوة والعود',
        'White Tea & Sage': 'الشاي الأبيض والمريمية',
        'Roasted Cardamom & Vanilla': 'الهيل المحمّص والفانيليا',
        'Unscented (Pure Organic Beeswax)': 'بدون عطر (شمع عسل عضوي نقي)'
    };

    const COLOR_AR = {
        'Warm Cream': 'كريمي دافئ',
        'Terracotta Blush': 'تيراكوتا وردي',
        'Olive Sage': 'مريمية زيتونية',
        'Raw Ivory': 'عاجي خام',
        'Desert Sand': 'رمال الصحراء',
        'Blush Clay': 'طين وردي',
        'Dried Sage': 'مريمية مجففة'
    };

    const VESSEL_AR = {
        'Terracotta Ceramic (250g)': 'فخار تيراكوتا (250 جم)',
        'Frosted Amber Glass (250g)': 'زجاج كهرماني مصنفر (250 جم)',
        'Sage Stoneware (400g)': 'خزف المريمية (400 جم)'
    };

    const WICK_AR = {
        'Single Cotton Wick': 'فتيل قطني مفرد',
        'Crackling Wood Wick': 'فتيل خشبي بطقطقة دافئة'
    };

    /* ----------------------------------------------------------------------
       State & Helpers
       ---------------------------------------------------------------------- */
    function getStoredTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEYS.theme);
            if (saved === 'dark' || saved === 'light') return saved;
        } catch (_) {}
        return null;
    }

    function getPreferredTheme() {
        const stored = getStoredTheme();
        if (stored) return stored;
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    }

    function getPreferredLang() {
        try {
            const saved = localStorage.getItem(STORAGE_KEYS.lang);
            if (saved === 'ar' || saved === 'en') return saved;
        } catch (_) {}
        return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
    }

    let currentTheme = getPreferredTheme();
    let currentLang = getPreferredLang();

    function t(key, vars) {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        let str = dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] || key);
        if (vars) {
            Object.keys(vars).forEach(k => {
                str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
            });
        }
        return str;
    }

    function formatPrice(amount) {
        const num = Number(amount).toLocaleString('en-US');
        return `${num} ${t('currency.unit')}`;
    }

    function translateCategory(cat) {
        return currentLang === 'ar' ? (CATEGORY_AR[cat] || cat) : cat;
    }

    function translateScent(scent) {
        return currentLang === 'ar' ? (SCENT_AR[scent] || scent) : scent;
    }

    function translateColor(color) {
        if (currentLang !== 'ar') return color;
        if (COLOR_AR[color]) return COLOR_AR[color];
        // Handle composite finish string "WaxName • Wick"
        if (color && color.includes(' • ')) {
            const parts = color.split(' • ');
            return parts.map(p => COLOR_AR[p] || WICK_AR[p] || p).join(' • ');
        }
        return color;
    }

    function translateVessel(vessel) {
        return currentLang === 'ar' ? (VESSEL_AR[vessel] || vessel) : vessel;
    }

    function translateWick(wick) {
        return currentLang === 'ar' ? (WICK_AR[wick] || wick) : wick;
    }

    function translateProduct(product) {
        if (currentLang !== 'ar') {
            return {
                name: product.name,
                category: product.category,
                badge: product.badge,
                burnTime: product.burnTime,
                defaultScent: product.defaultScent,
                defaultColor: product.defaultColor,
                description: product.description
            };
        }
        const ar = PRODUCT_AR[product.id] || {};
        return {
            name: product.nameAr || ar.name || product.name,
            category: translateCategory(product.category),
            badge: product.badgeAr || ar.badge || product.badge,
            burnTime: product.burnTimeAr || ar.burnTime || product.burnTime,
            defaultScent: translateScent(product.defaultScent),
            defaultColor: translateColor(product.defaultColor),
            description: product.descriptionAr || ar.description || product.description
        };
    }

    function matchesLocalizedSearch(product, query) {
        if (!query) return true;
        const q = query.toLowerCase().trim();
        const ar = PRODUCT_AR[product.id] || {};
        const fields = [
            product.name || '',
            product.nameAr || '',
            product.defaultScent || '',
            product.description || '',
            product.descriptionAr || '',
            product.category || '',
            product.badge || '',
            product.badgeAr || '',
            ar.name || '',
            ar.description || '',
            SCENT_AR[product.defaultScent] || '',
            CATEGORY_AR[product.category] || ''
        ];
        return fields.some(f => f.toLowerCase().includes(q));
    }

    /* ----------------------------------------------------------------------
       Apply Theme & Language to DOM
       ---------------------------------------------------------------------- */
    function updateThemeToggleUI() {
        const btn = document.getElementById('theme-toggle-btn');
        if (!btn) return;
        const isDark = currentTheme === 'dark';
        btn.setAttribute('aria-pressed', String(isDark));
        const label = isDark ? t('theme.toLight') : t('theme.toDark');
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);

        const icon = btn.querySelector('i');
        if (icon) {
            icon.className = isDark ? 'ph ph-sun text-base sm:text-lg' : 'ph ph-moon text-base sm:text-lg';
        }
    }

    function updateLangToggleUI() {
        const btn = document.getElementById('lang-toggle-btn');
        if (!btn) return;
        btn.textContent = t('lang.toggleLabel');
        btn.setAttribute('aria-label', t('lang.toggleAria'));
        btn.setAttribute('title', t('lang.toggleTitle'));
    }

    function applyTheme(theme, persist) {
        currentTheme = theme === 'dark' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEYS.theme, currentTheme);
            } catch (_) {}
        }
        updateThemeToggleUI();
        window.dispatchEvent(new CustomEvent('nc:themechange', { detail: { theme: currentTheme } }));
    }

    function applyTranslations() {
        const html = document.documentElement;
        html.setAttribute('lang', currentLang);
        html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

        // Page-aware Document Title & Meta Description
        const pageKey = html.getAttribute('data-i18n-page');
        const titleKey = pageKey === 'admin' ? 'admin.metaTitle' : 'meta.title';
        const descKey = pageKey === 'admin' ? 'admin.metaDescription' : 'meta.description';

        document.title = t(titleKey);
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', t(descKey));
        }

        // Standard textContent elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key) el.textContent = t(key);
        });

        // HTML-aware elements (if any)
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (key) el.innerHTML = t(key);
        });

        // Placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key) el.setAttribute('placeholder', t(key));
        });

        // Aria-labels
        document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
            const key = el.getAttribute('data-i18n-aria-label');
            if (key) el.setAttribute('aria-label', t(key));
        });

        // Titles
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            if (key) el.setAttribute('title', t(key));
        });

        // Alt text
        document.querySelectorAll('[data-i18n-alt]').forEach(el => {
            const key = el.getAttribute('data-i18n-alt');
            if (key) el.setAttribute('alt', t(key));
        });

        // Wax swatch titles (dynamic from data-wax-name)
        document.querySelectorAll('.wax-color-btn[data-wax-name]').forEach(btn => {
            const translated = translateColor(btn.dataset.waxName);
            btn.setAttribute('title', translated);
            btn.setAttribute('aria-label', translated);
        });

        // Modal scent select options (translate visible labels while keeping canonical English values)
        const modalScentSelect = document.getElementById('modal-scent-select');
        if (modalScentSelect) {
            Array.from(modalScentSelect.options).forEach(opt => {
                opt.textContent = translateScent(opt.value);
            });
        }

        updateLangToggleUI();
        updateThemeToggleUI();
        window.dispatchEvent(new CustomEvent('nc:langchange', { detail: { lang: currentLang } }));
    }

    function setLang(lang, persist) {
        currentLang = lang === 'ar' ? 'ar' : 'en';
        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEYS.lang, currentLang);
            } catch (_) {}
        }
        applyTranslations();
    }

    function toggleTheme() {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
    }

    function toggleLang() {
        setLang(currentLang === 'ar' ? 'en' : 'ar', true);
    }

    /* ----------------------------------------------------------------------
       Initialization
       ---------------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(currentTheme, false);
        applyTranslations();

        const themeBtn = document.getElementById('theme-toggle-btn');
        if (themeBtn) {
            themeBtn.addEventListener('click', toggleTheme);
        }

        const langBtn = document.getElementById('lang-toggle-btn');
        if (langBtn) {
            langBtn.addEventListener('click', toggleLang);
        }

        // Follow OS dark-mode changes only if the user hasn't chosen explicitly
        if (window.matchMedia) {
            const mq = window.matchMedia('(prefers-color-scheme: dark)');
            const onMediaChange = (e) => {
                if (!getStoredTheme()) {
                    applyTheme(e.matches ? 'dark' : 'light', false);
                }
            };
            if (mq.addEventListener) {
                mq.addEventListener('change', onMediaChange);
            } else if (mq.addListener) {
                mq.addListener(onMediaChange);
            }
        }

        // Re-enable smooth transitions after first paint completes
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.documentElement.classList.remove('no-theme-transition');
            });
        });
    });

    // Expose clean API for page scripts
    window.NCApp = {
        getTheme: () => currentTheme,
        setTheme: (theme) => applyTheme(theme, true),
        toggleTheme,
        getLang: () => currentLang,
        setLang: (lang) => setLang(lang, true),
        toggleLang,
        t,
        formatPrice,
        translateProduct,
        translateCategory,
        translateScent,
        translateColor,
        translateVessel,
        translateWick,
        matchesLocalizedSearch,
        PRODUCT_AR
    };
})();
