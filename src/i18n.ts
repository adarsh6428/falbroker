import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import arTranslations from './context/Language/locales/ar-SA/common.json'

const resources = {
    en: {
        translation: {},
    },
    ar: {
        translation: arTranslations as Record<string, string>,
    },
} as const

i18n.use(initReactI18next).init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false,
    },
    returnEmptyString: false,
    returnNull: false,
})

i18n.on('languageChanged', (lng) => {
    const isRTL = lng === 'ar'
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = lng
})

export default i18n
