import { useState, useCallback } from 'react'
import type { TabType } from '../types'

/**
 * Custom hook for managing ViewPolicyDetails state
 */
export const useViewPolicyDetails = () => {
    const [activeTab, setActiveTab] = useState<TabType>('premium')

    const handleTabChange = useCallback((tab: TabType) => {
        setActiveTab(tab)
    }, [])

    return {
        activeTab,
        handleTabChange,
    }
}
