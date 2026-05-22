import { useMutation } from '@tanstack/react-query'
import { useAxiosInstance } from '../lib/http/useAxiosInstance'

export interface VehicleMakeModel {
    col_aminymakecode: string
    col_aminymodelcode: string
    col_elmmodelcode: string
    col_elmmakecode: string
    col_aminymakecodearabic: string
    col_aminymodelcodearabic: string
    [key: string]: unknown
}
export interface NCDEligibilityPayload {
    personId: string | number
    vehicleIdentifier: string | number
    vehicleId: string | number
}

const fetchVehicleMakeModelData = async (
    authAxios: any
): Promise<VehicleMakeModel[]> => {
    const requestBody = {
        productid: '0',
        riderid: '0',
        lob: 'MOTO',
        versionid: '',
        sublob: '',
        transactioncode: 'ISSU',
        companycode: 'DEFAULT',
        calcstep: 'NBQUOTE',
        param: {
            INCLUDECOLUMNS:
                'COL_AMINYMAKECODE,COL_AMINYMODELCODE,COL_ELMMODELCODE,COL_ELMMAKECODE,COL_AMINYMAKECODEARABIC,COL_AMINYMODELCODEARABIC',
            CONDITIONS: '',
            ratename: 'vehiclemakemodelmaster',
            lob: 'MOTO',
            transactioncode: 'ISSU',
            calcstep: 'NBQUOTE',
            productid: 0,
            riderid: 0,
            includedcolumns:
                'COL_AMINYMAKECODE,COL_AMINYMODELCODE,COL_ELMMODELCODE,COL_ELMMAKECODE,COL_AMINYMAKECODEARABIC,COL_AMINYMODELCODEARABIC',
        },
    }

    const response = await authAxios.post(
        '/productconfig/api/getratejson',
        requestBody
    )

    return response.data?.response?.RateData || []
}
const fetchNCDEligibility = async (
    authAxios: any,
    data: NCDEligibilityPayload
): Promise<any> => {
    const payload = {
        personId: data.personId,
        vehicleIdentifier: data.vehicleIdentifier,
        vehicleId: data.vehicleId,
        param: {
            personId: data.personId,
            vehicleIdentifier: data.vehicleIdentifier,
            vehicleId: data.vehicleId,
        },
    }

    const requestBody = {
        module: 'BUYSELLTRANSACTION',
        moduleformcode: 'FALINS',
        apirequest: JSON.stringify(payload),
        moduleapicode: 'NCDELG',
        param: {
            personId: data.personId,
            vehicleIdentifier: data.vehicleIdentifier,
            vehicleId: data.vehicleId,
        },
    }

    const response = await authAxios.post(
        '/UIConfig/api/GetModuleFormFieldAPIDetails',
        requestBody
    )

    return response.data?.response
}
export const useInsuranceDetails = () => {
    const { authAxios } = useAxiosInstance()

    const vehicleMakeModelMutation = useMutation({
        mutationFn: () => fetchVehicleMakeModelData(authAxios),
    })
    const NCDEligibility = useMutation<any, Error, NCDEligibilityPayload>({
        mutationFn: (payload) => fetchNCDEligibility(authAxios, payload),
    })
    return {
        vehicleMakeModelMutation,
        NCDEligibility,
    }
}

export default useInsuranceDetails
