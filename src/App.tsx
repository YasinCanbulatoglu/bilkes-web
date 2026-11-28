import { useCallback, useEffect, useRef, useState } from 'react'
import { Toaster, toast } from 'sonner'
import {
  ArrowDownRight,
  Compass,
  Crosshair,
  ExternalLink,
  FileDown,
  FileText,
  Headphones,
  Mail,
  MessageCircle,
  Search,
  Truck,
} from 'lucide-react'
import { translations, type Lang, type ProductItem, type TranslationDict } from './data/translations'
import {
  detectLocaleByIp,
  getBrowserFallbackLanguage,
  getSavedLanguage,
  isBuiltinLang,
  isRtlLanguage,
  saveLanguage,
  translateDictionary,
} from './lib/locale'
import { CommandMenu } from './components/CommandMenu'
import { HeroSpecBar } from './components/HeroSpecBar'
import { MobileNavDrawer } from './components/MobileNavDrawer'
import { ProductDetailDialog } from './components/ProductDetailDialog'
import { ProductsCarousel } from './components/ProductsCarousel'
import { QuoteSection } from './components/QuoteSection'

export function App() {
  const [lang, setLang] = useState<Lang>(() => getSavedLanguage() ?? getBrowserFallbackLanguage())
  const [autoLocale, setAutoLocale] = useState<{ code: string; dict: TranslationDict } | null>(null)
  const manualLangRef = useRef<boolean>(getSavedLanguage() !== null)

  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const [quoteMessage, setQuoteMessage] = useState('')
  const [videoFailed, setVideoFailed] = useState(false)

  const t = autoLocale ? autoLocale.dict : translations[lang]
  const activeLangCode = autoLocale ? autoLocale.code : lang

  const handleLangChange = useCallback((nextLang: Lang) => {
    manualLangRef.current = true
    setAutoLocale(null)
    saveLanguage(nextLang)
    setLang(nextLang)
  }, [])

  useEffect(() => {
    document.documentElement.lang = activeLangCode
    document.documentElement.dir = isRtlLanguage(activeLangCode) ? 'rtl' : 'ltr'
    document.title = t.pageTitle
  }, [activeLangCode, t.pageTitle])

  useEffect(() => {
    if (manualLangRef.current) return
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 8000)

    detectLocaleByIp(controller.signal).then(async (detectedCode) => {
      if (!detectedCode || manualLangRef.current) {
        window.clearTimeout(timeoutId)
        return
      }
      if (isBuiltinLang(detectedCode)) {
        window.clearTimeout(timeoutId)
        setAutoLocale(null)
        setLang(detectedCode)
        return
      }

      setLang('en')
      const translated = await translateDictionary(translations.en, detectedCode, controller.signal)
      window.clearTimeout(timeoutId)
      if (translated && !manualLangRef.current) {
        setAutoLocale({ code: detectedCode, dict: translated })
      }
    })

    return () => {
      window.clearTimeout(timeoutId)
      controller.abort()
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const jumpTo = useCallback((selector: string) => {
    const el = document.querySelector(selector)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleRequestQuoteFor = useCallback(
    (subject: string) => {
      setQuoteMessage((prev) => (prev.includes(subject) ? prev : `${subject}\n${prev}`.trim()))
      jumpTo('#section-contact')
      toast.info(subject, { description: t.quoteDesc })
    },
    [jumpTo, t.quoteDesc]
  )

  const workflowSteps = [
    { num: '01', icon: Compass, title: t.w1Title, desc: t.w1Desc },
    { num: '02', icon: Crosshair, title: t.w2Title, desc: t.w2Desc },
    { num: '03', icon: Truck, title: t.w3Title, desc: t.w3Desc },
    { num: '04', icon: Headphones, title: t.w4Title, desc: t.w4Desc },
  ]

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-[#0f172a]">
      <Toaster position="bottom-right" richColors closeButton />

      <header
        className={`fixed top-0 right-0 left-0 z-40 border-b border-[rgba(15,23,42,0.1)] backdrop-blur-[16px] transition-[background-color,box-shadow] duration-300 ${
          scrolled
            ? 'bg-[rgba(255,255,255,0.96)] shadow-[0_8px_30px_rgba(11,22,54,0.08)]'
            : 'bg-[rgba(244,245,247,0.88)]'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#section-hero" className="flex items-center" aria-label="Bilkes Kesici Takım">
            <img
              src="/assets/images/logo.png"
              alt="BİLKЕS Kesici Takım"
              className="h-9 w-auto object-contain"
            />
          </a>

          <nav aria-label="Ana Menü" className="hidden lg:block">
            <ul className="flex items-center gap-8 font-display text-[13.5px] font-semibold tracking-[0.06em] text-[#475569] uppercase">
              <li>
                <a href="#section-hero" className="py-1.5 transition-colors hover:text-[#0b1636]">
                  {t.navHome}
                </a>
              </li>
              <li>
                <a href="#section-products" className="py-1.5 transition-colors hover:text-[#0b1636]">
                  {t.navProducts}
                </a>
              </li>
              <li>
                <a href="#section-workflow" className="py-1.5 transition-colors hover:text-[#0b1636]">
                  {t.navServices}
                </a>
              </li>
              <li>
                <a href="#section-catalog" className="py-1.5 transition-colors hover:text-[#0b1636]">
                  {t.navCatalog}
                </a>
              </li>
              <li>
                <a href="#section-contact" className="py-1.5 transition-colors hover:text-[#0b1636]">
                  {t.navContact}
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="btn-tactile hidden h-[38px] items-center gap-2 rounded-md border border-[rgba(15,23,42,0.1)] bg-[rgba(15,23,42,0.04)] px-3 text-[13px] font-medium text-[#475569] hover:border-[rgba(15,23,42,0.22)] hover:bg-[rgba(15,23,42,0.08)] hover:text-[#0f172a] sm:inline-flex"
              aria-label={t.searchTitle}
            >
              <Search className="h-4 w-4" />
              <span className="hidden rounded-[3px] border border-[rgba(15,23,42,0.14)] bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#64748b] lg:inline-block">
                Ctrl K
              </span>
            </button>

            <div
              className="hidden h-[38px] items-center rounded-md border border-[rgba(15,23,42,0.1)] bg-[rgba(15,23,42,0.05)] p-[3px] sm:flex"
              role="group"
              aria-label="Dil Seçimi"
            >
              {(
                [
                  { code: 'tr', flag: 'fi-tr', label: 'TR' },
                  { code: 'en', flag: 'fi-gb', label: 'EN' },
                  { code: 'de', flag: 'fi-de', label: 'DE' },
                ] as const
              ).map((item) => {
                const isActive = !autoLocale && lang === item.code
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleLangChange(item.code)}
                    aria-pressed={isActive}
                    className={`btn-tactile inline-flex h-full items-center gap-1.5 rounded-[4px] px-2.5 font-mono text-[12px] font-semibold ${
                      isActive
                        ? 'bg-[#13265f] text-white'
                        : 'text-[#475569] hover:text-[#0b1636]'
                    }`}
                  >
                    <span
                      className={`fi ${item.flag} rounded-[2px] ${
                        isActive
                          ? 'shadow-[0_0_0_1px_rgba(255,255,255,0.25)]'
                          : 'shadow-[0_0_0_1px_rgba(15,23,42,0.12)]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>

            <MobileNavDrawer
              open={mobileOpen}
              onOpenChange={setMobileOpen}
              lang={autoLocale ? null : lang}
              onLangChange={handleLangChange}
              t={t}
              onOpenSearch={() => setSearchOpen(true)}
              onJumpTo={jumpTo}
            />
          </div>
        </div>
      </header>

      <section
        id="section-hero"
        className="relative overflow-hidden bg-[#0b1636] md:flex md:min-h-[100svh] md:flex-col md:justify-between"
      >
        <div className="relative flex min-h-[100svh] items-center pt-[76px] md:static md:min-h-0 md:flex-1">
          <div className="absolute inset-0 z-0">
            {!videoFailed ? (
              <video
                autoPlay
                loop
                muted
                playsInline
                poster="/assets/images/hero-poster.svg"
                onError={() => setVideoFailed(true)}
                className="h-full w-full object-cover"
              >
                <source src="/assets/videos/bilkes-hero.mp4" type="video/mp4" />
              </video>
            ) : (
              <img
                src="/assets/images/hero-poster.svg"
                alt=""
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b1636]/95 via-[#0b1636]/75 to-[#0b1636]/35" />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-200">
                  {t.heroBadge}
                </span>
              </div>

              <h1 className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {t.heroTitlePre}
                <em className="not-italic text-red-400">{t.heroTitleEm}</em>
                {t.heroTitlePost}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {t.heroDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#section-products"
                  className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[#8f110d] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8f110d]/25 hover:bg-[#a81510]"
                >
                  <span>{t.heroBtnExplore}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#section-catalog"
                  className="btn-tactile inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/15"
                >
                  <FileText className="h-4 w-4" />
                  <span>{t.navCatalog}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <HeroSpecBar t={t} />
      </section>

      <ProductsCarousel lang={lang} t={t} onSelectProduct={setSelectedProduct} />

      <section id="section-workflow" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold tracking-widest text-[#8f110d] uppercase">
            {t.workflowTag}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b1636] sm:text-4xl">
            {t.workflowTitle}
          </h2>

          <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {workflowSteps.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.num} className="bg-white p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#8f110d]">{step.num}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0b1636]/5 text-[#13265f]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0b1636]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="section-catalog" className="bg-[#0b1636] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-[#13265f]/50 p-6 sm:p-10 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <img
                src="/assets/images/bilkes-e-catalog-cover.png"
                alt={t.catalogTitle}
                className="h-36 w-28 shrink-0 rounded-lg border border-white/15 bg-white object-cover shadow-lg"
              />
              <div className="max-w-xl">
                <span className="font-mono text-xs font-semibold tracking-widest text-red-400 uppercase">
                  {t.catalogTag}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {t.catalogTitle}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {t.catalogDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/assets/pdfs/bilkes-e-catalog.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[#8f110d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#a81510]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{t.catalogOpenBtn} (42 MB)</span>
              </a>
              <a
                href="/assets/pdfs/bilkes-e-catalog.pdf"
                download="bilkes-e-catalog.pdf"
                className="btn-tactile inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
              >
                <FileDown className="h-4 w-4" />
                <span>{t.catalogDownloadBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <QuoteSection t={t} message={quoteMessage} onMessageChange={setQuoteMessage} />

      <footer className="border-t border-white/10 bg-[#0b1636] py-14 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <img
                src="/assets/images/logo.png"
                alt="Bilkes Kesici Takım"
                className="h-10 w-auto brightness-0 invert"
              />
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{t.footerDesc}</p>
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href="https://www.instagram.com/bilkeskesici/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15 hover:text-white"
                  aria-label="Instagram"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/905337273524"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15 hover:text-white"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href="mailto:info@bilkes.com.tr"
                  className="btn-tactile flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15 hover:text-white"
                  aria-label="E-Posta"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold tracking-wider text-white uppercase">
                {t.footerLinksTitle}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#section-hero" className="hover:text-white">
                    {t.navHome}
                  </a>
                </li>
                <li>
                  <a href="#section-products" className="hover:text-white">
                    {t.navProducts}
                  </a>
                </li>
                <li>
                  <a href="#section-workflow" className="hover:text-white">
                    {t.navServices}
                  </a>
                </li>
                <li>
                  <a href="#section-catalog" className="hover:text-white">
                    {t.navCatalog}
                  </a>
                </li>
                <li>
                  <a href="#section-contact" className="hover:text-white">
                    {t.navContact}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold tracking-wider text-white uppercase">
                {t.footerAddressTitle}
              </h4>
              <p className="mt-4 text-sm text-slate-400">
                Çamlıtepe Cd. No:294, 06165 Siteler / Altındağ / Ankara
              </p>
              <p className="mt-3 font-mono text-sm text-slate-200">
                +90 (533) 727 35 24
                <br />
                +90 (312) 351 10 29
                <br />
                info@bilkes.com.tr
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <div>
              © 2026 <strong className="text-slate-200">Bilkes Kesici Takım İmalat San. Tic. Ltd. Şti.</strong>{' '}
              {t.allRightsReserved}
            </div>
            <div className="font-mono">Ankara Siteler · Industrial Precision Tooling</div>
          </div>
        </div>
      </footer>

      <CommandMenu
        open={searchOpen}
        onOpenChange={setSearchOpen}
        lang={lang}
        t={t}
        onSelectProduct={setSelectedProduct}
        onJumpTo={jumpTo}
      />

      <ProductDetailDialog
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        lang={lang}
        t={t}
        onRequestQuote={handleRequestQuoteFor}
      />
    </div>
  )
}

export default App
