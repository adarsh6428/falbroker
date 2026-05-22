export type Language = 'en' | 'ar-SA'

export interface LanguageContextType {
    language: Language
    toggleLanguage: () => void
    changeLanguage: (lang: Language) => void
    isRTL: boolean
}
