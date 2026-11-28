import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import type { TranslationDict } from '../data/translations'

interface QuoteSectionProps {
  t: TranslationDict
  message: string
  onMessageChange: (value: string) => void
}

export function QuoteSection({ t, message, onMessageChange }: QuoteSectionProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [materialKey, setMaterialKey] = useState<'wood' | 'pvc' | 'alu' | 'comp' | 'other'>('wood')
  const [serviceKey, setServiceKey] = useState<'new' | 'sharpen' | 'custom'>('new')
  const [lastWaUrl, setLastWaUrl] = useState<string | null>(null)

  const materialLabels = {
    wood: t.optMatWood,
    pvc: t.optMatPvc,
    alu: t.optMatAlu,
    comp: t.optMatComp,
    other: t.optMatOther,
  }

  const serviceLabels = {
    new: t.optSrvNew,
    sharpen: t.optSrvSharpen,
    custom: t.optSrvCustom,
  }

  const copyContact = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      toast.success(t.toastCopied, { description: value })
    } catch {
      toast.info(value)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const waText = encodeURIComponent(
      `Merhaba Bilkes Kesici Takım Yetkilisi,\n\n` +
        `Web sitesi teklif formundan ulaşıyorum:\n` +
        `İsim: ${name}\n` +
        `Firma: ${company || '-'}\n` +
        `Telefon: ${phone}\n` +
        `Malzeme: ${materialLabels[materialKey]}\n` +
        `Hizmet: ${serviceLabels[serviceKey]}\n` +
        `Detay: ${message || '-'}`
    )
    const waUrl = `https://wa.me/905337273524?text=${waText}`
    setLastWaUrl(waUrl)

    toast.success(t.toastQuoteSuccess, {
      description: t.toastQuoteDesc,
      duration: 8000,
      action: {
        label: t.toastQuoteWaAction,
        onClick: () => window.open(waUrl, '_blank', 'noopener,noreferrer'),
      },
    })

    setName('')
    setPhone('')
    setCompany('')
    onMessageChange('')
  }

  return (
    <section id="section-contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-mono text-xs font-semibold tracking-widest text-[#8f110d] uppercase">
            {t.contactTag}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b1636] sm:text-4xl">
            {t.contactTitle}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-[#f4f5f7]/60 p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold text-[#0b1636]">{t.quoteTitle}</h3>
            <p className="mt-1.5 text-sm text-slate-600">{t.quoteDesc}</p>

            {lastWaUrl && (
              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm text-emerald-900">
                  <strong className="font-semibold">{t.toastQuoteSuccess}.</strong>{' '}
                  <span className="text-emerald-800">{t.toastQuoteDesc}</span>
                </div>
                <a
                  href={lastWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#8f110d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#a81510]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.toastQuoteWaAction}
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="clientName" className="block text-xs font-semibold text-slate-700">
                    {t.lblFullName}
                  </label>
                  <input
                    id="clientName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.phFullName}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#13265f] focus:ring-2 focus:ring-[#13265f]/15"
                  />
                </div>
                <div>
                  <label htmlFor="clientPhone" className="block text-xs font-semibold text-slate-700">
                    {t.lblPhone}
                  </label>
                  <input
                    id="clientPhone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.phPhone}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#13265f] focus:ring-2 focus:ring-[#13265f]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="clientCompany" className="block text-xs font-semibold text-slate-700">
                    {t.lblCompany}
                  </label>
                  <input
                    id="clientCompany"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.phCompany}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#13265f] focus:ring-2 focus:ring-[#13265f]/15"
                  />
                </div>

                <div>
                  <label htmlFor="clientMaterial" className="block text-xs font-semibold text-slate-700">
                    {t.lblMaterial}
                  </label>
                  <select
                    id="clientMaterial"
                    value={materialKey}
                    onChange={(e) =>
                      setMaterialKey(e.target.value as 'wood' | 'pvc' | 'alu' | 'comp' | 'other')
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#13265f] focus:ring-2 focus:ring-[#13265f]/15"
                  >
                    <option value="wood">{t.optMatWood}</option>
                    <option value="pvc">{t.optMatPvc}</option>
                    <option value="alu">{t.optMatAlu}</option>
                    <option value="comp">{t.optMatComp}</option>
                    <option value="other">{t.optMatOther}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="clientService" className="block text-xs font-semibold text-slate-700">
                  {t.lblService}
                </label>
                <select
                  id="clientService"
                  value={serviceKey}
                  onChange={(e) => setServiceKey(e.target.value as 'new' | 'sharpen' | 'custom')}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#13265f] focus:ring-2 focus:ring-[#13265f]/15"
                >
                  <option value="new">{t.optSrvNew}</option>
                  <option value="sharpen">{t.optSrvSharpen}</option>
                  <option value="custom">{t.optSrvCustom}</option>
                </select>
              </div>

              <div>
                <label htmlFor="clientMessage" className="block text-xs font-semibold text-slate-700">
                  {t.lblMessage}
                </label>
                <textarea
                  id="clientMessage"
                  rows={4}
                  value={message}
                  onChange={(e) => onMessageChange(e.target.value)}
                  placeholder={t.phMessage}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#13265f] focus:ring-2 focus:ring-[#13265f]/15"
                />
              </div>

              <button
                type="submit"
                className="btn-tactile inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8f110d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a81510]"
              >
                <span>{t.btnSubmitQuote}</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <ul className="space-y-4">
              <li className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b1636]/5 text-[#13265f]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0b1636]">{t.footerAddressTitle}</h4>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Çamlıtepe Cd. No:294, 06165 Siteler / Altındağ / Ankara
                  </p>
                </div>
              </li>

              <li className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#8f110d]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0b1636]">{t.contactMobile}</h4>
                    <a
                      href="https://wa.me/905337273524"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block font-mono text-sm text-slate-700 hover:text-[#8f110d]"
                    >
                      +90 (533) 727 35 24
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyContact('+90 533 727 35 24')}
                  className="btn-tactile rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Telefonu kopyala"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </li>

              <li className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b1636]/5 text-[#13265f]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0b1636]">{t.contactLandline}</h4>
                    <a
                      href="tel:+903123511029"
                      className="mt-0.5 block font-mono text-sm text-slate-700 hover:text-[#13265f]"
                    >
                      +90 (312) 351 10 29
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyContact('+90 312 351 10 29')}
                  className="btn-tactile rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Sabit hattı kopyala"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </li>

              <li className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#8f110d]">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0b1636]">Instagram</h4>
                    <a
                      href="https://www.instagram.com/bilkeskesici/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block font-mono text-sm text-slate-700 hover:text-[#8f110d]"
                    >
                      @bilkeskesici
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyContact('https://www.instagram.com/bilkeskesici/')}
                  className="btn-tactile rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Instagram bağlantısını kopyala"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </li>

              <li className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b1636]/5 text-[#13265f]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0b1636]">{t.contactEmail}</h4>
                    <a
                      href="mailto:info@bilkes.com.tr"
                      className="mt-0.5 block font-mono text-sm text-slate-700 hover:text-[#13265f]"
                    >
                      info@bilkes.com.tr
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyContact('info@bilkes.com.tr')}
                  className="btn-tactile rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="E-postayı kopyala"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </li>
            </ul>

            <div className="overflow-hidden rounded-xl border border-slate-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.411634591456!2d32.9157297!3d39.9545465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34e64f0b2f519%3A0x63c3efeb52a1705e!2zQ8OxbWxpdGVwZSBDZC4gTm86Mjk0LCAwNjE2NSBBbHTEsW5kYcSfL0Fua2FyYQ!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                className="h-56 w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bilkes Kesici Takım Konum Haritası"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
