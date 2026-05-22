import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import { SYSTEM_CONFIG } from '../config/constant'
import type { TGlobalStore, TTokenDetails } from '../types/GlobalStore.types'

export const GlobalStore = create(
    persist<TGlobalStore>(
        (set) => ({
            SystemStorage: {
                ...SYSTEM_CONFIG,
            },
            setLanguageUpdate: (lang: string) =>
                set((state) => ({
                    ...state,
                    SystemStorage: {
                        ...state.SystemStorage,
                        APP_LANG: lang,
                    },
                })),
            setTokenDetails: (value: TTokenDetails | null) =>
                set((state) => ({
                    ...state,
                    SystemStorage: {
                        ...state.SystemStorage,
                        SelectedConfigData: {
                            ...state.SystemStorage.SelectedConfigData,
                            tokendetails: value,
                        },
                    },
                })),
            setHeaderUserId: (value: string | null) =>
                set((state) => ({
                    ...state,
                    SystemStorage: {
                        ...state.SystemStorage,
                        SelectedConfigData: {
                            ...state.SystemStorage.SelectedConfigData,
                            headerUserId: value,
                        },
                    },
                })),
            setSystemStorage: (key, value) => {
                set((state) => {
                    return {
                        ...state,
                        SystemStorage: {
                            ...state.SystemStorage,
                            [key]: value,
                        },
                    }
                })
            },

            // Stores the current data
            setRegCode: (value) => {
                set((state) => {
                    return {
                        ...state,
                        SystemStorage: {
                            ...state.SystemStorage,
                            SelectedConfigData: {
                                ...state.SystemStorage.SelectedConfigData,
                                RegCode: value,
                            },
                        },
                    }
                })
            },
            setAppCode: (value) => {
                set((state) => {
                    return {
                        ...state,
                        SystemStorage: {
                            ...state.SystemStorage,
                            SelectedConfigData: {
                                ...state.SystemStorage.SelectedConfigData,
                                Appcode: value,
                            },
                        },
                    }
                })
            },
            setSourceFilter: (value) => {
                set((state) => {
                    return {
                        ...state,
                        SystemStorage: {
                            ...state.SystemStorage,
                            SelectedConfigData: {
                                ...state.SystemStorage.SelectedConfigData,
                                SourceFilter: value,
                            },
                        },
                    }
                })
            },

            setSelectedConfigData: (key, value) => {
                set((state) => {
                    return {
                        ...state,
                        SystemStorage: {
                            ...state.SystemStorage,
                            SelectedConfigData: {
                                ...(state.SystemStorage?.SelectedConfigData ??
                                    {}),
                                [key]: value,
                            },
                        },
                    }
                })
            },

            initalConfigData: '',
            setInitialConfigData: (data: string) => {
                set((state) => {
                    return {
                        ...state,
                        initalConfigData: data,
                    }
                })
            },

            resetGlobalData: () => {
                set({
                    SystemStorage: {},
                })
            },
            resetSelectedConfigData: () => {
                set((state) => ({
                    ...state,
                    SystemStorage: {
                        ...state.SystemStorage,
                        SelectedConfigData: {},
                    },
                }))
            },
        }),
        {
            name: 'global-storage',
            storage: createJSONStorage(() => {
                return {
                    getItem: (key) => {
                        const data = localStorage.getItem(key)
                        if (data) {
                            return JSON.parse(data)
                        }
                        return null
                    },
                    setItem: (key, value) => {
                        localStorage.setItem(key, JSON.stringify(value))
                    },
                    removeItem: (key) => localStorage.removeItem(key),
                }
            }),
        }
    )
)
