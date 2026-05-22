export type ProductType = 'Comp' | 'TPL+' | 'TPL'

export type FeatureStatus = 'available' | 'unavailable' | 'partial'

export interface InsuranceQuote {
    id: string
    productName: string
    companyName: string
    companyLogo: string
    productType: ProductType
    basicPremium: number
    noClaimDiscount: number
    otherDiscounts: number
    totalPolicyPremium: number
    coverageDetails: {
        vehicleOwnDamage: FeatureStatus
        thirdPartyLiability: string
        agencyRepair: FeatureStatus
        deductible: string
        sumInsured: string
    }
    insurerStrength: {
        claimSettlementRatio: string
        solvencyRatio: string
        financialStrengthRating: string
        authorizedRepairWorkshops: number
        customerSatisfactionIndex: string
    }
    covers: {
        naturalDisasters: FeatureStatus
        theftAndFire: FeatureStatus
        towingServices: FeatureStatus
        carReplacement: FeatureStatus
        roadsideAssistance: FeatureStatus
        geographicalExtension: string
        unnamedDriver: FeatureStatus
    }
}

export interface FilterToggles {
    generalInformation: boolean
    coverageDetails: boolean
    insurerStrength: boolean
    covers: boolean
}
