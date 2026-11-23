import { type Dict, en } from './en'
import type { Locale } from './locales'
import { ru } from './ru'

const dictionaries: Record<Locale, Dict> = { en, ru }

export function dictFor(locale: Locale): Dict {
  return dictionaries[locale]
}

export * from './locales'
export * from './pages'
export type { Dict }
