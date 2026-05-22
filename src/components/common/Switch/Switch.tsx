import { useState } from 'react'

interface SwitchProps {
    checked?: boolean
    onChange?: (checked: boolean) => void
    disabled?: boolean
    label?: string
    labelPosition?: 'left' | 'right'
    className?: string
    size?: 'sm' | 'md' | 'lg'
}

const Switch: React.FC<SwitchProps> = ({
    checked: controlledChecked,
    onChange,
    disabled = false,
    label,
    labelPosition = 'right',
    className = '',
    size = 'md',
}) => {
    const [internalChecked, setInternalChecked] = useState(false)

    // Use controlled value if provided, otherwise use internal state
    const isChecked =
        controlledChecked !== undefined ? controlledChecked : internalChecked

    const handleToggle = () => {
        if (disabled) return

        const newValue = !isChecked

        if (controlledChecked === undefined) {
            setInternalChecked(newValue)
        }

        onChange?.(newValue)
    }

    // Size configurations
    const sizeConfig = {
        sm: {
            switch: 'w-9 h-5',
            thumb: 'w-4 h-4',
            translate: 'translate-x-4',
            label: 'text-sm',
        },
        md: {
            switch: 'w-11 h-6',
            thumb: 'w-5 h-5',
            translate: 'translate-x-5.5',
            label: 'text-base',
        },
        lg: {
            switch: 'w-14 h-7',
            thumb: 'w-6 h-6',
            translate: 'translate-x-7',
            label: 'text-lg',
        },
    }

    const config = sizeConfig[size]

    const switchElement = (
        <button
            type="button"
            role="switch"
            aria-checked={isChecked}
            disabled={disabled}
            onClick={handleToggle}
            className={`${config.switch} relative inline-flex items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none  ${
                disabled
                    ? 'opacity-50 bg-gray-300'
                    : isChecked
                      ? 'bg-brand-600'
                      : 'bg-gray-300'
            } ${className}`}
            style={{
                backgroundColor: isChecked && !disabled ? '#0067E8' : undefined,
            }}
        >
            <span
                className={`${config.thumb} inline-block transform rounded-full bg-white shadow-lg transition-transform duration-200 ease-in-out ${
                    isChecked ? config.translate : 'translate-x-0.5'
                }`}
            />
        </button>
    )

    if (!label) {
        return switchElement
    }

    return (
        <label
            className={`inline-flex items-center gap-3 cursor-pointer ${
                disabled ? 'cursor-not-allowed opacity-50' : ''
            }`}
        >
            {labelPosition === 'left' && (
                <span className={`${config.label} font-medium text-gray-700`}>
                    {label}
                </span>
            )}
            {switchElement}
            {labelPosition === 'right' && (
                <span className={`${config.label} font-medium text-gray-700`}>
                    {label}
                </span>
            )}
        </label>
    )
}

export default Switch
