import React from 'react'
import Button from '../../../components/common/Button'
import type { TabType } from '../types'

interface TabNavigationProps {
    activeTab: TabType
    onTabChange: (tab: TabType) => void
}

const tabs: Array<{ id: TabType; label: string }> = [
    { id: 'premium', label: 'Premium Breakdown' },
    { id: 'insurer', label: 'Know The Insurer' },
    { id: 'wording', label: 'Policy Wording' },
]

export const TabNavigation: React.FC<TabNavigationProps> = ({
    activeTab,
    onTabChange,
}) => {
    return (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 bg-gray-25 border border-gray-200 p-2 rounded-md">
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id

                return (
                    <Button
                        key={tab.id}
                        variant={isActive ? 'outlined' : 'text'}
                        color={isActive ? 'secondary' : 'gray'}
                        onClick={() => onTabChange(tab.id)}
                        className="flex-1 font-semibold whitespace-nowrap text-sm sm:text-base"
                    >
                        {tab.label}
                    </Button>
                )
            })}
        </div>
    )
}
