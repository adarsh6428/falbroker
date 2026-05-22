import { useQueryClient } from '@tanstack/react-query'
import axios, {
    AxiosError,
    type AxiosResponse,
    type InternalAxiosRequestConfig,
} from 'axios'
import { toast } from 'react-toastify'
import { GlobalStore } from '../../store/GlobalStore'
import { hideLoader, showLoader } from '../../store/loaderStore'
import type { TSelectedConfigData } from '../../types/GlobalStore.types'

const moduleFormApiBaseUrl = 'https://devlin.nvest.in'

export const useAxiosInstance = () => {
    const queryClient = useQueryClient()

    const publicAxios = axios.create({
        baseURL: moduleFormApiBaseUrl,
    })

    const authAxios = axios.create({
        baseURL: moduleFormApiBaseUrl,
    })

    const internalAxios = axios.create({
        baseURL: import.meta.env.DEV ? '' : moduleFormApiBaseUrl,
    })

    const requestInterceptor = async (config: InternalAxiosRequestConfig) => {
        try {
            showLoader()
        } catch {
            /* ignore */
        }
        const globalStoreState = GlobalStore.getState()
        const APIKey = globalStoreState.SystemStorage.APIKey as string
        config.headers['APIKey'] = APIKey

        if (globalStoreState.SystemStorage?.REGCODE) {
            config.headers['Regcode'] = globalStoreState.SystemStorage?.REGCODE
        }

        return config
    }

    authAxios.interceptors.request.use(requestInterceptor)
    internalAxios.interceptors.request.use(requestInterceptor)

    const responseInterceptor = async (data: AxiosResponse) => {
        try {
            hideLoader()
        } catch {
            /* ignore */
        }
        return data
    }

    const errorInterceptor = async (error: AxiosError) => {
        try {
            hideLoader()
        } catch {
            /* ignore */
        }
        // For handling 401 responses and refreshing token
        const originalRequestConfig =
            error?.config as InternalAxiosRequestConfig & {
                _retry?: boolean
            }
        const globalStoreState = GlobalStore.getState()
        const refreshToken = (
            globalStoreState.SystemStorage
                ?.SelectedConfigData as TSelectedConfigData
        )?.tokendetails?.refreshtoken

        if (error?.status !== 401) return Promise.reject(error)
        if (
            originalRequestConfig?._retry ||
            !refreshToken ||
            error.config?.url?.includes('/refreshtoken')
        ) {
            toast.error('Token Expired')
            queryClient.setQueryData(['loading'], false)
            return Promise.reject(error)
        }

        originalRequestConfig._retry = true

        try {
            const refreshResponse = await queryClient.fetchQuery({
                queryKey: ['refreshToken', refreshToken],
                queryFn: () =>
                    axios.get(
                        `https://devlin.nvest.in/api/RefreshToken/${encodeURIComponent(refreshToken ?? '')}`
                    ),
                staleTime: 0,
            })

            const res = refreshResponse?.data?.response
            if (res) {
                globalStoreState.setTokenDetails({
                    accesstoken: res.accesstoken,
                    expiresin: res.expiresIn,
                    refreshtoken: res.refreshtoken,
                })

                // Update Authorization header for the original request
                originalRequestConfig.headers.Authorization = `Bearer ${res.accesstoken}`

                // Set loading state to false
                queryClient.setQueryData(['loading'], false)

                // Remove failed queries from cache
                queryClient.removeQueries({
                    predicate: (query) => query.state.status === 'error',
                })

                // Ensure original request data structure is preserved
                if (typeof originalRequestConfig.data === 'string') {
                    originalRequestConfig.data = JSON.parse(
                        originalRequestConfig.data
                    )
                }

                // Retry the original request with the new token
                return axios(originalRequestConfig)
            } else {
                throw new Error('Failed to refresh token')
            }
        } catch {
            toast.error('Token Expired')
            queryClient.setQueryData(['loading'], false)
        }
    }

    authAxios.interceptors.response.use(responseInterceptor, errorInterceptor)
    internalAxios.interceptors.response.use(
        responseInterceptor,
        errorInterceptor
    )

    return {
        publicAxios,
        authAxios,
        internalAxios,
    }
}
