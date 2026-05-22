// export type TJourneyItem = {
//     id: string
//     [key: string]: unknown
// }

export type TJourneyData = {
    [key: string]: unknown | string
    JOURNEYID?: string
    NationalID?: string
    PROSPECTID?: string
    personBasicInfo?: PersonDetailsStore
    personIdInfo?: IdIssueDetails
    personNationalAddressInfo?: AddressResponse
    vehicleInfo?: VehicleApiResponse
    vehicleMakeModelData?: VehicleModelCodes
}

export type TJourneyStore = {
    journeyData: TJourneyData
    _hasHydrated: boolean

    // Hydration state setter
    setHasHydrated: (state: boolean) => void

    // Add data to journey
    addJourneyData: (key: string, value: unknown) => void

    // Update journey by merging partial data
    updateJourney: (partialData: Partial<TJourneyData>) => void

    // Update existing journey data
    updateJourneyData: (key: string, value: unknown) => void

    // Delete journey data by key
    deleteJourneyData: (key: string) => void

    // Set entire journey data object
    setJourneyData: (data: TJourneyData) => void

    // Clear all journey data
    resetJourneyData: () => void
}

export interface VehicleApiResponse {
    plateText1: string
    plateText2: string
    plateText3: string
    plateNumber: string
    regTypeCode: string
    vehicleIDNumber: string
    registrationLocationDescAr: string
    registrationExpiryDate: string
    makeCode: string
    make: string
    modelCode: string
    model: string
    modelYear: string
    bodyTypeCode: string
    bodyTypeDescAr: string
    majorColor: string
    vehicleClassCode: string
    vehicleClassDescAr: string
    vehcileTypeDescAr: string
    vehcileTypeCode: string
    cylinder: string
    capacity: string
    weight: string
    vehicleList: VehicleList
}

export interface VehicleList {
    personBasicInfo: PersonBasicInfo
    vehicleSequenceNo: string
    ownerID: string
    businessFirmInfo: BusinessFirmInfo | null
}

export interface PersonBasicInfo {
    familyName: string
    familyNameT: string
    fatherName: string
    fatherNameT: string
    firstName: string
    firstNameT: string
    grandFatherName: string
    grandFatherNameT: string
    sexDescAr: string
    convertDate: ConvertDate
}

export interface ConvertDate {
    dateString: string
}

export interface BusinessFirmInfo {
    // empty for now – define when API provides structure
}

export interface PersonDetailsStore {
    birthDateG: string // ISO date string (e.g. "1966-08-20T00:00:00")
    familyName: string
    familyNameT: string
    fatherName: string
    fatherNameT: string
    firstName: string
    firstNameT: string
    grandFatherName: string
    grandFatherNameT: string
    sexCode: 'Male' | 'Female'
    sexDescAr: string
    nationalityCode: string
    nationalityDescAr: string
    nationalityDesc: string
    convertDate: ConvertDate
}

export interface ConvertDate {
    dateString: string // Hijri date (e.g. "1386-05-04")
}

export interface IdIssueDetails {
    idExpirationDate: string // ISO date string (e.g. "2039-05-30T00:00:00")
    idIssuePlaceCode: string
    idIssuePlaceDescAR: string
}

export interface AddressResponse {
    Addresses: IndividualAddress[]
    PostCode: string | null
}

export interface IndividualAddress {
    Title: string | null
    Address1: string
    Address2: string
    ObjLatLng: string // "lng lat"
    BuildingNumber: string
    Street: string
    District: string
    City: string
    PostCode: string
    AdditionalNumber: string
    RegionName: string
    PolygonString: string | null
    IsPrimaryAddress: 'true' | 'false' // backend sends string
    UnitNumber: string | null
    Latitude: string
    Longitude: string
    CityID: string
    RegionID: string
    Restriction: string | null
    PKAddressID: string
    DistrictID: string | null
    Title_L2: string | null
    RegionName_L2: string
    City_L2: string
    Street_L2: string
    District_L2: string
    GovernorateID: string | null
    Governorate: string | null
    Governorate_L2: string | null
    fullAddressNameEn: string
    fullAddressNameAr: string
    ShortAddress: string
}

export interface VehicleModelCodes {
    col_aminymodelcode: string
    col_aminymakecode: string
    col_elmmodelcode: string
    col_elmmakecode: string
    col_aminymakecodearabic: string
    col_aminymodelcodearabic: string
}
