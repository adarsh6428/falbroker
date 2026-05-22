import { useState } from 'react'
import { toast } from 'react-toastify'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'
import type {
    CalcOutput,
    MergedProduct,
} from '../types/ProductSuggestion.types'
import type { QuoteData } from '../types'
import { mapMergedProductToQuoteData } from '../utils'

interface UpdateDeductibleParams {
    quote: QuoteData
    newDeductible: number
    companyNamesMap?: Map<string, Record<string, string>>
    currentAppLang?: string
}

interface UseUpdateDeductibleReturn {
    updateDeductible: (
        params: UpdateDeductibleParams
    ) => Promise<QuoteData | null>
    isLoading: boolean
}

export const useUpdateDeductible = (): UseUpdateDeductibleReturn => {
    const { authAxios } = useAxiosInstance()
    const [isLoading, setIsLoading] = useState(false)

    const updateDeductible = async ({
        quote,
        newDeductible,
        companyNamesMap,
        currentAppLang = 'en-US',
    }: UpdateDeductibleParams): Promise<QuoteData | null> => {
        if (!quote.apiResponse) {
            toast.error('No API response data available')
            return null
        }

        setIsLoading(true)

        try {
            const apiResponse = quote.apiResponse
            const inputString = apiResponse.suggestionoutput?.inputstring
            const inputParams = inputString?.inputparams

            if (!inputParams) {
                toast.error('Missing input parameters')
                return null
            }

            // Build the VACPD payload - similar to initial call but with updated DEDUCTIBLE
            const requestBody = {
                module: 'BUYSELLTRANSACTION',
                moduleformcode: 'VQDS',
                apiheaders: '',
                apirequest: JSON.stringify({
                    lob: inputParams.lob || 'MOTO',
                    companycode: inputParams.companycode || 'FALBROKER',
                    calcstep: inputParams.calcstep || 'NBQUOTE',
                    productid: apiResponse.productid,
                    inputparams: {
                        ...inputParams,
                        DEDUCTIBLE: newDeductible,
                        productid: apiResponse.productid,
                        riderid: 0,
                    },
                }),
                moduleapicode: 'VACPD',
            }

            const response = await authAxios.post(
                '/UIConfig/api/GetModuleFormFieldAPIDetails',
                requestBody
            )

            // Extract the updated calcoutput from response
            const typedResponse = response.data as {
                response: {
                    moduleformapiresplst: Array<{
                        result: {
                            response: {
                                calcoutput?: unknown
                                inputstring?: unknown
                            }
                        }
                    }>
                }
            }

            const resultData =
                typedResponse.response?.moduleformapiresplst?.[0]?.result
                    ?.response

            if (!resultData || !resultData.calcoutput) {
                toast.error('Invalid response from VACPD API')
                return null
            }

            // Merge the updated calcoutput with existing API response
            const updatedApiResponse: MergedProduct = {
                ...apiResponse,
                suggestionoutput: {
                    ...apiResponse.suggestionoutput,
                    calcoutput: resultData.calcoutput as CalcOutput,
                    suggestiondetail:
                        apiResponse.suggestionoutput?.suggestiondetail || [],
                    inputstring: {
                        ...apiResponse.suggestionoutput?.inputstring,
                        inputparams: {
                            ...inputParams,
                            DEDUCTIBLE: String(newDeductible),
                        },
                    },
                },
            }

            // Map the updated API response to QuoteData format
            const updatedQuote = mapMergedProductToQuoteData(
                updatedApiResponse,
                currentAppLang,
                companyNamesMap
            )

            return updatedQuote
        } catch (error) {
            console.error('Error updating deductible:', error)
            toast.error('Failed to update deductible. Please try again.')
            return null
        } finally {
            setIsLoading(false)
        }
    }

    return {
        updateDeductible,
        isLoading,
    }
}
