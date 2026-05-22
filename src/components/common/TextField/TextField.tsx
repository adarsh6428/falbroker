import { forwardRef, useState, type InputHTMLAttributes } from 'react'
import {
    useController,
    type FieldValues,
    type Path,
    type UseControllerProps,
} from 'react-hook-form'
import { useLanguage, useTranslation } from 'src/context/Language'
import RiyalSvg, { ClosedEye, OpenEye } from '../../../assets/svgs'

export type IconProps = {
    icon: React.ReactNode
    onClick?: () => void
    onMouseEnter?: () => void
    onMouseLeave?: () => void
    ariaLabel?: string
}

export type TextFieldProps = {
    label?: string
    helperText?: string
    error?: string
    required?: boolean
    fullWidth?: boolean
    containerClassName?: string
    labelClassName?: string
    inputClassName?: string
    multiline?: boolean
    rows?: number
    isAmount?: boolean
    startIcon?: IconProps
    endIcon?: IconProps
    showPasswordToggle?: boolean
    type?:
        | 'text'
        | 'password'
        | 'email'
        | 'number'
        | 'tel'
        | 'url'
        | 'search'
        | 'date'
        | 'time'
        | 'datetime-local'
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/**
 * Standalone TextField component (without React Hook Form)
 * Use this when you need a simple input without form integration
 */
export const TextField = forwardRef<
    HTMLInputElement | HTMLTextAreaElement,
    TextFieldProps
>(
    (
        {
            label,
            helperText,
            error,
            required = false,
            fullWidth = true,
            containerClassName = '',
            labelClassName = '',
            inputClassName = '',
            multiline = false,
            rows = 4,
            startIcon,
            endIcon,
            isAmount,
            showPasswordToggle,
            type = 'text',
            className,
            id,
            name,
            ...rest
        },
        ref
    ) => {
        const { t } = useTranslation()
        const { isRTL } = useLanguage()
        const [showPassword, setShowPassword] = useState(false)

        const resolvedType =
            type === 'password' ? (showPassword ? 'text' : 'password') : type

        const hasStart = !!startIcon || isAmount
        const hasEnd = !!endIcon || type === 'password'

        const startSideClass: 'left-0' | 'right-0' = isRTL
            ? 'right-0'
            : 'left-0'
        const endSideClass: 'left-0' | 'right-0' = isRTL ? 'left-0' : 'right-0'

        const inputClasses = [
            multiline ? 'form-textarea' : 'form-input',
            'bg-white border rounded-md py-[10px]',
            error ? 'border-red-500' : 'border-gray-300',
            hasEnd ? (isRTL ? 'pl-12' : 'pr-12') : 'px-[14px]',
            hasStart ? (isRTL ? 'pr-12' : 'pl-12') : 'px-[14px]',
            'focus:border-primary focus:ring-0  focus:outline-none',
            'placeholder:text-gray-400',
            inputClassName,
            className,
        ]
            .filter(Boolean)
            .join(' ')

        const containerStyles = fullWidth ? 'w-full' : ''
        const inputId = id || name

        const renderIcon = (
            icon?: IconProps,
            sideClass: 'left-0' | 'right-0' = 'left-0'
        ) =>
            icon && (
                <span
                    role={icon.onClick ? 'button' : undefined}
                    aria-label={icon.ariaLabel}
                    className={`absolute inset-y-0 ${sideClass} flex items-center px-3 text-gray-500 cursor-pointer`}
                    onClick={icon.onClick}
                    onMouseEnter={icon.onMouseEnter}
                    onMouseLeave={icon.onMouseLeave}
                >
                    {icon.icon}
                </span>
            )

        return (
            <div
                className={`${containerClassName} ${containerStyles} flex flex-col gap-1.5`}
            >
                {label && (
                    <label
                        className={`text-sm text-gray-700 font-medium mb-1${labelClassName}`}
                        // htmlFor={inputId}
                    >
                        {label}
                        {required && <span className="text-red-500">*</span>}
                    </label>
                )}
                <div className="relative w-full">
                    {/* Start Icon / Currency */}
                    {isAmount ? (
                        <span
                            className={`absolute inset-y-0 ${startSideClass} flex items-center px-3 text-gray-500`}
                        >
                            <RiyalSvg
                                height="1em"
                                width="1em"
                                fill="currentColor"
                            />
                        </span>
                    ) : (
                        startIcon && renderIcon(startIcon, startSideClass)
                    )}
                    {multiline ? (
                        <textarea
                            ref={ref as React.Ref<HTMLTextAreaElement>}
                            className={`${inputClasses} w-full`}
                            id={inputId}
                            name={name}
                            rows={rows}
                            aria-invalid={!!error}
                            aria-describedby={
                                error
                                    ? `${name}-error`
                                    : helperText
                                      ? `${name}-helper`
                                      : undefined
                            }
                            {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
                        />
                    ) : (
                        <input
                            ref={ref as React.Ref<HTMLInputElement>}
                            className={`${inputClasses} w-full`}
                            id={inputId}
                            name={name}
                            type={resolvedType}
                            aria-invalid={!!error}
                            aria-describedby={
                                error
                                    ? `${name}-error`
                                    : helperText
                                      ? `${name}-helper`
                                      : undefined
                            }
                            {...rest}
                        />
                    )}
                    {/* End Icon / Password Toggle */}
                    {type === 'password' && showPasswordToggle ? (
                        <span
                            role="button"
                            aria-label={t('Toggle password visibility')}
                            className={`absolute inset-y-0 ${endSideClass} flex items-center px-3 cursor-pointer text-inherit`}
                            onClick={() => setShowPassword((v) => !v)}
                        >
                            {showPassword ? (
                                <OpenEye fill="currentColor" />
                            ) : (
                                <ClosedEye fill="currentColor" />
                            )}
                        </span>
                    ) : (
                        endIcon && renderIcon(endIcon, endSideClass)
                    )}
                </div>

                {error && (
                    <span
                        id={`${name}-error`}
                        className="form-error text-red-500 text-sm"
                        role="alert"
                    >
                        {t(error)}
                    </span>
                )}

                {!error && helperText && (
                    <span
                        id={`${name}-helper`}
                        className="form-helper text-gray-700 text-sm"
                    >
                        {t(helperText)}
                    </span>
                )}
            </div>
        )
    }
)

TextField.displayName = 'TextField'

/**
 * Props for FormTextField - React Hook Form integrated component
 */
export type FormTextFieldProps<T extends FieldValues> = Omit<
    TextFieldProps,
    'name' | 'error' | 'value' | 'onChange' | 'onBlur'
> &
    UseControllerProps<T> & {
        name: Path<T>
        onChange?: (
            e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
            controllerOnChange: (value: any) => void
        ) => void
    }

/**
 * FormTextField - TextField integrated with React Hook Form
 * Use this inside a FormProvider or pass control prop
 *
 * @example
 * ```tsx
 * // With FormProvider
 * <FormProvider {...methods}>
 *   <FormTextField name="email" label="Email" required />
 * </FormProvider>
 *
 * // With control prop
 * <FormTextField
 *   control={control}
 *   name="email"
 *   label="Email"
 *   rules={{ required: "Email is required" }}
 * />
 * ```
 */
export function FormTextField<T extends FieldValues>({
    name,
    control,
    rules,
    defaultValue,
    shouldUnregister,
    onChange,
    ...textFieldProps
}: FormTextFieldProps<T>) {
    const {
        field: { value, onChange: controllerOnChange, onBlur, ref, disabled },
        fieldState: { error },
    } = useController({
        name,
        control,
        rules,
        defaultValue,
        shouldUnregister,
    })

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        if (onChange) {
            onChange(e, controllerOnChange)
        } else {
            controllerOnChange(e.target.value)
        }
    }

    return (
        <TextField
            {...textFieldProps}
            ref={ref}
            name={name}
            value={value ?? ''}
            onChange={handleChange}
            onBlur={onBlur}
            disabled={disabled || textFieldProps.disabled}
            error={error?.message}
            required={textFieldProps.required || !!rules?.required}
        />
    )
}

export default TextField
