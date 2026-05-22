export const ApiUrls = {
    GET_MF_API_DETAILS: '/GetModuleFormFieldAPIDetails',
    GET_MF_MAPPING_FORM: '/GetModuleFormMappingForm',
    GET_MF_DETAILS: '/GetModuleFormDetails',
    GEN_AADHAAR_OTP: '/BuySellTransaction/api/GenerateAadhaarOTP',
    AUTH_USERID: '/BuySellTransaction/api/AuthenticateUsingId',
    REFRESH_TOKEN: '/BuySellTransaction/api/RefreshToken',
}

const defaultPaths = {
    UICONFIG: '/UIConfig/api/',
    BUYSELLTRANSACTION: '/BUYSELLCONFIG/api/',
    COMMONTRANSACTION: '/CommonTransaction/api/',
}

const relativeAssetPathRegex = /^\/|\/$/g

const useGetDynamicUrl = (endpoint = '', apiPath = 'UICONFIG') => {
    // Base Path
    const rawPath = defaultPaths[apiPath as keyof typeof defaultPaths]

    const cleanPath = rawPath?.replace(relativeAssetPathRegex, '')

    const separator = endpoint.startsWith('/') ? '' : '/'

    return `/${cleanPath}${separator}${endpoint}`
}

export default useGetDynamicUrl
