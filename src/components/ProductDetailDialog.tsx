import { Dialog } from '@base-ui/react/dialog'
import { ArrowRight, ExternalLink, Gauge, Layers, ShieldCheck, X } from 'lucide-react'
import type { Lang, ProductItem, TranslationDict } from '../data/translations'

interface ProductDetailDialogProps {
  product: ProductItem | null
  onClose: () => void
  lang: Lang
  t: TranslationDict
  onRequestQuote: (productTitle: string) => void
}

export function ProductDetailDialog({
  product,
  onClose,
  lang,
  t,
  onRequestQuote,
}: ProductDetailDialogProps) {
  return (
    <Dialog.Root
      open={Boolean(product)}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop fixed inset-0 z-50 bg-[#0b1636]/70 backdrop-blur-[2px]" />
        <Dialog.Popup className="dialog-popup fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl">
          {product && (
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e172a]">
                <img
                  src={product.image}
                  alt={t[product.titleKey]}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1636]/85 via-[#0b1636]/15 to-transparent" />
                <Dialog.Close
                  className="btn-tactile absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-sm hover:bg-white"
                  aria-label={t.dialogCloseBtn}
                >
                  <X className="h-4 w-4" />
                </Dialog.Close>
                <div className="absolute right-5 bottom-4 left-5">
                  <span className="inline-block rounded bg-[#8f110d] px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-white">
                    {product.code}
                  </span>
                  <p className="mt-1.5 font-mono text-[11px] font-medium tracking-wider text-red-200 uppercase">
                    {t[product.specKey]}
                  </p>
                  <Dialog.Title className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {t[product.titleKey]}
                  </Dialog.Title>
                </div>
              </div>

              <div className="p-6">
                <Dialog.Description className="text-[15px] leading-relaxed text-slate-600">
                  {t[product.detailKey]}
                </Dialog.Description>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-slate-200/80 bg-slate-50/80 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-500 uppercase">
                      <Layers className="h-3.5 w-3.5 text-[#8f110d]" />
                      {t.dialogMaterialsLabel}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {product.materials[lang].map((mat) => (
                        <span
                          key={mat}
                          className="rounded bg-white px-2 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200/80 bg-slate-50/80 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-500 uppercase">
                      <Gauge className="h-3.5 w-3.5 text-[#13265f]" />
                      {t.dialogRpmLabel}
                    </div>
                    <p className="mt-2 font-mono text-sm font-semibold text-[#0b1636]">
                      {product.rpmRange}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200/80 bg-slate-50/80 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-500 uppercase">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#13265f]" />
                      {t.dialogToleranceLabel}
                    </div>
                    <p className="mt-2 font-mono text-sm font-semibold text-[#0b1636]">
                      {product.tolerance[lang]}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={product.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex items-center justify-center gap-2 rounded-lg border border-[#13265f]/25 bg-[#13265f]/5 px-4 py-2.5 text-sm font-semibold text-[#13265f] hover:bg-[#13265f]/10"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>
                      {t.dialogOpenPdfBtn} ({product.pdfSize})
                    </span>
                  </a>

                  <div className="flex flex-col-reverse gap-2.5 sm:flex-row">
                    <Dialog.Close className="btn-tactile inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                      {t.dialogCloseBtn}
                    </Dialog.Close>
                    <button
                      type="button"
                      onClick={() => {
                        const title = t[product.titleKey]
                        onClose()
                        onRequestQuote(`${product.code} — ${title}`)
                      }}
                      className="btn-tactile inline-flex items-center justify-center gap-2 rounded-lg bg-[#8f110d] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a81510]"
                    >
                      <span>{t.dialogQuoteBtn}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
