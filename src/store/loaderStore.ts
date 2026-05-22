import { create } from 'zustand'

interface LoaderState {
    isLoading: boolean
    requestCount: number
    showLoader: () => void
    hideLoader: () => void
}

export const useLoaderStore = create<LoaderState>()((set, get) => ({
    isLoading: false,
    requestCount: 0,
    showLoader: () =>
        set((state) => ({
            requestCount: state.requestCount + 1,
            isLoading: true,
        })),
    hideLoader: () => {
        const newCount = Math.max(0, get().requestCount - 1)
        set({
            requestCount: newCount,
            isLoading: newCount > 0,
        })
    },
}))

// Export utility functions for easy use in API calls
export const showLoader = () => useLoaderStore.getState().showLoader()
export const hideLoader = () => useLoaderStore.getState().hideLoader()
