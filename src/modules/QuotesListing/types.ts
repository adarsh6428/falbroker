import type { MergedProduct, ProductCover } from './types/ProductSuggestion.types'

export type TSortValues = 'lowToHigh' | 'highToLow'

export interface PolicyDetails {
    policyHolder: string
    vehicleValue: number
    policyStartDate: string
    policyEndDate: string
}

export interface QuoteBadge {
    type: string // Dynamic type from API (lob or sublob value)
    label: string
    variant: 'primary' | 'secondary' | 'tertiary'
}

export interface Pricing {
    basicPremium: number
    noClaimDiscount: number
    vat: number
    totalPrice: number
    grossPremiumAfterDisc?: number
    vatPercent?: number
}

export interface CoverItem {
    id: string
    name: string
    price: number | 'FREE'
    included: boolean
    hasInfo: boolean
    amount: number
    isPercentage: boolean
    metadata: unknown
}

export interface QuoteData {
    id: string
    companyName: string
    companyLogo: string
    insuranceName: string
    sumInsured: number
    rating?: number // Added
    badges: QuoteBadge[]
    pricing: Pricing
    deductible: number
    deductibleConfig?: {
        hasDeductible: boolean
        options: number[]
        defaultValue: number
    }
    covers: CoverItem[]
    collapsedCovers?: number
    sublob?: string // e.g., 'COMPREHENSIVE', 'TPL'
    repairType?: string // e.g., 'Agency', 'Workshop'
    apiResponse?: MergedProduct
}

export interface CardAPIResponse {
    productid: number
    productkeyword: KeywordConfig[]
    productkeyworddatasource: Record<string, string>
    productkeyworddependency: KeyDependencyRule[]
    productkeyworddependencyvalue: []
    productkeywordvalue: KeywordValue[]
    productmaster: ProductMaster
    productname: string
    productversion: ProductVersion
}

export interface KeywordConfig {
    fieldvaluedata: unknown[]

    keywordid: string

    lob: string
    sublob: string
    productid: number
    riderid: number | null

    transactioncode: string
    calcstep: string

    keyword: string
    keywordcaption: string

    keywordtype: string
    keyworddatatype: string | null

    parentkeyword: string | null
    keysequence: number | null

    defaultvalue: string | null
    ismandatory: boolean | null

    inputoroutput: 'Input' | 'Output'

    reversecalctype: string | null
    addonstype: string | null
    controlgivento: string | null
    seporagg: string | null

    defaultuibehavior: string | null

    maxrepeatercount: number | null

    keyminvalue: string | null
    keymaxvalue: string | null

    minlength: number | null
    maxlength: number | null

    regex: string | null

    lookupccondition: string | null
    addlcondition: string | null

    addeddate: string // ISO datetime
    updateddate: string | null // ISO datetime

    addedby: string | null
    updatedby: string | null

    metadata: string | null // JSON string from backend

    isdeleted: boolean

    regcode: string
    chkfieldsource: boolean | null

    defaultadditionstep: string | null

    fromeffectivedate: string // YYYY-MM-DD
    toeffectivedate: string | null

    companycode: string
    prodtype: string

    fromversionid: number
    toversionid: number | null

    fkkeywordgroupid: number | null
    keywordsection: string | null

    coveragecode: string | null
    riskitemcode: string | null
    propertytype: string | null
    coverageriskcategory: string | null

    fromriderversionid: number
    toriderversionid: number | null

    editable: boolean | null
}

export interface KeyDependencyRule {
    keydependentid: string

    lob: string
    sublob: string
    productid: number
    riderid: number | null

    transactioncode: string
    calcstep: string

    changedkeyword: string
    changedkeywordvalue: string

    actionedkeyword: string
    actiontotake: string // e.g. 'show' | 'hide' | 'enable' | 'disable'

    operatortype: string | null
    expression: string | null

    metadata: string | null // JSON string if used later

    addeddate: string // ISO datetime
    updateddate: string | null // ISO datetime

    addedby: string | null
    updatedby: string | null

    status: string // e.g. 'ACTV'

    regcode: string
    companycode: string

    fromversionid: number
    toversionid: number | null

    fromeffectivedate: string // YYYY-MM-DD
    toeffectivedate: string | null

    fkkeywordgroupid: number | null
}

export interface KeywordValue {
    keywordvalueid: string

    lob: string
    sublob: string
    productid: number
    riderid: number | null

    transactioncode: string
    calcstep: string

    keyword: string
    keyworddisplay: string
    keywordvalue: string

    defaultselected: boolean
    keyvalsequence: number

    metadata: string | null // JSON string (price, translations, etc.)

    addeddate: string // ISO datetime
    updateddate: string | null // ISO datetime

    addedby: string | null
    updatedby: string | null

    isdeleted: boolean

    regcode: string
    companycode: string

    prodtype: 'PRODUCT' | string

    fromversionid: number
    toversionid: number | null

    fromeffectivedate: string // YYYY-MM-DD
    toeffectivedate: string | null

    fkkeywordgroupid: number | null
}

export interface ProductMaster {
    productid: number
    productname: string
    productuin: string | null
    prodtype: 'PRODUCT' | string
    description: string | null
    imageurl: string | null
    url: string | null
    shortform: string | null
    islocked: boolean | null
    regcode: string | null
    status: 'ACTV' | 'INACTV' | string
    lob: 'MOTO' | string
    sublob: 'COMPREHENSIVE' | string
    companycode: string
    metadata: ProductMetadata | string
    fromeffectivedate: string | null
    toeffectivedate: string | null
}

export interface ProductMetadata {
    deductible: boolean
    takafulproduct: 'yes' | 'no' | string
    insuranceproduct: string
    langtranslation: LanguageTranslation[]
}

export interface LanguageTranslation {
    ln: string
    value: string
}

export interface ProductVersion {
    versionid: number
    versionchangetype: string
    uin: string | null
    fromeffectivedate: string
    toeffectivedate: string | null
    versionstatus: string
    envstatus: unknown[]
    metadata: unknown | null
}

export interface CompanyDataResp {
    companyid: number
    companycode: string
    companyname: string
    metadata: string | null
    addeddate: string // ISO 8601 datetime
    addedby: string
    updateddate: string | null
    updatedby: string | null
    isdeleted: boolean
    countrycode: string
}

export interface CompanyMetadata {
    email?: string
    website?: string
    helpline?: string
    claimsettlementid?: string
    companyname?: {
        langtranslation?: LanguageTranslation[]
    }
    aboutcompany?: {
        value: string
        langtranslation?: LanguageTranslation[]
    }
    ARABIC_companyname?: string
    ARBIC_aboutcompany?: string
}

export interface ModuleFormFieldAPIResponse {
    [key: string]: unknown
}

export interface UseGetAllCoversListReturn {
    data: ModuleFormFieldAPIResponse | undefined
    loading: boolean
    refetch: () => void
}

export interface VehicleRateAPIData {
    col_purposeofuse: string
    col_bodytype: string
    col_bodytypecode: string
    col_vehicleclasscode: string
    col_purposeofusearabic: string
    col_bodytypearabic: string
}

export interface UseGetBodyTypeVehicleClassReturn {
    data: VehicleRateAPIData[] | undefined
    loading: boolean
    refetch: () => void
}

export interface UseGetCardsListingReturn {
    data: ModuleFormFieldAPIResponse | undefined
    loading: boolean
    refetch: () => void
}

export interface AddressData {
    IsPrimaryAddress?: string
    fullAddressNameEn?: string
    fullAddressNameAr?: string
}

export interface AddressInfo {
    Addresses?: AddressData[]
}

export interface VehicleInfo {
    plateText1?: string
    plateText2?: string
    plateText3?: string
    vehicleIDNumber?: string
    vehicleClassCode?: string
    bodyTypeCode?: string
    make?: string
    model?: string
    modelCode?: string
    modelYear?: string
    plateNumber?: string
    vehicleList?: {
        vehicleSequenceNo?: string
    }
}

export interface UseGetProductListingReturn {
    data: ProductCover | undefined
    loading: boolean
    refetch: () => void
}
