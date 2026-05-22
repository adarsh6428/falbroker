import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import type { TJourneyData, TJourneyStore } from '../types/JourneyStore.types'

export const JourneyStore = create(
    persist<TJourneyStore>(
        (set) => ({
            journeyData: {},
            _hasHydrated: false,

            setHasHydrated: (state: boolean) => {
                set({ _hasHydrated: state })
            },

            // Add new data to journey
            addJourneyData: (key: string, value: unknown) => {
                set((state) => ({
                    ...state,
                    journeyData: {
                        ...state.journeyData,
                        [key]: value,
                    },
                }))
            },

            // Update journey by merging partial data into journeyData
            updateJourney: (partialData: Partial<TJourneyData>) => {
                set((state) => ({
                    ...state,
                    journeyData: {
                        ...state.journeyData,
                        ...partialData,
                    },
                }))
            },

            // Update existing journey data
            updateJourneyData: (key: string, value: unknown) => {
                set((state) => {
                    if (!(key in state.journeyData)) {
                        console.warn(
                            `Key "${key}" does not exist in journey data`
                        )
                        return state
                    }
                    return {
                        ...state,
                        journeyData: {
                            ...state.journeyData,
                            [key]: value,
                        },
                    }
                })
            },

            // Delete journey data by key
            deleteJourneyData: (key: string) => {
                set((state) => {
                    const { [key]: _, ...rest } = state.journeyData
                    return {
                        ...state,
                        journeyData: rest,
                    }
                })
            },

            // Set entire journey data object
            setJourneyData: (data: TJourneyData) => {
                set((state) => ({
                    ...state,
                    journeyData: data,
                }))
            },

            // Clear all journey data
            resetJourneyData: () => {
                set({ journeyData: {} })
            },
        }),
        {
            name: 'journey-storage',
            storage: createJSONStorage(() => sessionStorage),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true)
            },
        }
    )
)
