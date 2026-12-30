export type Lang = 'tr' | 'en' | 'de'

export interface ProductItem {
  id: string
  code: string
  image: string
  pdfUrl: string
  pdfSize: string
  titleKey: keyof TranslationDict
  specKey: keyof TranslationDict
  detailKey: keyof TranslationDict
  materials: Record<Lang, string[]>
  rpmRange: string
  tolerance: Record<Lang, string>
}

export interface SearchEntry {
  id: string
  title: string
  cat: string
  target: string
  productId?: string
}

export interface TranslationDict {
  pageTitle: string
  navHome: string
  navProducts: string
  navServices: string
  navCatalog: string
  navContact: string
  heroBadge: string
  heroTitlePre: string
  heroTitleEm: string
  heroTitlePost: string
  heroDesc: string
  heroBtnExplore: string
  specNum1: string
  statPcd: string
  statPcdDesc: string
  specNum2: string
  statSectors: string
  statSectorsDesc: string
  specNum3: string
  statSharpen: string
  statSharpenDesc: string
  specNum4: string
  statExp: string
  statExpDesc: string
  productsTag: string
  productsTitle: string
  productsDesc: string
  carouselAuto: string
  carouselPaused: string
  p1Spec: string
  p1Title: string
  p1Detail: string
  p2Spec: string
  p2Title: string
  p2Detail: string
  p3Spec: string
  p3Title: string
  p3Detail: string
  p4Spec: string
  p4Title: string
  p4Detail: string
  p5Spec: string
  p5Title: string
  p5Detail: string
  btnCatalog: string
  dialogQuoteBtn: string
  dialogOpenPdfBtn: string
  dialogCloseBtn: string
  dialogMaterialsLabel: string
  dialogRpmLabel: string
  dialogToleranceLabel: string
  workflowTag: string
  workflowTitle: string
  w1Title: string
  w1Desc: string
  w2Title: string
  w2Desc: string
  w3Title: string
  w3Desc: string
  w4Title: string
  w4Desc: string
  catalogTag: string
  catalogTitle: string
  catalogDesc: string
  catalogBtn: string
  catalogOpenBtn: string
  catalogDownloadBtn: string
  catalogSeriesHeading: string
  contactTag: string
  contactTitle: string
  quoteTitle: string
  quoteDesc: string
  lblFullName: string
  phFullName: string
  lblPhone: string
  phPhone: string
  lblCompany: string
  phCompany: string
  lblMaterial: string
  optMatWood: string
  optMatPvc: string
  optMatAlu: string
  optMatComp: string
  optMatOther: string
  lblService: string
  optSrvNew: string
  optSrvSharpen: string
  optSrvCustom: string
  lblMessage: string
  phMessage: string
  btnSubmitQuote: string
  toastQuoteSuccess: string
  toastQuoteDesc: string
  toastQuoteWaAction: string
  toastCopied: string
  toastCatalogSelected: string
  contactMobile: string
  contactLandline: string
  contactEmail: string
  searchTitle: string
  phSearch: string
  searchEmpty: string
  searchGroupProducts: string
  searchGroupServices: string
  searchGroupQuick: string
  searchHint: string
  footerDesc: string
  footerLinksTitle: string
  footerAddressTitle: string
  allRightsReserved: string
}

export const translations: Record<Lang, TranslationDict> = {
  tr: {
    pageTitle: 'BİLKES',
    navHome: 'Ana Sayfa',
    navProducts: 'Ürünlerimiz',
    navServices: 'Süreç',
    navCatalog: 'e-Katalog',
    navContact: 'İletişim',

    heroBadge: 'ANKARA SİTELER · ENDÜSTRİYEL KESİCİ TAKIM İMALATI',
    heroTitlePre: 'Mikron Hassasiyetinde ',
    heroTitleEm: 'Kesici Takım',
    heroTitlePost: ' Mühendisliği.',
    heroDesc:
      'Ahşap, PVC ve alüminyum üretim hatları için yüksek ömürlü PCD elmas, takma uçlu, hard metal ve katı karbür kesici takımlar; hassas CNC taşlama ve bileme servisi.',
    heroBtnExplore: 'Keşfet',

    specNum1: '01 / PCD ELMAS',
    statPcd: 'DİA & CNC Üretim',
    statPcdDesc: 'Yüksek devirli pürüzsüz kesim',
    specNum2: '02 / SEKTÖRLER',
    statSectors: 'Ahşap · PVC · Alüminyum',
    statSectorsDesc: 'Tüm CNC işleme merkezlerine uyumlu',
    specNum3: '03 / SERVİS',
    statSharpen: 'Hassas Bileme & Revizyon',
    statSharpenDesc: 'Optik ölçüm ve hızlı termin',
    specNum4: '04 / DENEYİM',
    statExp: '30+ Yıllık İmalat Gücü',
    statExpDesc: 'Özel profil ve proje tasarımı',

    productsTag: '01 — ÜRÜN GRUPLARI',
    productsTitle: 'Ürünlerimiz',
    productsDesc:
      'Otomatik kayan ürün vitrininde farenizi üzerine getirerek durdurabilir, yön tuşları veya oklarla inceleyebilirsiniz.',
    carouselAuto: 'Otomatik akış',
    carouselPaused: 'Duraklatıldı · Yön tuşları aktif',

    p1Spec: 'POLİKRİSTALİN ELMAS · MDF & KOMPAKT',
    p1Title: 'DİA KESİCİ TAKIMLAR',
    p1Detail:
      'Yüksek aşınma direncine sahip polikristalin elmas (PCD) uçlu freze ve ebatlama takımları. Seri MDF, sunta ve kompakt laminat hatlarında maksimum takım ömrü ve çapaksız yüzey kalitesi sunar.',
    p2Spec: 'DEĞİŞTİRİLEBİLİR JİLET UÇ · MODÜLER',
    p2Title: 'TAKMA UÇLU KESİCİ TAKIMLAR',
    p2Detail:
      'Sabit kesme çapı koruyan, hızlı uç değişimiyle duruş süresini sıfıra indiren modüler jilet uçlu kesici kafalar. Profil, pah, kanal ve düzeltme operasyonları için idealdir.',
    p3Spec: 'AĞIR HİZMET · PROFİL & EBATLAMA',
    p3Title: 'GÖBEKLİ HARD METAL KESİCİ TAKIMLAR',
    p3Detail:
      'Yüksek talaş kaldırma kapasiteli, sert lehimli tungsten karbür (HM) göbekli takımlar. Masif ahşap, kapı-pencere profilleme ve ağır hizmet frezeleme hatları için üretilir.',
    p4Spec: 'YÜKSEK BALANS · CNC İŞLEME MERKEZİ',
    p4Title: 'SAPLI HARD METAL KESİCİ TAKIMLAR',
    p4Detail:
      'G2.5 dinamik balans hassasiyetine sahip saplı HM takımlar. CNC işleme merkezlerinde yüksek devirde titreşimsiz kesim, kanal açma ve kopya frezeleme performansı sağlar.',
    p5Spec: 'MİKRO TANELİ KARBÜR · ALÜMİNYUM & PVC',
    p5Title: 'KARBÜR FREZE KESİCİ TAKIMLAR',
    p5Detail:
      'Mikro taneli katı karbür çubuklardan 5 eksenli CNC taşlama ile üretilen helisel frezeler. Alüminyum, PVC ve kompozit işlemede yüksek talaş tahliyesi ve pürüzsüz yüzey sağlar.',

    btnCatalog: 'DAHA FAZLA',
    dialogQuoteBtn: 'Bu Seri İçin Teklif İste',
    dialogOpenPdfBtn: 'PDF Kataloğu Aç',
    dialogCloseBtn: 'Kapat',
    dialogMaterialsLabel: 'Uygun Malzemeler',
    dialogRpmLabel: 'Çalışma Devri',
    dialogToleranceLabel: 'Tolerans / Balans',

    workflowTag: '02 — KALİTE SÜRECİ',
    workflowTitle: 'Biz Nasıl Çalışıyoruz?',
    w1Title: 'Özel Üretim',
    w1Desc:
      'Makinenizin ve profilinizin teknik çizimlerine tam uyumlu, projeye özel kesici takım tasarımı ve imalatı.',
    w2Title: 'Hassas Ölçüm',
    w2Desc:
      'Optik ve dokunmatik ölçüm cihazlarıyla mikron düzeyinde tolerans, salgısızlık ve dinamik balans kontrolü.',
    w3Title: 'Hızlı Teslimat',
    w3Desc:
      'Üretim hattınızın durmaması için yeni imalat ve bileme operasyonlarında minimum termin süresi.',
    w4Title: 'Teknik Destek',
    w4Desc:
      'Kesme devri, ilerleme hızı, takım ömrü ve yüzey kalitesi optimizasyonu için doğrudan mühendislik desteği.',

    catalogTag: '03 — TEKNİK DOKÜMANTASYON',
    catalogTitle: '2027 Genel Ürün Kataloğu',
    catalogDesc:
      'Tüm kesici takım serilerimizi, teknik ölçü tablolarını ve profil geometrilerini içeren e-kataloğumuzu inceleyin.',
    catalogBtn: 'Kataloğu Talep Et',
    catalogOpenBtn: 'PDF Aç',
    catalogDownloadBtn: 'PDF İndir',
    catalogSeriesHeading: 'Ürün Serisi PDF Dokümanları',

    contactTag: '04 — İLETİŞİM & TEKLİF',
    contactTitle: 'Teklif Alın & İletişime Geçin',
    quoteTitle: 'Teklif Talep Formu',
    quoteDesc:
      'Takım ölçülerinizi veya bileme talebinizi iletin, teknik ekibimiz hızlıca dönüş yapsın.',
    lblFullName: 'Ad Soyad *',
    phFullName: 'Adınız Soyadınız',
    lblPhone: 'Telefon Numarası *',
    phPhone: '+90 (5XX) XXX XX XX',
    lblCompany: 'Firma Adı',
    phCompany: 'Firmanızın Adı',
    lblMaterial: 'İşlenen Malzeme',
    optMatWood: 'Ahşap / MDF / Sunta',
    optMatPvc: 'PVC Profil',
    optMatAlu: 'Alüminyum',
    optMatComp: 'Kompakt Laminat / Kompozit',
    optMatOther: 'Diğer',
    lblService: 'Hizmet Türü',
    optSrvNew: 'Yeni Takım İmalatı',
    optSrvSharpen: 'Hassas Bileme & Bakım',
    optSrvCustom: 'Özel Çizim / Proje',
    lblMessage: 'Talep Detayı / Takım Ölçüleri',
    phMessage:
      'Takım çapı, delik çapı, diş sayısı veya özel profil bilgilerinizi yazabilirsiniz...',
    btnSubmitQuote: 'Teklif Talebini Gönder',

    toastQuoteSuccess: 'Teklif talebiniz hazırlandı',
    toastQuoteDesc: 'İsterseniz tek tıkla WhatsApp teknik hattımıza da aktarabilirsiniz.',
    toastQuoteWaAction: 'WhatsApp ile İlet',
    toastCopied: 'Panoya kopyalandı',
    toastCatalogSelected: 'e-Katalog talebi forma eklendi',

    contactMobile: 'Mobil & WhatsApp',
    contactLandline: 'Sabit Hat',
    contactEmail: 'E-Posta',

    searchTitle: 'Ürün & Hizmet Arama',
    phSearch: 'Ürün adı, takım türü veya katalog ara...',
    searchEmpty: 'Eşleşen ürün veya hizmet bulunamadı.',
    searchGroupProducts: 'Ürün Serileri',
    searchGroupServices: 'Hizmet & Katalog',
    searchGroupQuick: 'Hızlı İşlemler',
    searchHint: '↑↓ Gezin · Enter Seç · Esc Kapat',

    footerDesc:
      'Ahşap, PVC ve Alüminyum sanayisi için yüksek hassasiyetli kesici takım imalatı, CNC bileme ve teknik servis çözümleri.',
    footerLinksTitle: 'Bağlantılar',
    footerAddressTitle: 'Fabrika & Merkez',
    allRightsReserved: 'Tüm hakları saklıdır.',
  },
  en: {
    pageTitle: 'BİLKES',
    navHome: 'Home',
    navProducts: 'Products',
    navServices: 'Process',
    navCatalog: 'e-Catalog',
    navContact: 'Contact',

    heroBadge: 'ANKARA SİTELER · INDUSTRIAL CUTTING TOOL MANUFACTURING',
    heroTitlePre: 'Micron-Precision ',
    heroTitleEm: 'Cutting Tool',
    heroTitlePost: ' Engineering.',
    heroDesc:
      'Long-life PCD diamond, indexable insert, hard metal, and solid carbide tooling for Wood, PVC, and Aluminum production lines — backed by CNC grinding and sharpening.',
    heroBtnExplore: 'Discover',

    specNum1: '01 / PCD DIAMOND',
    statPcd: 'DIA & CNC Production',
    statPcdDesc: 'High-RPM clean surface finish',
    specNum2: '02 / SECTORS',
    statSectors: 'Wood · PVC · Aluminum',
    statSectorsDesc: 'Compatible with all CNC machining centers',
    specNum3: '03 / SERVICE',
    statSharpen: 'Precision Sharpening',
    statSharpenDesc: 'Optical metrology & rapid turnaround',
    specNum4: '04 / EXPERIENCE',
    statExp: '30+ Years Manufacturing',
    statExpDesc: 'Custom profile & blueprint tooling',

    productsTag: '01 — PRODUCT LINES',
    productsTitle: 'Our Products',
    productsDesc:
      'Hover over the auto-scrolling showcase to pause, then browse freely using the arrow buttons or keyboard arrow keys.',
    carouselAuto: 'Auto-scrolling',
    carouselPaused: 'Paused · Arrow keys active',

    p1Spec: 'POLYCRYSTALLINE DIAMOND · MDF & COMPACT',
    p1Title: 'DIA CUTTING TOOLS',
    p1Detail:
      'High wear-resistance polycrystalline diamond (PCD) milling and sizing cutters engineered for continuous MDF, chipboard, and compact laminate lines with burr-free finishes.',
    p2Spec: 'INDEXABLE KNIFE INSERT · MODULAR',
    p2Title: 'INSERT TYPE CUTTING TOOLS',
    p2Detail:
      'Modular indexable knife heads that preserve constant cutting diameter and eliminate downtime with quick tip replacement for profiling, chamfering, and grooving.',
    p3Spec: 'HEAVY DUTY · PROFILING & SIZING',
    p3Title: 'BORE-MOUNTED HARD METAL TOOLS',
    p3Detail:
      'Brazed tungsten carbide (HM) bore-mounted cutterheads designed for high stock removal in solid wood, window-door profiling, and heavy-duty production lines.',
    p4Spec: 'HIGH BALANCE · CNC MACHINING CENTER',
    p4Title: 'SHANK-TYPE HARD METAL TOOLS',
    p4Detail:
      'Dynamically balanced (G2.5) shank-type HM cutters built for vibration-free high-RPM routing, slotting, and copy milling on CNC machining centers.',
    p5Spec: 'MICRO-GRAIN CARBIDE · ALUMINUM & PVC',
    p5Title: 'SOLID CARBIDE MILLING CUTTERS',
    p5Detail:
      '5-axis CNC ground micro-grain solid carbide spiral endmills delivering clean chip evacuation and superior surface finish on Aluminum, PVC, and composites.',

    btnCatalog: 'MORE DETAILS',
    dialogQuoteBtn: 'Request Quote for This Series',
    dialogOpenPdfBtn: 'Open PDF Catalog',
    dialogCloseBtn: 'Close',
    dialogMaterialsLabel: 'Target Materials',
    dialogRpmLabel: 'Operating RPM',
    dialogToleranceLabel: 'Tolerance / Balance',

    workflowTag: '02 — QUALITY PROCESS',
    workflowTitle: 'How We Work',
    w1Title: 'Custom Production',
    w1Desc:
      'Bespoke cutting tool design and manufacturing strictly engineered to your machine blueprints and profile specs.',
    w2Title: 'Precision Metrology',
    w2Desc:
      'Micron-level tolerance, runout, and dynamic balance verification via optical and tactile inspection systems.',
    w3Title: 'Fast Turnaround',
    w3Desc:
      'Minimal lead times on both new tooling and sharpening cycles to keep your production lines running.',
    w4Title: 'Technical Support',
    w4Desc:
      'Direct engineering guidance on RPM, feed rates, tool longevity, and surface quality optimization.',

    catalogTag: '03 — TECHNICAL DOCUMENTATION',
    catalogTitle: '2027 General Product Catalog',
    catalogDesc:
      'Explore our complete cutting tool series, dimensional charts, and profile geometries in our digital catalog.',
    catalogBtn: 'Request Catalog',
    catalogOpenBtn: 'Open PDF',
    catalogDownloadBtn: 'Download PDF',
    catalogSeriesHeading: 'Product Series PDF Documents',

    contactTag: '04 — CONTACT & QUOTE',
    contactTitle: 'Request a Quote & Get in Touch',
    quoteTitle: 'Quotation Request Form',
    quoteDesc:
      'Share your tooling dimensions or sharpening needs and our engineering team will respond promptly.',
    lblFullName: 'Full Name *',
    phFullName: 'Your Full Name',
    lblPhone: 'Phone Number *',
    phPhone: '+90 (5XX) XXX XX XX',
    lblCompany: 'Company Name',
    phCompany: 'Your Company Name',
    lblMaterial: 'Workpiece Material',
    optMatWood: 'Wood / MDF / Chipboard',
    optMatPvc: 'PVC Profile',
    optMatAlu: 'Aluminum',
    optMatComp: 'Compact Laminate / Composite',
    optMatOther: 'Other',
    lblService: 'Service Type',
    optSrvNew: 'New Tool Manufacturing',
    optSrvSharpen: 'Precision Sharpening & Maintenance',
    optSrvCustom: 'Custom Blueprint / Project',
    lblMessage: 'Requirement Details / Dimensions',
    phMessage:
      'Specify cutter diameter, bore size, tooth count, or custom profile requirements...',
    btnSubmitQuote: 'Send Quote Request',

    toastQuoteSuccess: 'Quotation request prepared',
    toastQuoteDesc: 'You can also forward your request directly to our WhatsApp engineering line.',
    toastQuoteWaAction: 'Send via WhatsApp',
    toastCopied: 'Copied to clipboard',
    toastCatalogSelected: 'e-Catalog request pre-filled in the form',

    contactMobile: 'Mobile & WhatsApp',
    contactLandline: 'Landline',
    contactEmail: 'Email',

    searchTitle: 'Product & Service Search',
    phSearch: 'Search product name, tool type, or catalog...',
    searchEmpty: 'No matching product or service found.',
    searchGroupProducts: 'Product Series',
    searchGroupServices: 'Services & Catalog',
    searchGroupQuick: 'Quick Actions',
    searchHint: '↑↓ Navigate · Enter Select · Esc Close',

    footerDesc:
      'High-precision industrial cutting tool manufacturing, CNC sharpening, and technical solutions for Wood, PVC, and Aluminum industries.',
    footerLinksTitle: 'Quick Links',
    footerAddressTitle: 'Factory & Headquarters',
    allRightsReserved: 'All rights reserved.',
  },
  de: {
    pageTitle: 'BİLKES',
    navHome: 'Startseite',
    navProducts: 'Produkte',
    navServices: 'Prozess',
    navCatalog: 'e-Katalog',
    navContact: 'Kontakt',

    heroBadge: 'ANKARA SİTELER · INDUSTRIELLE WERKZEUGFERTIGUNG',
    heroTitlePre: '',
    heroTitleEm: 'Zerspanungswerkzeuge',
    heroTitlePost: ' in Mikrometer-Präzision.',
    heroDesc:
      'Langlebige PKD-Diamant-, Wendeplatten-, Hartmetall- und Vollhartmetallwerkzeuge für Holz-, PVC- und Aluminium-Produktionslinien — inklusive CNC-Schleif- und Schärfservice.',
    heroBtnExplore: 'Entdecken',

    specNum1: '01 / PKD DIAMANT',
    statPcd: 'DIA & CNC-Fertigung',
    statPcdDesc: 'Saubere Oberfläche bei hohen Drehzahlen',
    specNum2: '02 / BRANCHEN',
    statSectors: 'Holz · PVC · Aluminium',
    statSectorsDesc: 'Kompatibel mit allen CNC-Bearbeitungszentren',
    specNum3: '03 / SERVICE',
    statSharpen: 'Präzisionsschärfen',
    statSharpenDesc: 'Optische Messtechnik & schnelle Lieferzeit',
    specNum4: '04 / ERFAHRUNG',
    statExp: '30+ Jahre Fertigung',
    statExpDesc: 'Sonderprofile & Konstruktion nach Zeichnung',

    productsTag: '01 — PRODUKTGRUPPEN',
    productsTitle: 'Unsere Produkte',
    productsDesc:
      'Fahren Sie mit der Maus über die Vitrine, um das automatische Scrollen anzuhalten, und navigieren Sie mit den Pfeiltasten.',
    carouselAuto: 'Automatiklauf',
    carouselPaused: 'Pausiert · Pfeiltasten aktiv',

    p1Spec: 'POLYKRISTALLINER DIAMANT · MDF & KOMPAKT',
    p1Title: 'DIA-ZERSPANUNGSWERKZEUGE',
    p1Detail:
      'Hochverschleißfeste PKD-Diamantwerkzeuge für maximale Standzeiten und ausrissfreie Schnittqualität in MDF-, Spanplatten- und Kompaktlaminat-Linien.',
    p2Spec: 'WECHSELBARE WENDEPLATTEN · MODULAR',
    p2Title: 'WENDEPLATTEN-WERKZEUGE',
    p2Detail:
      'Modulare Wendeplatten-Fräsköpfe mit konstantem Flugkreis und schnellem Messerwechsel für minimale Rüstzeiten bei Profil- und Fügeoperationen.',
    p3Spec: 'SCHWERZERSPANUNG · PROFIL & FORMAT',
    p3Title: 'HARTMETALL-BOHRUNGSFRÄSER',
    p3Detail:
      'Hartgelötete Hartmetall-Bohrungswerkzeuge für hohe Zerspanungsleistung im Massivholz-, Fenster-, Türen- und Profilbau.',
    p4Spec: 'HOHE WUCHTGÜTE · CNC-BEARBEITUNGSZENTRUM',
    p4Title: 'HARTMETALL-SCHAFTFRÄSER',
    p4Detail:
      'Dynamisch gewuchtete (G2.5) HM-Schaftfräser für vibrationsfreies Fräsen, Nuten und Kopieren auf CNC-Bearbeitungszentren bei hohen Drehzahlen.',
    p5Spec: 'FEINSTKORN-HARTMETALL · ALUMINIUM & PVC',
    p5Title: 'VOLLHARTMETALL-FRÄSER',
    p5Detail:
      'Auf 5-Achs-CNC-Schleifmaschinen gefertigte Feinstkorn-VHM-Spiralfräser für optimale Spanabfuhr in Aluminium, PVC und Verbundwerkstoffen.',

    btnCatalog: 'MEHR DETAILS',
    dialogQuoteBtn: 'Angebot für diese Serie anfordern',
    dialogOpenPdfBtn: 'PDF-Katalog öffnen',
    dialogCloseBtn: 'Schließen',
    dialogMaterialsLabel: 'Werkstoffe',
    dialogRpmLabel: 'Drehzahlbereich',
    dialogToleranceLabel: 'Toleranz / Wuchtgüte',

    workflowTag: '02 — QUALITÄTSPROZESS',
    workflowTitle: 'Wie wir arbeiten',
    w1Title: 'Sonderanfertigung',
    w1Desc:
      'Maßgeschneiderte Werkzeugkonstruktion und Fertigung exakt nach Ihren Maschinen- und Profilzeichnungen.',
    w2Title: 'Präzisionsmesstechnik',
    w2Desc:
      'Toleranz-, Rundlauf- und dynamische Wuchtprüfung im Mikrometerbereich mittels optischer Messsysteme.',
    w3Title: 'Schnelle Lieferung',
    w3Desc:
      'Minimale Durchlaufzeiten bei Neufertigung und Nachschärfen für unterbrechungsfreie Produktionslinien.',
    w4Title: 'Technischer Support',
    w4Desc:
      'Direkte Ingenieurberatung zu Schnittgeschwindigkeit, Vorschub, Standzeit und Oberflächenqualität.',

    catalogTag: '03 — TECHNISCHE DOKUMENTATION',
    catalogTitle: 'Gesamtkatalog 2027',
    catalogDesc:
      'Entdecken Sie alle Werkzeugserien, Maßtabellen und Profilgeometrien in unserem digitalen Produktkatalog.',
    catalogBtn: 'Katalog anfordern',
    catalogOpenBtn: 'PDF öffnen',
    catalogDownloadBtn: 'PDF herunterladen',
    catalogSeriesHeading: 'Produktserien PDF-Dokumente',

    contactTag: '04 — KONTAKT & ANGEBOT',
    contactTitle: 'Angebot anfordern & Kontakt',
    quoteTitle: 'Angebotsformular',
    quoteDesc:
      'Teilen Sie uns Ihre Werkzeugmaße oder Schärfanforderungen mit — unser Technikteam meldet sich umgehend.',
    lblFullName: 'Vor- und Nachname *',
    phFullName: 'Ihr vollständiger Name',
    lblPhone: 'Telefonnummer *',
    phPhone: '+90 (5XX) XXX XX XX',
    lblCompany: 'Firmenname',
    phCompany: 'Name Ihres Unternehmens',
    lblMaterial: 'Werkstoff',
    optMatWood: 'Holz / MDF / Spanplatte',
    optMatPvc: 'PVC-Profil',
    optMatAlu: 'Aluminium',
    optMatComp: 'Kompaktlaminat / Verbundstoff',
    optMatOther: 'Sonstiges',
    lblService: 'Leistungsart',
    optSrvNew: 'Werkzeug-Neufertigung',
    optSrvSharpen: 'Präzisionsschärfen & Wartung',
    optSrvCustom: 'Sonderzeichnung / Projekt',
    lblMessage: 'Anforderungen / Maße',
    phMessage:
      'Geben Sie Durchmesser, Bohrung, Zähnezahl oder spezielle Profilanforderungen an...',
    btnSubmitQuote: 'Anfrage senden',

    toastQuoteSuccess: 'Angebotsanfrage vorbereitet',
    toastQuoteDesc: 'Sie können die Anfrage direkt über WhatsApp an unser Technikteam senden.',
    toastQuoteWaAction: 'Per WhatsApp senden',
    toastCopied: 'In die Zwischenablage kopiert',
    toastCatalogSelected: 'e-Katalog-Anfrage im Formular eingetragen',

    contactMobile: 'Mobil & WhatsApp',
    contactLandline: 'Festnetz',
    contactEmail: 'E-Mail',

    searchTitle: 'Produkt- & Servicesuche',
    phSearch: 'Produktname, Werkzeugtyp oder Katalog suchen...',
    searchEmpty: 'Kein passendes Produkt oder Service gefunden.',
    searchGroupProducts: 'Produktserien',
    searchGroupServices: 'Service & Katalog',
    searchGroupQuick: 'Schnellaktionen',
    searchHint: '↑↓ Navigieren · Enter Wählen · Esc Schließen',

    footerDesc:
      'Hochpräzise industrielle Werkzeugfertigung, CNC-Schärfservice und technische Lösungen für die Holz-, PVC- und Aluminiumindustrie.',
    footerLinksTitle: 'Schnellzugriff',
    footerAddressTitle: 'Werk & Hauptsitz',
    allRightsReserved: 'Alle Rechte vorbehalten.',
  },
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'dia',
    code: 'CAT-01 · PCD',
    image: '/assets/images/dia_studio.jpg',
    pdfUrl: '/assets/pdfs/dia_kesici_takimlar.pdf',
    pdfSize: '5.4 MB',
    titleKey: 'p1Title',
    specKey: 'p1Spec',
    detailKey: 'p1Detail',
    materials: {
      tr: ['MDF / Sunta', 'Kompakt Laminat', 'HPL & Kompozit'],
      en: ['MDF / Chipboard', 'Compact Laminate', 'HPL & Composite'],
      de: ['MDF / Spanplatte', 'Kompaktlaminat', 'HPL & Verbundstoff'],
    },
    rpmRange: '12.000 – 24.000 RPM',
    tolerance: {
      tr: '±0.005 mm · G2.5',
      en: '±0.005 mm · G2.5',
      de: '±0.005 mm · G2.5',
    },
  },
  {
    id: 'insert',
    code: 'CAT-02 · INSERT',
    image: '/assets/images/insert_studio.jpg',
    pdfUrl: '/assets/pdfs/takma_uclu_kesici_takimlar.pdf',
    pdfSize: '8.4 MB',
    titleKey: 'p2Title',
    specKey: 'p2Spec',
    detailKey: 'p2Detail',
    materials: {
      tr: ['Masif Ahşap', 'MDF', 'PVC Profil'],
      en: ['Solid Wood', 'MDF', 'PVC Profile'],
      de: ['Massivholz', 'MDF', 'PVC-Profil'],
    },
    rpmRange: '6.000 – 18.000 RPM',
    tolerance: {
      tr: '±0.01 mm · Modüler',
      en: '±0.01 mm · Modular',
      de: '±0.01 mm · Modular',
    },
  },
  {
    id: 'hm-bore',
    code: 'CAT-03 · HM BORE',
    image: '/assets/images/hm_bore_studio.jpg',
    pdfUrl: '/assets/pdfs/gobekli_hard_metal_kesici_takimlar.pdf',
    pdfSize: '16.4 MB',
    titleKey: 'p3Title',
    specKey: 'p3Spec',
    detailKey: 'p3Detail',
    materials: {
      tr: ['Masif Ahşap', 'Kapı & Pencere Profili', 'MDF'],
      en: ['Solid Wood', 'Door & Window Profiles', 'MDF'],
      de: ['Massivholz', 'Tür- & Fensterprofile', 'MDF'],
    },
    rpmRange: '4.500 – 12.000 RPM',
    tolerance: {
      tr: '±0.01 mm · Ağır Hizmet',
      en: '±0.01 mm · Heavy Duty',
      de: '±0.01 mm · Schwerzerspanung',
    },
  },
  {
    id: 'hm-shank',
    code: 'CAT-04 · HM SHANK',
    image: '/assets/images/hm_shank_studio.jpg',
    pdfUrl: '/assets/pdfs/sapli_hard_metal_kesici_takimlar.pdf',
    pdfSize: '5.1 MB',
    titleKey: 'p4Title',
    specKey: 'p4Spec',
    detailKey: 'p4Detail',
    materials: {
      tr: ['CNC İşleme Merkezi', 'MDF & Masif', 'Kompozit'],
      en: ['CNC Machining Centers', 'MDF & Solid Wood', 'Composites'],
      de: ['CNC-Bearbeitungszentren', 'MDF & Massivholz', 'Verbundstoffe'],
    },
    rpmRange: '12.000 – 24.000 RPM',
    tolerance: {
      tr: '±0.005 mm · G2.5',
      en: '±0.005 mm · G2.5',
      de: '±0.005 mm · G2.5',
    },
  },
  {
    id: 'carbide',
    code: 'CAT-05 · SOLID',
    image: '/assets/images/carbide_studio.jpg',
    pdfUrl: '/assets/pdfs/karbur_freze_kesici_takimlar.pdf',
    pdfSize: '1.7 MB',
    titleKey: 'p5Title',
    specKey: 'p5Spec',
    detailKey: 'p5Detail',
    materials: {
      tr: ['Alüminyum', 'PVC Profil', 'Akrilik & Kompozit'],
      en: ['Aluminum', 'PVC Profile', 'Acrylic & Composite'],
      de: ['Aluminium', 'PVC-Profil', 'Acryl & Verbundstoff'],
    },
    rpmRange: '14.000 – 24.000 RPM',
    tolerance: {
      tr: '±0.003 mm · 5-Eksen CNC',
      en: '±0.003 mm · 5-Axis CNC',
      de: '±0.003 mm · 5-Achs-CNC',
    },
  },
]
