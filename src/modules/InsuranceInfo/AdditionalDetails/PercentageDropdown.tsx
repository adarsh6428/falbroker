import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'

interface PercentageOption {
    value: number
    label?: string
}

export type ColorVariant = 'green' | 'secondary'
interface PercentageDropdownProps {
    value: number
    options: PercentageOption[]
    onChange: (value: number) => void
    color?: ColorVariant
    className?: string
}

const colorClasses: Record<
    ColorVariant,
    { bg: string; text: string; border: string; hover: string }
> = {
    green: {
        bg: 'bg-green-100',
        text: 'text-green-700',
        border: 'border-green-200',
        hover: 'hover:bg-green-200',
    },

    secondary: {
        bg: 'bg-secondary-100',
        text: 'text-secondary-700',
        border: 'border-secondary-200',
        hover: 'hover:bg-secondary-200',
    },
}

const PercentageDropdown: React.FC<PercentageDropdownProps> = ({
    value,
    options,
    onChange,
    color = 'green',
    className = '',
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    const colors = colorClasses[color]

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () =>
            document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleSelect = (selectedValue: number) => {
        onChange(selectedValue)
        setIsOpen(false)
    }

    return (
        <div ref={dropdownRef} className={clsx('relative inline-block', className)}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={clsx(
                    'flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium',
                    colors.bg,
                    colors.text,
                    'cursor-pointer transition-all duration-200 hover:opacity-80'
                )}
            >
                <span>{value}%</span>
                <svg
                    className={clsx('w-3 h-3 transition-transform duration-200', isOpen && 'rotate-180')}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>

            {isOpen && (
                <div
                    className={clsx(
                        'absolute top-full left-0 mt-1 min-w-full z-10',
                        'bg-white rounded-md shadow-lg border overflow-hidden',
                        colors.border
                    )}
                >
                    {options.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => handleSelect(option.value)}
                            className={clsx(
                                'w-full px-3 py-2 text-left text-sm cursor-pointer transition-colors duration-150',
                                colors.hover,
                                option.value === value ? colors.bg : '',
                                option.value === value ? colors.text : 'text-gray-700'
                            )}
                        >
                            {option.label || `${option.value}%`}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default PercentageDropdown
