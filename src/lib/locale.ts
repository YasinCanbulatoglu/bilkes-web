import type { Lang, TranslationDict } from '../data/translations'

const LEGACY_STORAGE_KEY = 'bilkes_preferred_lang'
const MANUAL_STORAGE_KEY = 'bilkes_manual_lang_v2'
const DICT_CACHE_PREFIX = 'bilkes_auto_dict_v1_'
const VALID_LANGS: readonly Lang[] = ['tr', 'en', 'de']

const RTL_LANGS = new Set(['ar', 'fa', 'he', 'ur'])

const COUNTRY_TO_LANG: Record<string, string> = {
  TR: 'tr',
  CY: 'tr',
  DE: 'de',
  AT: 'de',
  CH: 'de',
  LI: 'de',
  US: 'en',
  GB: 'en',
  CA: 'en',
  AU: 'en',
  NZ: 'en',
  IE: 'en',
  RU: 'ru',
  BY: 'ru',
  KZ: 'ru',
  KG: 'ru',
  CN: 'zh-CN',
  SG: 'zh-CN',
  TW: 'zh-TW',
  HK: 'zh-TW',
  FR: 'fr',
  MC: 'fr',
  LU: 'fr',
  ES: 'es',
  MX: 'es',
  AR: 'es',
  CO: 'es',
  CL: 'es',
  PE: 'es',
  IT: 'it',
  SM: 'it',
  NL: 'nl',
  BE: 'nl',
  PL: 'pl',
  PT: 'pt',
  BR: 'pt',
  SA: 'ar',
  AE: 'ar',
  QA: 'ar',
  KW: 'ar',
  OM: 'ar',
  BH: 'ar',
  EG: 'ar',
  IQ: 'ar',
  JO: 'ar',
  LB: 'ar',
  MA: 'ar',
  DZ: 'ar',
  TN: 'ar',
  JP: 'ja',
  KR: 'ko',
  UA: 'uk',
  BG: 'bg',
  RO: 'ro',
  MD: 'ro',
  GR: 'el',
  CZ: 'cs',
  SK: 'sk',
  HU: 'hu',
  SE: 'sv',
  NO: 'no',
  DK: 'da',
  FI: 'fi',
  ID: 'id',
  AZ: 'az',
  IR: 'fa',
  IL: 'he',
  IN: 'hi',
  HR: 'hr',
  RS: 'sr',
  BA: 'bs',
  GE: 'ka',
  UZ: 'uz',
}

const IP_ENDPOINTS = [
  'https://api.country.is/',
  'https://get.geojs.io/v1/ip/country.json',
] as const

export function isBuiltinLang(code: string): code is Lang {
  return (VALID_LANGS as readonly string[]).includes(code)
}

export function isRtlLanguage(code: string): boolean {
  return RTL_LANGS.has(code.toLowerCase().split('-')[0])
}

export function getSavedLanguage(): Lang | null {
  try {
    if (localStorage.getItem(LEGACY_STORAGE_KEY)) {
      localStorage.removeItem(LEGACY_STORAGE_KEY)
    }
    const saved = localStorage.getItem(MANUAL_STORAGE_KEY) as Lang | null
    return saved && VALID_LANGS.includes(saved) ? saved : null
  } catch {
    return null
  }
}

export function saveLanguage(lang: Lang): void {
  try {
    localStorage.setItem(MANUAL_STORAGE_KEY, lang)
  } catch {
    return
  }
}

export function getBrowserFallbackLanguage(): Lang {
  const navLang = (typeof navigator !== 'undefined' ? navigator.language : 'en').toLowerCase()
  if (navLang.startsWith('tr')) return 'tr'
  if (navLang.startsWith('de')) return 'de'
  return 'en'
}

export function mapCountryToLocaleCode(countryCode: string): string {
  const code = countryCode.trim().toUpperCase()
  return COUNTRY_TO_LANG[code] ?? 'en'
}

export async function detectLocaleByIp(signal: AbortSignal): Promise<string | null> {
  for (const url of IP_ENDPOINTS) {
    if (signal.aborted) return null
    try {
      const res = await fetch(url, { signal, cache: 'no-store' })
      if (!res.ok) continue
      const data = (await res.json()) as { country?: string }
      if (data.country) {
        return mapCountryToLocaleCode(data.country)
      }
    } catch {
      continue
    }
  }
  return null
}

async function translateBatch(
  texts: string[],
  targetLang: string,
  signal: AbortSignal
): Promise<string[] | null> {
  const query = texts.join('\n')
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(query)}`
  const res = await fetch(url, { signal })
  if (!res.ok) return null
  const json = (await res.json()) as [Array<[string, string]>]
  if (!Array.isArray(json?.[0])) return null
  const combined = json[0].map((part) => part[0] ?? '').join('')
  const lines = combined.split('\n')
  if (lines.length !== texts.length) return null
  return lines.map((line) => line.trim())
}

export async function translateDictionary(
  baseDict: TranslationDict,
  targetLang: string,
  signal: AbortSignal
): Promise<TranslationDict | null> {
  try {
    const { extraTranslations } = await import('../data/extraTranslations')
    const normalized = targetLang === 'zh-TW' ? 'zh-CN' : targetLang
    if (extraTranslations[normalized]) {
      return extraTranslations[normalized]
    }
  } catch {
    void 0
  }

  const cacheKey = `${DICT_CACHE_PREFIX}${targetLang}`
  try {
    const cached = localStorage.getItem(cacheKey)
    if (cached) {
      return JSON.parse(cached) as TranslationDict
    }
  } catch {
    void 0
  }

  const keys = (Object.keys(baseDict) as Array<keyof TranslationDict>).filter(
    (k) => k !== 'pageTitle'
  )
  const values = keys.map((k) => baseDict[k])

  try {
    const translated = await translateBatch(values, targetLang, signal)
    if (!translated) return null

    const nextDict = { ...baseDict, pageTitle: 'BİLKES' } as TranslationDict
    keys.forEach((key, idx) => {
      if (translated[idx]) {
        nextDict[key] = translated[idx]
      }
    })

    try {
      localStorage.setItem(cacheKey, JSON.stringify(nextDict))
    } catch {
      return nextDict
    }

    return nextDict
  } catch {
    return null
  }
}
