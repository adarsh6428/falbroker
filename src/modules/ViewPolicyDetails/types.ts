/**
 * Type definitions for ViewPolicyDetails module
 */

export interface CoverItem {
    id: string
    label: string
    value: number | 'FREE'
    isIncluded: boolean
}

export interface PolicyDiscounts {
    noClaimDiscount: number
}

export interface PolicyDetails {
    insuranceType: string
    insuranceLogo?: string
    sumInsured: number
    repairMethod: string | undefined
    policyStartDate: string
    basicPremium: number
    discounts: PolicyDiscounts
    totalPremiumBeforeVAT: number
    vat: number
    vatPercentage: number
    totalPolicyPremium: number
    insureNowAmount: number
    covers?: CoverItem[]
}

import type { CompanyDataResp } from '../QuotesListing/types'

export interface ViewPolicyDetailsProps {
    isOpen: boolean
    onClose: () => void
    policyData: PolicyDetails
    companyData?: CompanyDataResp | null
}

export type TabType = 'premium' | 'insurer' | 'wording'
