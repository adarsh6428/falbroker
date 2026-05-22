import React from 'react'
import PercentageDropdown, { type ColorVariant } from './PercentageDropdown'

export const EditIcon = () => (
    <svg
        className="w-4 h-4 text-gray-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
        />
    </svg>
)

export interface UserCardInfoProps {
    icon?: React.ReactNode
    name: string
    subtitle: string
    onEdit?: () => void
    showEditButton?: boolean
    isDriver: boolean
    color?: ColorVariant
}

export const UserCardInfo: React.FC<UserCardInfoProps> = ({
    icon,
    name,
    subtitle,
    onEdit,
    showEditButton = true,
    isDriver,
    color = 'green',
}) => {
    const [percentage, setPercentage] = React.useState(0)

    return (
        <div className="flex items-center justify-between flex-wrap">
            <div className="flex items-center gap-3 ">
                {icon && (
                    <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                        {icon}
                    </div>
                )}
                <div>
                    <div className="flex items-center gap-2">
                        <p className="text-base font-semibold text-gray-800">
                            {name}
                        </p>
                        {isDriver && (
                            <PercentageDropdown
                                value={percentage}
                                options={[
                                    { value: 0, label: '0' },
                                    { value: 25, label: '25' },
                                    { value: 50, label: '50' },
                                    { value: 75, label: '75' },
                                    { value: 100, label: '100' },
                                ]}
                                onChange={setPercentage}
                                color={color}
                            />
                        )}
                    </div>
                    <p className="text-sm text-gray-500">{subtitle}</p>
                </div>
            </div>
            {showEditButton && (
                <button
                    onClick={onEdit}
                    className="p-2 transition-colors rounded-sm bg-gray-100"
                    type="button"
                >
                    <EditIcon />
                </button>
            )}
        </div>
    )
}

export default UserCardInfo
