export type TGlobalStore = {
    SystemStorage: {
        SelectedConfigData?: TSelectedConfigData
        [key: string]: unknown
    }
    setTokenDetails: (value: TTokenDetails | null) => void
    setHeaderUserId: (value: string | null) => void
    setLanguageUpdate: (lang: string) => void
    // initalConfigData: string;
    // setInitialConfigData: (value: string) => void;
    setRegCode: (value: string) => void
    setAppCode: (value: string) => void
    setSourceFilter: (value: string) => void
    setSelectedConfigData: (key: string, value: unknown) => void
    resetSelectedConfigData: () => void

    setSystemStorage: (key: string, value: unknown) => void
    resetGlobalData: () => void
}

export type TSelectedConfigData = {
    tokendetails?: TTokenDetails | null
    headerUserId?: string | null
    RegCode?: string
    Appcode?: string
    SourceFilter?: string
    [key: string]: unknown
}

export type TTokenDetails = {
    accesstoken: string
    expiresin: number
    refreshtoken: string
}
