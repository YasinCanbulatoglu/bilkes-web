/**
 * Client-Side Instant Localization (TR / EN) for Bilkes Kesici Takım
 * Translates 100% of visible UI text, placeholders, options, and title immediately on click.
 */
const translations = {
  tr: {
    pageTitle: "Bilkes Kesici Takım | Hassas Endüstriyel Kesici Takımlar",
    navHome: "Ana Sayfa",
    navProducts: "Ürünlerimiz",
    navServices: "Süreç",
    navCatalog: "e-Katalog",
    navContact: "İletişim",

    heroBadge: "ANKARA SİTELER · ENDÜSTRİYEL KESİCİ TAKIM İMALATI",
    heroTitle: "Mikron Hassasiyetinde <em>Kesici Takım</em> Mühendisliği.",
    heroDesc: "Ahşap, PVC ve alüminyum üretim hatları için yüksek ömürlü PCD elmas, takma uçlu, hard metal ve katı karbür kesici takımlar; hassas CNC taşlama ve bileme servisi.",
    heroBtnExplore: "Keşfet",

    specNum1: "01 / PCD ELMAS",
    statPcd: "DİA & CNC Üretim",
    statPcdDesc: "Yüksek devirli pürüzsüz kesim",
    specNum2: "02 / SEKTÖRLER",
    statSectors: "Ahşap · PVC · Alüminyum",
    statSectorsDesc: "Tüm CNC işleme merkezlerine uyumlu",
    specNum3: "03 / SERVİS",
    statSharpen: "Hassas Bileme & Revizyon",
    statSharpenDesc: "Optik ölçüm ve hızlı termin",
    specNum4: "04 / DENEYİM",
    statExp: "30+ Yıllık İmalat Gücü",
    statExpDesc: "Özel profil ve proje tasarımı",

    productsTag: "01 — ÜRÜN GRUPLARI",
    productsTitle: "Ürünlerimiz",
    productsDesc: "Otomatik kayan ürün vitrininde farenizi üzerine getirerek durdurabilir, yön tuşları veya oklarla inceleyebilirsiniz.",
    carouselAuto: "Otomatik akış",
    carouselPaused: "Duraklatıldı · Yön tuşları aktif",
    p1Spec: "POLİKRİSTALİN ELMAS · MDF & KOMPAKT",
    p1Title: "DİA KESİCİ TAKIMLAR",
    p2Spec: "DEĞİŞTİRİLEBİLİR JİLET UÇ · MODÜLER",
    p2Title: "TAKMA UÇLU KESİCİ TAKIMLAR",
    p3Spec: "AĞIR HİZMET · PROFİL & EBATLAMA",
    p3Title: "GÖBEKLİ HARD METAL KESİCİ TAKIMLAR",
    p4Spec: "YÜKSEK BALANS · CNC İŞLEME MERKEZİ",
    p4Title: "SAPLI HARD METAL KESİCİ TAKIMLAR",
    p5Spec: "MİKRO TANELİ KARBÜR · ALÜMİNYUM & PVC",
    p5Title: "KARBÜR FREZE KESİCİ TAKIMLAR",
    btnCatalog: "DAHA FAZLA",

    workflowTag: "02 — KALİTE SÜRECİ",
    workflowTitle: "Biz Nasıl Çalışıyoruz?",
    w1Title: "Özel Üretim",
    w1Desc: "Makinenizin ve profilinizin teknik çizimlerine tam uyumlu, projeye özel kesici takım tasarımı ve imalatı.",
    w2Title: "Hassas Ölçüm",
    w2Desc: "Optik ve dokunmatik ölçüm cihazlarıyla mikron düzeyinde tolerans, salgısızlık ve dinamik balans kontrolü.",
    w3Title: "Hızlı Teslimat",
    w3Desc: "Üretim hattınızın durmaması için yeni imalat ve bileme operasyonlarında minimum termin süresi.",
    w4Title: "Teknik Destek",
    w4Desc: "Kesme devri, ilerleme hızı, takım ömrü ve yüzey kalitesi optimizasyonu için doğrudan mühendislik desteği.",

    catalogTag: "03 — TEKNİK DOKÜMANTASYON",
    catalogTitle: "2026 Genel Ürün Kataloğu",
    catalogDesc: "Tüm kesici takım serilerimizi, teknik ölçü tablolarını ve profil geometrilerini içeren e-kataloğumuzu inceleyin.",
    catalogBtn: "Kataloğu Talep Et",

    contactTag: "04 — İLETİŞİM & TEKLİF",
    contactTitle: "Teklif Alın & İletişime Geçin",
    quoteTitle: "Teklif Talep Formu",
    quoteDesc: "Takım ölçülerinizi veya bileme talebinizi iletin, teknik ekibimiz hızlıca dönüş yapsın.",
    lblFullName: "Ad Soyad *",
    phFullName: "Adınız Soyadınız",
    lblPhone: "Telefon Numarası *",
    phPhone: "+90 (5XX) XXX XX XX",
    lblCompany: "Firma Adı",
    phCompany: "Firmanızın Adı",
    lblMaterial: "İşlenen Malzeme",
    optMatWood: "Ahşap / MDF / Sunta",
    optMatPvc: "PVC Profil",
    optMatAlu: "Alüminyum",
    optMatComp: "Kompakt Laminat / Kompozit",
    optMatOther: "Diğer",
    lblService: "Hizmet Türü",
    optSrvNew: "Yeni Takım İmalatı",
    optSrvSharpen: "Hassas Bileme & Bakım",
    optSrvCustom: "Özel Çizim / Proje",
    lblMessage: "Talep Detayı / Takım Ölçüleri",
    phMessage: "Takım çapı, delik çapı, diş sayısı veya özel profil bilgilerinizi yazabilirsiniz...",
    btnSubmitQuote: "Teklif Talebini Gönder",

    contactMobile: "Mobil & WhatsApp",
    contactLandline: "Sabit Hat",
    contactEmail: "E-Posta",

    searchTitle: "Ürün & Hizmet Arama",
    phSearch: "Ürün adı, takım türü veya katalog ara...",
    searchEmpty: "Eşleşen ürün veya hizmet bulunamadı.",

    footerDesc: "Ahşap, PVC ve Alüminyum sanayisi için yüksek hassasiyetli kesici takım imalatı, CNC bileme ve teknik servis çözümleri.",
    footerLinksTitle: "Bağlantılar",
    footerAddressTitle: "Fabrika & Merkez",
    allRightsReserved: "Tüm hakları saklıdır."
  },
  en: {
    pageTitle: "Bilkes Cutting Tools | Precision Industrial Tooling",
    navHome: "Home",
    navProducts: "Products",
    navServices: "Process",
    navCatalog: "e-Catalog",
    navContact: "Contact",

    heroBadge: "ANKARA SİTELER · INDUSTRIAL CUTTING TOOL MANUFACTURING",
    heroTitle: "Micron-Precision <em>Cutting Tool</em> Engineering.",
    heroDesc: "Long-life PCD diamond, indexable insert, hard metal, and solid carbide tooling for Wood, PVC, and Aluminum production lines — backed by CNC grinding and sharpening.",
    heroBtnExplore: "Discover",

    specNum1: "01 / PCD DIAMOND",
    statPcd: "DIA & CNC Production",
    statPcdDesc: "High-RPM clean surface finish",
    specNum2: "02 / SECTORS",
    statSectors: "Wood · PVC · Aluminum",
    statSectorsDesc: "Compatible with all CNC machining centers",
    specNum3: "03 / SERVICE",
    statSharpen: "Precision Sharpening",
    statSharpenDesc: "Optical metrology & rapid turnaround",
    specNum4: "04 / EXPERIENCE",
    statExp: "30+ Years Manufacturing",
    statExpDesc: "Custom profile & blueprint tooling",

    productsTag: "01 — PRODUCT LINES",
    productsTitle: "Our Products",
    productsDesc: "Hover over the auto-scrolling showcase to pause, then browse freely using the arrow buttons or keyboard arrow keys.",
    carouselAuto: "Auto-scrolling",
    carouselPaused: "Paused · Arrow keys active",
    p1Spec: "POLYCRYSTALLINE DIAMOND · MDF & COMPACT",
    p1Title: "DIA CUTTING TOOLS",
    p2Spec: "INDEXABLE KNIFE INSERT · MODULAR",
    p2Title: "INSERT TYPE CUTTING TOOLS",
    p3Spec: "HEAVY DUTY · PROFILING & SIZING",
    p3Title: "BORE-MOUNTED HARD METAL TOOLS",
    p4Spec: "HIGH BALANCE · CNC MACHINING CENTER",
    p4Title: "SHANK-TYPE HARD METAL TOOLS",
    p5Spec: "MICRO-GRAIN CARBIDE · ALUMINUM & PVC",
    p5Title: "SOLID CARBIDE MILLING CUTTERS",
    btnCatalog: "MORE DETAILS",

    workflowTag: "02 — QUALITY PROCESS",
    workflowTitle: "How We Work",
    w1Title: "Custom Production",
    w1Desc: "Bespoke cutting tool design and manufacturing strictly engineered to your machine blueprints and profile specs.",
    w2Title: "Precision Metrology",
    w2Desc: "Micron-level tolerance, runout, and dynamic balance verification via optical and tactile inspection systems.",
    w3Title: "Fast Turnaround",
    w3Desc: "Minimal lead times on both new tooling and sharpening cycles to keep your production lines running.",
    w4Title: "Technical Support",
    w4Desc: "Direct engineering guidance on RPM, feed rates, tool longevity, and surface quality optimization.",

    catalogTag: "03 — TECHNICAL DOCUMENTATION",
    catalogTitle: "2026 General Product Catalog",
    catalogDesc: "Explore our complete cutting tool series, dimensional charts, and profile geometries in our digital catalog.",
    catalogBtn: "Request Catalog",

    contactTag: "04 — CONTACT & QUOTE",
    contactTitle: "Request a Quote & Get in Touch",
    quoteTitle: "Quotation Request Form",
    quoteDesc: "Share your tooling dimensions or sharpening needs and our engineering team will respond promptly.",
    lblFullName: "Full Name *",
    phFullName: "Your Full Name",
    lblPhone: "Phone Number *",
    phPhone: "+90 (5XX) XXX XX XX",
    lblCompany: "Company Name",
    phCompany: "Your Company Name",
    lblMaterial: "Workpiece Material",
    optMatWood: "Wood / MDF / Chipboard",
    optMatPvc: "PVC Profile",
    optMatAlu: "Aluminum",
    optMatComp: "Compact Laminate / Composite",
    optMatOther: "Other",
    lblService: "Service Type",
    optSrvNew: "New Tool Manufacturing",
    optSrvSharpen: "Precision Sharpening & Maintenance",
    optSrvCustom: "Custom Blueprint / Project",
    lblMessage: "Requirement Details / Dimensions",
    phMessage: "Specify cutter diameter, bore size, tooth count, or custom profile requirements...",
    btnSubmitQuote: "Send Quote Request",

    contactMobile: "Mobile & WhatsApp",
    contactLandline: "Landline",
    contactEmail: "Email",

    searchTitle: "Product & Service Search",
    phSearch: "Search product name, tool type, or catalog...",
    searchEmpty: "No matching product or service found.",

    footerDesc: "High-precision industrial cutting tool manufacturing, CNC sharpening, and technical solutions for Wood, PVC, and Aluminum industries.",
    footerLinksTitle: "Quick Links",
    footerAddressTitle: "Factory & Headquarters",
    allRightsReserved: "All rights reserved."
  }
};

window.translations = translations;
window.currentLang = 'tr';

function setLanguage(lang) {
  if (!translations[lang]) return;
  window.currentLang = lang;
  document.documentElement.lang = lang;

  const dict = translations[lang];

  if (dict.pageTitle) {
    document.title = dict.pageTitle;
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // Update carousel status pill immediately according to its current pause state
  const statusPill = document.getElementById('carouselStatusPill');
  const statusText = document.getElementById('carouselStatusText');
  if (statusPill && statusText) {
    const isPaused = statusPill.classList.contains('paused');
    statusText.textContent = isPaused ? dict.carouselPaused : dict.carouselAuto;
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  try {
    localStorage.setItem('bilkes_preferred_lang', lang);
  } catch (_) {}

  window.dispatchEvent(new CustomEvent('bilkes:langchange', { detail: { lang } }));
}

window.setLanguage = setLanguage;

// Event delegation guarantees instant clicks regardless of DOM timing
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (!btn) return;
  e.preventDefault();
  const selected = btn.getAttribute('data-lang');
  if (selected) {
    setLanguage(selected);
  }
});

function initLanguage() {
  let savedLang = 'tr';
  try {
    savedLang = localStorage.getItem('bilkes_preferred_lang') || 'tr';
  } catch (_) {}
  setLanguage(savedLang);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLanguage);
} else {
  initLanguage();
}
