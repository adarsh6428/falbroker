import { useTranslation as useI18nTranslation } from 'react-i18next'

type TranslationOptions = Record<string, unknown>

export const useTranslation = () => {
    const { t: originalT, i18n } = useI18nTranslation()

    const t = (key: string, options?: TranslationOptions): string => {
        const resources = i18n.getResourceBundle(
            i18n.language,
            'translation'
        ) as Record<string, string> | undefined

        if (resources && typeof resources === 'object') {
            const exactMatch = resources[key]

            if (exactMatch) {
                return originalT(key, options)
            }

            const matchedKey = Object.keys(resources).find(
                (k) => k.toLowerCase() === key.toLowerCase()
            )

            if (matchedKey) {
                return originalT(matchedKey, options)
            }
        }

        return originalT(key, options)
    }

    return { t, i18n }
}
