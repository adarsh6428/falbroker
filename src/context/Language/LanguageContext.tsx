import React, { useEffect } from 'react'
import { useTranslation as useI18nTranslation } from 'react-i18next'
import { LanguageContext } from './context'
import type { Language } from './types'

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const { i18n } = useI18nTranslation()
    const language = i18n.language as Language

    useEffect(() => {
        // Apply RTL to the document
        document.documentElement.dir = language === 'ar-SA' ? 'rtl' : 'ltr'
        document.documentElement.lang = language
    }, [language])

    const toggleLanguage = () => {
        const newLang = language
        i18n.changeLanguage(newLang)
    }

    const changeLanguage = (lang: Language) => {
        i18n.changeLanguage(lang)
    }

    const isRTL = language === 'ar-SA'

    return (
        <LanguageContext.Provider
            value={{ language, toggleLanguage, changeLanguage, isRTL }}
        >
            {children}
        </LanguageContext.Provider>
    )
}
