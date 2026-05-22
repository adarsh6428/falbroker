export type Coverage = {
    label: string
    value?: string
    tag?: string
    amount?: string
}

export type VehicleInfo = {
    brand: string
    model: string
    year: number
    chassisNumber: string
    licensePlate: {
        arabic: string
        english: string
    }
}

export type OwnerInfo = {
    email: string
    mobileNumber: string
    countryCode: string
}

export type PriceBreakdown = {
    basicPremium: number
    noClaimDiscount: number
    loyaltyDiscount: number
    vat: number
    totalPremium: number
    brokerCommission: number
}

export type PaymentMethodType = 'tabby' | 'mada' | 'sadad' | 'visa' | 'amex'

export type VehicleView = 'front' | 'right' | 'back' | 'left' | 'chassis'

export type QuotationData = {
    vehicle: VehicleInfo
    owner: OwnerInfo
    coverages: Coverage[]
    pricing: PriceBreakdown
    provider: {
        name: string
        plan: string
    }
    paymentMethod: PaymentMethodType
    vehicleImages: Record<VehicleView, string | null>
}
