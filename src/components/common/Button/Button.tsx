import React from 'react'
import './button.css'

export type ButtonVariant = 'filled' | 'outlined' | 'text'
export type ButtonColor =
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'danger'
    | 'gray'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
    color?: ButtonColor
    startIcon?: React.ReactNode
    endIcon?: React.ReactNode
    children?: React.ReactNode
    fullWidth?: boolean
    size?: 'small' | 'medium' | 'large'
    isLoading?: boolean
    noHover?: boolean
}

const COLOR_STYLES: Record<ButtonColor, Record<ButtonVariant, string>> = {
    primary: {
        filled: 'bg-primary-600 text-white border border-primary-600 hover:bg-primary-700',
        outlined:
            'bg-primary-50 text-primary-600 border border-primary-600 hover:bg-primary-600 hover:text-white',
        text: 'text-primary-600 hover:bg-primary-50',
    },
    secondary: {
        filled: 'bg-secondary-700 text-white border border-secondary-700 hover:bg-secondary-800',
        outlined:
            'bg-secondary-100 text-secondary-700 border border-secondary-700 hover:bg-secondary-700 hover:text-white',
        text: 'text-secondary-700 hover:bg-secondary-100',
    },
    success: {
        filled: 'bg-green-600 text-white border border-green-600 hover:bg-green-700',
        outlined:
            'bg-green-50 text-green-600 border border-green-600 hover:bg-green-600 hover:text-white',
        text: 'text-green-600 hover:bg-green-50',
    },
    warning: {
        filled: 'bg-orange-500 text-white border border-orange-500 hover:bg-orange-600',
        outlined:
            'bg-orange-50 text-orange-600 border border-orange-500 hover:bg-orange-500 hover:text-white',
        text: 'text-orange-600 hover:bg-orange-50',
    },
    danger: {
        filled: 'bg-red-600 text-white border border-red-600 hover:bg-red-700',
        outlined:
            'bg-red-50 text-red-600 border border-red-600 hover:bg-red-600 hover:text-white',
        text: 'text-red-600 hover:bg-red-50',
    },
    gray: {
        filled: 'bg-gray-700 text-white border border-gray-700 hover:bg-gray-800',
        outlined:
            'bg-gray-100 text-gray-700 border border-gray-700 hover:bg-gray-700 hover:text-white',
        text: 'text-gray-700 hover:bg-gray-100',
    },
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            variant = 'filled',
            color = 'primary',
            startIcon,
            endIcon,
            children,
            className = '',
            fullWidth = false,
            size = 'medium',
            isLoading = false,
            noHover = false,
            disabled,
            type,
            ...props
        },
        ref
    ) => {
        const buttonClasses = [
            'button',
            `button--${size}`,
            fullWidth && 'button--full-width',
            isLoading && 'button--loading',
            disabled || isLoading
                ? 'bg-[var(--color-disabled-bg)] text-[var(--color-disabled-text)] border border-[var(--color-disabled-border)]'
                : noHover
                  ? COLOR_STYLES[color][variant]
                        .replace(/hover:\S+/g, '')
                        .trim()
                  : COLOR_STYLES[color][variant],
            className,
        ]
            .filter(Boolean)
            .join(' ')

        return (
            <button
                ref={ref}
                type={type ?? 'button'}
                className={buttonClasses}
                disabled={disabled || isLoading}
                aria-busy={isLoading || undefined}
                aria-disabled={disabled || isLoading}
                {...props}
            >
                {isLoading ? (
                    <span className="button__spinner" />
                ) : (
                    <>
                        {startIcon && (
                            <span className="button__icon button__icon--start">
                                {startIcon}
                            </span>
                        )}
                        {children && (
                            <span className="button__content">{children}</span>
                        )}
                        {endIcon && (
                            <span className="button__icon button__icon--end">
                                {endIcon}
                            </span>
                        )}
                    </>
                )}
            </button>
        )
    }
)

Button.displayName = 'Button'
export default Button
