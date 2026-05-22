import type { Language } from 'src/context/Language'

export interface PersonInfo {
    firstName?: string
    fatherName?: string
    familyName?: string
    firstNameT?: string
    fatherNameT?: string
    familyNameT?: string
}

export function getDriverFullName(personInfo?: PersonInfo, appLang?: Language) {
    if (!personInfo) return ''
    return appLang === 'en'
        ? `${personInfo.firstNameT ?? ''} ${personInfo.fatherNameT ?? ''} ${personInfo.familyNameT ?? ''}`.trim()
        : `${personInfo.firstName ?? ''} ${personInfo.fatherName ?? ''} ${personInfo.familyName ?? ''}`.trim()
}
