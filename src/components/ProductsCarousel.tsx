import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, FileText } from 'lucide-react'
import { PRODUCTS, type Lang, type ProductItem, type TranslationDict } from '../data/translations'

interface ProductsCarouselProps {
  lang: Lang
  t: TranslationDict
  onSelectProduct: (product: ProductItem) => void
}

export function ProductsCarousel({ lang, t, onSelectProduct }: ProductsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)

  const getStep = useCallback(() => {
    const firstCard = trackRef.current?.querySelector('article')
    return firstCard ? firstCard.offsetWidth + 24 : 360
  }, [])

  const scrollNext = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    if (el.scrollLeft >= maxScroll - 15) {
      el.scrollTo({ left: 0, behavior: 'smooth' })
    } else {
      el.scrollBy({ left: getStep(), behavior: 'smooth' })
    }
  }, [getStep])

  const scrollPrev = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    if (el.scrollLeft <= 15) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' })
    } else {
      el.scrollBy({ left: -getStep(), behavior: 'smooth' })
    }
  }, [getStep])

  useEffect(() => {
    if (isPaused) return
    const id = window.setInterval(scrollNext, 3400)
    return () => window.clearInterval(id)
  }, [isPaused, scrollNext])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isPaused) return
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        scrollPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        scrollNext()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isPaused, scrollNext, scrollPrev])

  return (
    <section id="section-products" className="bg-[#f4f5f7] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-[#8f110d] uppercase">
              {t.productsTag}
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b1636] sm:text-4xl">
              {t.productsTitle}
            </h2>
          </div>

          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={scrollPrev}
              className="btn-tactile flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0b1636] hover:border-[#13265f] hover:bg-slate-50"
              aria-label="Önceki Ürün"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="btn-tactile flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0b1636] hover:border-[#13265f] hover:bg-slate-50"
              aria-label="Sonraki Ürün"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          className="relative mt-10"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          >
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="group flex w-[85vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:border-[#13265f]/30 hover:shadow-lg sm:w-[340px]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0e172a]">
                  <span className="absolute top-3 right-3 z-10 rounded bg-[#0b1636]/85 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white backdrop-blur-xs">
                    {product.code}
                  </span>
                  <img
                    src={product.image}
                    alt={t[product.titleKey]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="block font-mono text-[11px] font-semibold tracking-wider text-[#8f110d]">
                      {t[product.specKey]}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#0b1636]">
                      {t[product.titleKey]}
                    </h3>
                    <p className="mt-2 font-mono text-xs text-slate-500">
                      {product.rpmRange} · {product.tolerance[lang]}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="btn-tactile inline-flex flex-1 items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#0b1636] hover:border-[#0b1636] hover:bg-[#0b1636] hover:text-white"
                    >
                      <span>{t.btnCatalog}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href={product.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${t[product.titleKey]} PDF (${product.pdfSize})`}
                      className="btn-tactile inline-flex h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[#8f110d]/25 bg-red-50/70 px-3 font-mono text-xs font-semibold text-[#8f110d] hover:bg-[#8f110d] hover:text-white"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
