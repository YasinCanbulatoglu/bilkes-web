import { useEffect } from 'react'
import { Command } from 'cmdk'
import { ArrowRight, FileText, Phone, Search, Wrench, X } from 'lucide-react'
import { PRODUCTS, type Lang, type ProductItem, type TranslationDict } from '../data/translations'

interface CommandMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lang: Lang
  t: TranslationDict
  onSelectProduct: (product: ProductItem) => void
  onJumpTo: (selector: string) => void
}

export function CommandMenu({
  open,
  onOpenChange,
  lang,
  t,
  onSelectProduct,
  onJumpTo,
}: CommandMenuProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenChange(!open)
      }
      if (e.key === 'Escape' && open) {
        onOpenChange(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0b1636]/65 px-4 pt-[12vh] backdrop-blur-[2px]"
      onClick={() => onOpenChange(false)}
      role="dialog"
      aria-modal="true"
      aria-label={t.searchTitle}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label={t.searchTitle} className="flex flex-col">
          <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <Command.Input
              autoFocus
              placeholder={t.phSearch}
              className="w-full bg-transparent text-[15px] text-slate-900 outline-none placeholder:text-slate-400"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="btn-tactile rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label={t.dialogCloseBtn}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <Command.List className="max-h-[380px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-slate-500">
              {t.searchEmpty}
            </Command.Empty>

            <Command.Group
              heading={t.searchGroupProducts}
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-slate-400"
            >
              {PRODUCTS.map((product) => (
                <Command.Item
                  key={product.id}
                  value={`${t[product.titleKey]} ${product.code} ${t[product.specKey]} ${product.materials[lang].join(' ')}`}
                  onSelect={() => {
                    onOpenChange(false)
                    onSelectProduct(product)
                  }}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-800 aria-selected:bg-[#0b1636]/5 aria-selected:text-[#0b1636]"
                >
                  <div>
                    <div className="font-semibold text-[#0b1636]">{t[product.titleKey]}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#8f110d]">
                      {product.code} · {product.rpmRange}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading={t.searchGroupServices}
              className="mt-2 border-t border-slate-100 pt-2 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-slate-400"
            >
              <Command.Item
                value={`${t.catalogTitle} e-katalog pdf`}
                onSelect={() => {
                  onOpenChange(false)
                  onJumpTo('#section-catalog')
                }}
                className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-800 aria-selected:bg-[#0b1636]/5"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-[#8f110d]" />
                  <span className="font-medium">{t.catalogTitle}</span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">PDF</span>
              </Command.Item>

              <Command.Item
                value={`${t.w1Title} ${t.w2Title} ${t.statSharpen}`}
                onSelect={() => {
                  onOpenChange(false)
                  onJumpTo('#section-workflow')
                }}
                className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-800 aria-selected:bg-[#0b1636]/5"
              >
                <div className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-[#13265f]" />
                  <span className="font-medium">{t.statSharpen}</span>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Command.Item>

              <Command.Item
                value={`${t.contactTitle} ${t.quoteTitle} whatsapp`}
                onSelect={() => {
                  onOpenChange(false)
                  onJumpTo('#section-contact')
                }}
                className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-800 aria-selected:bg-[#0b1636]/5"
              >
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#13265f]" />
                  <span className="font-medium">{t.quoteTitle}</span>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 font-mono text-[11px] text-slate-500">
            <span>{t.searchHint}</span>
            <span className="text-[#13265f]">BİLKES</span>
          </div>
        </Command>
      </div>
    </div>
  )
}
