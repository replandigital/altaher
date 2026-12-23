/* Al Taher: English / Arabic switch. Translates text nodes, placeholders and labels in place
   (including content rendered later by app.js) and flips the page to RTL for Arabic. */
(() => {
const AR = {
  /* top bar + header */
  'Building a Stronger Egypt Together': 'نبني مصر أقوى معًا', 'Follow Us': 'تابعنا',
  'Search for products, brands and more…': 'ابحث عن منتجات، ماركات والمزيد…',
  'Call Us': 'اتصل بنا', 'Mon – Sat 8:00 AM – 6:00 PM': 'السبت – الخميس ٨ ص – ٦ م',
  'Account': 'حسابي', 'Wishlist': 'المفضلة', 'Cart': 'السلة', 'All Categories': 'كل الأقسام',
  'Home': 'الرئيسية', 'Products': 'المنتجات', 'Brands': 'الماركات', 'Services': 'الخدمات', 'Projects': 'المشروعات', 'About Us': 'من نحن', 'Contact Us': 'تواصل معنا',
  'Search products': 'ابحث في المنتجات', 'Search': 'بحث',
  /* hero */
  'Build today a better tomorrow': 'ابنِ اليوم لغدٍ أفضل', 'Paints, cement, steel and tools from trusted brands, delivered to your site.': 'دهانات وأسمنت وحديد وعدد من ماركات موثوقة، بتوصل لحد موقعك.',
  'How much paint do you need?': 'محتاج دهان قد إيه؟', 'Wall area': 'مساحة الحوائط', 'm²': 'م²', 'Coats': 'عدد الأوجه', '1 coat': 'وش واحد', '2 coats': 'وشين', '3 coats': '3 أوجه', 'litres': 'لتر', 'buckets of 18L': 'بستلة 18 لتر',
  'Premium Building Materials': 'مواد بناء عالية الجودة', 'Build Today': 'ابنِ اليوم', 'A Better': 'لغدٍ', 'Tomorrow': 'أفضل',
  'High-quality paints, construction materials and industrial supplies from trusted global brands.': 'دهانات ومواد بناء ومستلزمات صناعية عالية الجودة من أشهر الماركات العالمية.',
  'Shop Paints': 'تسوق الدهانات', 'Project Supply': 'توريد المشروعات', 'Everything Your': 'كل اللي', 'Site Needs,': 'يحتاجه موقعك،', 'Delivered': 'لحد عندك',
  'Cement, steel, insulation and more, delivered on schedule to sites across Egypt.': 'أسمنت وحديد وعوازل وأكتر، بتوصل في معادها لكل المواقع في مصر.',
  'Request a Quote': 'اطلب عرض سعر', 'Tools & Accessories': 'العدد والإكسسوارات', 'The Right Tool': 'العدة الصح', 'For Every': 'لكل', 'Job': 'شغلانة',
  'Power tools, hand tools and accessories for professionals and DIY.': 'عدد كهربائية ويدوية وإكسسوارات للمحترفين وللاستخدام المنزلي.',
  'Shop Tools': 'تسوق العدد', 'Colors': 'ألوان', 'Protect': 'تحمي', 'Inspire': 'وتُلهم',
  'Previous slide': 'الشريحة السابقة', 'Next slide': 'الشريحة التالية',
  /* features */
  'Fast Delivery': 'توصيل سريع', 'All over Egypt': 'لكل محافظات مصر', 'Trusted Quality': 'جودة مضمونة', 'Original Products': 'منتجات أصلية',
  'Expert Support': 'دعم متخصص', "We're here to help": 'إحنا هنا نساعدك', 'Cash on Delivery': 'الدفع عند الاستلام', 'Pay when it arrives': 'ادفع لما يوصلك',
  /* sections */
  'Shop by Category': 'تسوق حسب القسم', 'View All Categories': 'كل الأقسام', 'About Al Taher': 'عن الطاهر',
  'Your Trusted Partner': 'شريكك الموثوق', 'in Building Materials': 'في مواد البناء',
  'Al Taher is a leading supplier of high-quality building materials in Egypt. We provide innovative and reliable solutions for residential, commercial and industrial projects, with a strong commitment to quality, service and customer satisfaction.':
    'الطاهر من أكبر موردي مواد البناء عالية الجودة في مصر. بنقدّم حلول مبتكرة وموثوقة للمشروعات السكنية والتجارية والصناعية، مع التزام كامل بالجودة والخدمة ورضا العملاء.',
  'Learn More': 'اعرف أكتر', 'Stronger': 'أساس', 'Foundations': 'أقوى', 'Brighter': 'ومستقبل', 'Futures': 'أنور',
  'Request A Quote': 'اطلب عرض سعر', 'Get the best prices and expert advice for your project. Fill out the form and we will contact you soon.': 'احصل على أفضل الأسعار ونصيحة المتخصصين لمشروعك. املأ البيانات وهنتواصل معاك قريب.',
  'Full Name *': 'الاسم بالكامل *', 'Phone Number *': 'رقم الموبايل *', 'Email Address': 'البريد الإلكتروني', 'Project details: materials, quantities, location *': 'تفاصيل المشروع: الخامات، الكميات، المكان *',
  'Send Request': 'إرسال الطلب', 'Featured Products': 'منتجات مميزة', 'View All Products': 'كل المنتجات', 'Special Offers': 'عروض خاصة', 'View All Offers': 'كل العروض',
  'All Products': 'كل المنتجات', 'Sort': 'ترتيب', 'Sort: Featured': 'ترتيب: المميز', 'Price: Low to High': 'السعر: من الأقل للأعلى', 'Price: High to Low': 'السعر: من الأعلى للأقل', 'Name: A–Z': 'الاسم: أ – ي',
  'All': 'الكل', 'Offers': 'العروض', 'No products match. Try another search or category.': 'مفيش منتجات مطابقة. جرّب بحث أو قسم تاني.',
  'Brands We Carry': 'الماركات المتوفرة', 'Delivering materials for real projects': 'بنورّد الخامات لمشروعات حقيقية', 'Our Supply Process': 'إزاي بنورّد',
  'Colour Story': 'حكاية الألوان', 'A more colourful tomorrow': 'بكرة ألوانه أحلى', 'Choosing the Right Paint': 'إزاي تختار الدهان الصح', 'Video coming soon': 'الفيديو قريبًا',
  'From our warehouses to your site: how we plan, load and deliver building materials on schedule.': 'من مخازننا لموقعك: إزاي بنخطط ونحمّل ونوصّل الخامات في معادها.',
  'Interior or exterior, matte or gloss: a quick guide to picking the right paint for every surface.': 'داخلي ولا خارجي، مطفي ولا لامع: دليل سريع لاختيار الدهان المناسب لكل سطح.',
  /* footer */
  'Your trusted partner for high-quality building materials and paint solutions in Egypt.': 'شريكك الموثوق لمواد البناء والدهانات عالية الجودة في مصر.',
  'Quick Links': 'روابط سريعة', 'My Orders': 'طلباتي', 'Our Products': 'منتجاتنا', 'Contact Information': 'بيانات التواصل', 'Alexandria, Egypt': 'الإسكندرية، مصر',
  'Mon – Sat: 8:00 AM – 6:00 PM': 'السبت – الخميس: ٨ ص – ٦ م', 'All Rights Reserved.': 'جميع الحقوق محفوظة.', 'Al Taher Building Materials. All Rights Reserved.': 'الطاهر لمواد البناء. جميع الحقوق محفوظة.', 'Al Taher Building Materials.': 'الطاهر لمواد البناء.',
  'View cart': 'عرض السلة', 'Back to top': 'لأعلى', 'Close': 'إغلاق', 'Previous': 'السابق', 'Next': 'التالي',
  /* categories */
  'Paints & Coatings': 'الدهانات والطلاءات', 'Cement & Concrete': 'الأسمنت والخرسانة', 'Waterproofing': 'العزل المائي', 'Insulation': 'العزل الحراري',
  'Steel & Metals': 'الحديد والمعادن', 'Adhesives & Sealants': 'اللواصق والسيليكون', 'Gypsum & Drywall': 'الجبس والألواح', 'Plumbing & Pipes': 'السباكة والمواسير', 'Electrical Supplies': 'المستلزمات الكهربائية',
  /* products */
  'Jotun Jotashield Exterior Paint 18L': 'جوتن جوتاشيلد دهان خارجي ١٨ لتر', 'Jotun Majestic Interior 18L': 'جوتن ماجستيك داخلي ١٨ لتر', 'Jotun Easy Clean 5L': 'جوتن إيزي كلين ٥ لتر',
  'Jotun Universal Primer 18L': 'جوتن برايمر متعدد الاستخدام ١٨ لتر', 'Paint Roller Set (4 pcs)': 'طقم رولة دهان (٤ قطع)', 'Portland Cement 50kg': 'أسمنت بورتلاندي ٥٠ كجم',
  'White Cement 25kg': 'أسمنت أبيض ٢٥ كجم', 'Sika Waterproofing 20kg': 'سيكا عازل مائي ٢٠ كجم', 'Bitumen Membrane Roll 4mm': 'رول ممبرين بيتومين ٤ مم',
  'Rockwool Insulation 50mm': 'صوف صخري عازل ٥٠ مم', 'Insulation Panel 5cm': 'لوح عازل ٥ سم', 'Steel Rebar 12mm (per m)': 'حديد تسليح ١٢ مم (للمتر)', 'Steel Rebar 16mm (per m)': 'حديد تسليح ١٦ مم (للمتر)',
  'Bosch Cordless Drill 18V': 'بوش شنيور لاسلكي ١٨ فولت', 'Hand Tool Kit (25 pcs)': 'شنطة عدة يدوية (٢٥ قطعة)', 'Sika Tile Adhesive 20kg': 'سيكا لاصق سيراميك ٢٠ كجم',
  'Weber Tile Grout 5kg': 'ويبر روبة سيراميك ٥ كجم', 'Gypsum Board 12.5mm': 'لوح جبس بورد ١٢.٥ مم', 'Gypsum Plaster 25kg': 'محارة جبس ٢٥ كجم', 'PVC Pipe 4"': 'ماسورة PVC ٤ بوصة',
  'PVC Wye Fitting 4"': 'مشترك PVC ٤ بوصة', 'Copper Cable 2.5mm (100m)': 'كابل نحاس ٢.٥ مم (١٠٠ متر)', 'Building Wire Set 1.5mm': 'سلك كهرباء ١.٥ مم',
  /* units */
  'bucket': 'جردل', 'gallon': 'جالون', 'set': 'طقم', 'bag': 'شيكارة', 'pail': 'جردل', 'roll': 'رول', 'pack': 'عبوة', 'panel': 'لوح', 'meter': 'متر', 'piece': 'قطعة', 'sheet': 'لوح', '6m pipe': 'ماسورة ٦ متر',
  /* cards, cart, wishlist */
  'Add to Cart': 'أضف للسلة', 'Add': 'أضف', 'Your Cart': 'سلة المشتريات', 'Your cart is empty': 'السلة فاضية', 'Browse our categories and add what your project needs.': 'تصفّح الأقسام وضيف اللي مشروعك محتاجه.',
  'Shop Now': 'تسوق الآن', 'Subtotal': 'الإجمالي الفرعي', 'Proceed to Checkout': 'إتمام الطلب', 'Free delivery unlocked': 'التوصيل بقى مجاني', 'Decrease': 'تقليل', 'Increase': 'زيادة', 'Quantity': 'الكمية',
  'No saved items': 'مفيش منتجات محفوظة', 'Tap the heart on any product to save it here.': 'دوس على القلب في أي منتج عشان يتحفظ هنا.', 'Remove': 'إزالة',
  'Saved to wishlist': 'اتحفظ في المفضلة', 'Removed from wishlist': 'اتشال من المفضلة',
  /* product details */
  'In stock · ships in 1–2 days': 'متوفر · بيتشحن خلال ١–٢ يوم', '100% original product': 'منتج أصلي ١٠٠٪', 'Cash on delivery available': 'متاح الدفع عند الاستلام',
  'Save to wishlist': 'حفظ في المفضلة', 'Need a large quantity?': 'محتاج كمية كبيرة؟', 'Request a project quote': 'اطلب عرض سعر للمشروع', 'for special pricing.': 'وخد سعر خاص.', 'Add to Cart ·': 'أضف للسلة ·',
  /* checkout */
  'Checkout': 'إتمام الطلب', 'Demo store: no real order or payment is made': 'متجر تجريبي: مفيش طلب أو دفع حقيقي', 'Delivery': 'توصيل', '1–3 working days': '١–٣ أيام عمل',
  'Pickup': 'استلام', 'Alexandria showroom': 'معرض الإسكندرية', 'Contact details': 'بيانات التواصل', 'Full name *': 'الاسم بالكامل *', 'Mobile *': 'الموبايل *',
  'Company (optional)': 'الشركة (اختياري)', 'Email (optional)': 'البريد الإلكتروني (اختياري)', 'Delivery address': 'عنوان التوصيل', 'Governorate *': 'المحافظة *', 'Choose': 'اختر',
  'City / Area *': 'المدينة / المنطقة *', 'Street, building, site notes *': 'الشارع، العمارة، ملاحظات للموقع *', 'e.g. 14 El Horreya Rd, gate 2, site entrance on the left': 'مثلاً: ١٤ طريق الحرية، بوابة ٢، مدخل الموقع على الشمال',
  'Pick up from Al Taher showroom, Alexandria · Mon–Sat 8:00 AM – 6:00 PM': 'الاستلام من معرض الطاهر، الإسكندرية · السبت–الخميس ٨ ص – ٦ م',
  'Payment': 'الدفع', 'Cash on delivery': 'الدفع عند الاستلام', 'Pay when your materials arrive': 'ادفع لما الخامات توصلك', 'Card / bank transfer': 'بطاقة / تحويل بنكي', 'Not available in the demo': 'غير متاح في النسخة التجريبية',
  'Online payment is switched off in this demo store, so no card or bank details are collected. Choose cash on delivery to place your order.': 'الدفع الإلكتروني مقفول في المتجر التجريبي، ومفيش أي بيانات بطاقة أو بنك بتتطلب. اختار الدفع عند الاستلام عشان تكمل الطلب.',
  'Promo code': 'كود الخصم', 'Try BUILD10': 'جرّب BUILD10', 'Apply': 'تطبيق', 'This code is not valid': 'الكود ده مش صحيح', 'Enter a code': 'اكتب الكود',
  'Offer savings': 'توفير العروض', 'Total': 'الإجمالي', 'Free': 'مجاني', 'Place Order ·': 'تأكيد الطلب ·',
  'Please enter your full name.': 'من فضلك اكتب الاسم بالكامل.', 'Enter an 11-digit Egyptian mobile number starting with 01.': 'اكتب رقم موبايل مصري ١١ رقم يبدأ بـ 01.',
  'The email address looks incorrect.': 'البريد الإلكتروني شكله غلط.', 'Choose your governorate.': 'اختار المحافظة.', 'Enter your city or area.': 'اكتب المدينة أو المنطقة.', 'Enter the street and building.': 'اكتب الشارع والعمارة.',
  'Please enter a valid phone number.': 'من فضلك اكتب رقم موبايل صحيح.', 'Tell us a little about your project.': 'احكيلنا شوية عن مشروعك.',
  /* orders */
  'My Orders ': 'طلباتي', 'Order received': 'تم استلام الطلب', 'Confirmed': 'تم التأكيد', 'Preparing': 'جاري التجهيز', 'Out for delivery': 'خرج للتوصيل', 'Delivered': 'تم التوصيل',
  'Ready for pickup': 'جاهز للاستلام', 'Collected': 'تم الاستلام', "Your order has been received. We'll call you to confirm delivery.": 'طلبك وصلنا. هنكلمك نأكد معاد التوصيل.',
  'Demo tracking: the status moves forward automatically over a few minutes.': 'تتبع تجريبي: الحالة بتتحدّث لوحدها خلال كام دقيقة.', 'Deliver to': 'التوصيل إلى', 'Items': 'المنتجات',
  'Total · Cash': 'الإجمالي · كاش', 'All orders': 'كل الطلبات', 'Buy again': 'اشتري تاني', 'No orders yet': 'مفيش طلبات لسه', 'Orders you place will appear here with their status.': 'طلباتك هتظهر هنا بحالتها.',
  'Start shopping': 'ابدأ التسوق', 'Pickup · Alexandria showroom': 'استلام · معرض الإسكندرية', 'Promo': 'كود الخصم', 'Product details': 'تفاصيل المنتج',
};
const PAT = [
  [/^EGP ([\d,]+) \/ (.+)$/, m => `${m[1]} ج.م / ${tr(m[2])}`], [/^EGP ([\d,]+)$/, m => `${m[1]} ج.م`], [/^−EGP ([\d,]+)$/, m => `−${m[1]} ج.م`],
  [/^(\d+)% OFF$/, m => `خصم ${m[1]}٪`], [/^(\d+)% off applied$/, m => `تم تطبيق خصم ${m[1]}٪`],
  [/^(\d+) items?$/, m => `${m[1]} منتج`], [/^(\d+) saved$/, m => `${m[1]} محفوظ`],
  [/^\/ (.+)$/, m => `/ ${tr(m[1])}`], [/^Order (AT-\d+)$/, m => `طلب ${m[1]}`],
  [/^Add EGP ([\d,]+) more for free delivery$/, m => `ضيف ${m[1]} ج.م كمان والتوصيل يبقى مجاني`],
  [/^You're saving EGP ([\d,]+) on offers$/, m => `إنت موفّر ${m[1]} ج.م من العروض`],
  [/^Minimum order is EGP ([\d,]+)$/, m => `الحد الأدنى للطلب ${m[1]} ج.م`],
  [/^Free delivery on orders over EGP ([\d,]+)$/, m => `توصيل مجاني للطلبات فوق ${m[1]} ج.م`],
  [/^(.+) added to cart$/, m => `${tr(m[1])} اتضاف للسلة`], [/^Thank you, (.+)!$/, m => `شكرًا يا ${m[1]}!`],
  [/^Thank you, (.+)! Our sales team will contact you within one working day\.$/, m => `شكرًا يا ${m[1]}! فريق المبيعات هيتواصل معاك خلال يوم عمل.`],
  [/^Promo \((.+)\)$/, m => `كود الخصم (${m[1]})`], [/^(\d+) × (.+)$/, m => `${m[1]} × ${tr(m[2])}`],
  [/^Save (.+) to wishlist$/, m => `احفظ ${tr(m[1])} في المفضلة`], [/^Slide (\d+)$/, m => `الشريحة ${m[1]}`],
  [/^(.+), (EGP [\d,]+)$/, m => `${tr(m[1])}، ${tr(m[2])}`],
];
function tr(s) {
  if (AR[s] != null) return AR[s];
  for (const [re, fn] of PAT) { const m = s.match(re); if (m) return fn(m); }
  if (s.includes(' · ')) { const parts = s.split(' · '); const out = parts.map(tr); if (out.some((o, i) => o !== parts[i])) return out.join(' · '); }
  return s;
}
/* uppercase category labels on cards come from CSS, so match case-insensitively for them */
const UP = {}; Object.keys(AR).forEach(k => UP[k.toUpperCase()] = AR[k]);

let lang = 'ar';
try { lang = localStorage.getItem('at_lang') || 'ar'; } catch (e) {}
const ORIG = new WeakMap(), ATTR = ['placeholder', 'aria-label', 'title'];
const doNode = n => {
  if (n.nodeType === 3) {
    const raw = ORIG.has(n) ? ORIG.get(n) : n.nodeValue; const t = raw.trim(); if (!t) return;
    if (lang === 'ar') { const v = tr(t); if (v !== t) { ORIG.set(n, raw); const nv = raw.replace(t, v); if (n.nodeValue !== nv) n.nodeValue = nv; } }
    else if (ORIG.has(n)) { if (n.nodeValue !== raw) n.nodeValue = raw; ORIG.delete(n); }
  } else if (n.nodeType === 1) {
    if (n.matches('script,style,svg')) return;
    ATTR.forEach(a => {
      if (!n.hasAttribute(a)) return; const key = 'data-en-' + a;
      if (lang === 'ar') { const src = n.getAttribute(key) ?? n.getAttribute(a); const v = tr(src); if (v !== src) { n.setAttribute(key, src); n.setAttribute(a, v); } }
      else if (n.hasAttribute(key)) { n.setAttribute(a, n.getAttribute(key)); n.removeAttribute(key); }
    });
    if (n.tagName === 'OPTION' || n.tagName === 'SELECT') { /* option text handled as text nodes */ }
    n.childNodes.forEach(doNode);
  }
};
let busy = false;
const run = root => { busy = true; doNode(root); busy = false; };
const apply = () => {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'الطاهر لمواد البناء | ابنِ اليوم لغدٍ أفضل' : 'Al Taher Building Materials | Build Today a Better Tomorrow';
  const b = document.getElementById('langBtn'); if (b) { b.textContent = lang === 'ar' ? 'English' : 'العربية'; b.lang = lang === 'ar' ? 'en' : 'ar'; }
  run(document.body);
};
new MutationObserver(ms => { if (busy) return; busy = true; ms.forEach(m => m.type === 'characterData' ? doNode(m.target) : m.addedNodes.forEach(doNode)); busy = false; })
  .observe(document.body, {childList: true, subtree: true, characterData: true});
document.addEventListener('click', e => {
  if (!e.target.closest('#langBtn')) return;
  lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('at_lang', lang); } catch (err) {}
  apply();
});
window.AT_tr = s => lang === 'ar' ? tr(s) : s;
apply();
document.documentElement.classList.add('ready');
})();
