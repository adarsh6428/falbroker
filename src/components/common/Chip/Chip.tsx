import React from 'react'

export type ChipVariant =
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'agency'
    | 'workshop'

export interface ChipProps {
    label: string
    variant?: ChipVariant
    icon?: React.ReactNode
    className?: string
}

const Chip: React.FC<ChipProps> = ({
    label,
    variant = 'primary',
    icon,
    className = '',
}) => {
    const variantStyles: Record<ChipVariant, string> = {
        primary: 'bg-pink-50 text-pink-600 border border-pink-200',
        secondary: 'bg-orange-50 text-orange-600 border border-orange-200',
        tertiary: 'bg-blue-50 text-blue-600 border border-blue-200',
        agency: 'bg-purple-50 text-purple-600 border border-purple-200',
        workshop: 'bg-cyan-50 text-cyan-600 border border-cyan-200',
    }

    return (
        <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${variantStyles[variant]} ${className}`}
        >
            {icon}
            {label}
        </span>
    )
}

export default Chip
