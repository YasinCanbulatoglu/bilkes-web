import { Drawer } from 'vaul'
import { ArrowUpRight, Menu, Phone, Search, X } from 'lucide-react'
import type { Lang, TranslationDict } from '../data/translations'

interface MobileNavDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lang: Lang | null
  onLangChange: (lang: Lang) => void
  t: TranslationDict
  onOpenSearch: () => void
  onJumpTo: (selector: string) => void
}

export function MobileNavDrawer({
  open,
  onOpenChange,
  lang,
  onLangChange,
  t,
  onOpenSearch,
  onJumpTo,
}: MobileNavDrawerProps) {
  const navItems = [
    { href: '#section-hero', label: t.navHome },
    { href: '#section-products', label: t.navProducts },
    { href: '#section-workflow', label: t.navServices },
    { href: '#section-catalog', label: t.navCatalog },
    { href: '#section-contact', label: t.navContact },
  ]

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Trigger asChild>
        <button
          type="button"
          className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-md border border-[rgba(15,23,42,0.1)] bg-transparent text-[#0f172a] lg:hidden"
          aria-label="Menüyü Aç"
        >
          <Menu className="h-5 w-5" />
        </button>
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#0b1636]/65 backdrop-blur-[2px]" />
        <Drawer.Content className="fixed right-0 bottom-0 left-0 z-50 flex flex-col rounded-t-2xl bg-white pb-6 shadow-2xl outline-none">
          <div className="mx-auto mt-3 mb-2 h-1.5 w-12 rounded-full bg-slate-300" />

          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
            <Drawer.Title className="font-display text-base font-bold text-[#0b1636]">
              BİLKЕS Kesici Takım
            </Drawer.Title>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="btn-tactile rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              aria-label={t.dialogCloseBtn}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4 px-5 pt-4">
            <button
              type="button"
              onClick={() => {
                onOpenChange(false)
                onOpenSearch()
              }}
              className="btn-tactile flex w-full items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600"
            >
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="truncate">{t.phSearch}</span>
            </button>

            <nav className="flex flex-col divide-y divide-slate-100">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => {
                    onOpenChange(false)
                    window.setTimeout(() => onJumpTo(item.href), 150)
                  }}
                  className="flex items-center justify-between py-3.5 text-left text-base font-semibold text-[#0b1636]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </button>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <div className="flex gap-1.5">
                {(['tr', 'en', 'de'] as Lang[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLangChange(code)}
                    className={`btn-tactile rounded-lg px-3 py-1.5 font-mono text-xs font-semibold uppercase ${
                      lang === code
                        ? 'bg-[#0b1636] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <a
                href="https://wa.me/905337273524"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-[#8f110d] px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
