import { useMutation } from "@tanstack/react-query"
import type { AxiosInstance, AxiosResponse } from "axios"
import { useAxiosInstance } from "src/lib/http/useAxiosInstance"

interface FetchAdditionalDetailsPayload {
    journeystep: string
    journeyid: string
}

interface JourneyAttributeItem {
    attributedetail?: string
    attributetype?: string
    journeyid?: string
    journeystep?: string
}

interface AdditionalDetailsResponse {
    Item1?: {
        datatableresponse?: JourneyAttributeItem[]
    }
}

interface NationalityOption {
    keywordname: string
    keywordvalue: string
    keyworddescription?: string
}

interface MasterKeywordResponse {
    Item1?: NationalityOption[]
}

interface FilterParam {
    includeDefaultRegCode: string
    StartFrom: string
    NoOfRecord: string
}

interface CRUDOperationRequest {
    databasename: string
    tablename: string
    joinedtabledetails: string[]
    conditions: string
    excludedcolumns: string | null
    filterparam: FilterParam
    query: string
    orderbylogic: string
}

interface CRUDOperationRequestBody {
    methodname: string
    req: CRUDOperationRequest
    isreplaceparam: string
    reqparams: Record<string, unknown>
    updatedfilterparamsstring: string
    param: Record<string, unknown>
}

interface MasterKeywordRequestBody {
    prioritisekeysifexist: string[]
    keywordnames: string[]
}

export const useAdditionalDetails = () => {
    const { authAxios } = useAxiosInstance()
    const fetchAddionalDetails = (authAxios: AxiosInstance, payload: FetchAdditionalDetailsPayload): Promise<AxiosResponse<AdditionalDetailsResponse>> => {
        const reqBody: CRUDOperationRequestBody = {
            methodname: "getdata",
            req: {
                databasename: "buyselltransaction",
                tablename: "journeyattribute",
                joinedtabledetails: [],
                conditions: `attributetype like '%${payload.journeystep}%' and journeyid ='${payload.journeyid}' and journeystep = '${payload.journeystep}'`,
                excludedcolumns: null,
                filterparam: {
                    includeDefaultRegCode: "false",
                    StartFrom: "0",
                    NoOfRecord: "500"
                },
                query: "",
                orderbylogic: ""
            },
            isreplaceparam: "false",
            reqparams: {},
            updatedfilterparamsstring: "",
            param: {}
        }

        return authAxios.post('/buyselltransaction/api/CommonCRUDOperation', reqBody)
    }

    const fetchAddionalDetailsMutation = useMutation<AxiosResponse<AdditionalDetailsResponse>, Error, FetchAdditionalDetailsPayload>({
        mutationFn: (payload) => fetchAddionalDetails(authAxios, payload),
    })

    const fetchMasterKeywordValues = (authAxios: AxiosInstance): Promise<AxiosResponse<MasterKeywordResponse>> => {
        const reqBody: MasterKeywordRequestBody = {
            prioritisekeysifexist: [
                "RegCode",
                "COMPANYCODE"
            ],
            keywordnames: [
                "NATIONALITY"
            ]
        }
        return authAxios.post('/common/api/GetMasterKeywordValues', reqBody)
    }

    const fetchMasterKeywordValuesMutation = useMutation<AxiosResponse<MasterKeywordResponse>, Error, void>({
        mutationFn: () => fetchMasterKeywordValues(authAxios),
    })

    return {

        fetchAddionalDetailsMutation,
        fetchMasterKeywordValuesMutation,
    }
}

export default useAdditionalDetails