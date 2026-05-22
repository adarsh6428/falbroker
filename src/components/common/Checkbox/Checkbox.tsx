import clsx from 'clsx'
import {
    forwardRef,
    useRef,
    type InputHTMLAttributes,
    type ReactNode,
} from 'react'
import {
    useController,
    type FieldValues,
    type Path,
    type UseControllerProps,
} from 'react-hook-form'

export type CheckboxProps = {
    label?: string | ReactNode
    error?: string
    helperText?: string
    containerClassName?: string
    inputClassName?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/**
 * Standalone Checkbox component
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    (
        {
            label,
            error,
            helperText,
            className,
            containerClassName,
            disabled,
            inputClassName,
            id,
            ...props
        },
        ref
    ) => {
        const inputRef = useRef<HTMLInputElement>(null)
        const resolvedRef = (ref ||
            inputRef) as React.RefObject<HTMLInputElement>
        const inputId = id || props.name

        return (
            <div className={clsx('flex flex-col gap-1', containerClassName)}>
                <label
                    htmlFor={inputId}
                    className={clsx(
                        'flex items-center gap-3 cursor-pointer group',
                        disabled && 'cursor-not-allowed opacity-60'
                    )}
                >
                    <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                        <input
                            type="checkbox"
                            role="checkbox"
                            ref={resolvedRef}
                            id={inputId}
                            disabled={disabled}
                            className={clsx(
                                'peer appearance-none w-5 h-5 border-2 rounded-sm bg-white transition-all duration-200 cursor-pointer',
                                'border-gray-300 hover:border-primary-400',
                                'checked:bg-primary checked:border-primary',
                                'focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary',
                                'disabled:bg-gray-100 disabled:border-gray-200 disabled:cursor-not-allowed',
                                error && 'border-red-500 focus:border-red-500',
                                inputClassName,
                                className
                            )}
                            {...props}
                        />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200">
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                    </div>
                    {label && (
                        <div className="flex flex-col select-none flex-1">
                            <span className="text-sm text-gray-700 leading-5 group-hover:text-gray-900 transition-colors">
                                {label}
                            </span>
                        </div>
                    )}
                </label>

                {error && (
                    <span className="text-red-500 text-xs ml-8" role="alert">
                        {error}
                    </span>
                )}
                {!error && helperText && (
                    <span className="text-gray-500 text-xs ml-8">
                        {helperText}
                    </span>
                )}
            </div>
        )
    }
)

Checkbox.displayName = 'Checkbox'

/**
 * Props for FormCheckbox - React Hook Form integrated component
 */
export type FormCheckboxProps<T extends FieldValues> = Omit<
    CheckboxProps,
    'checked' | 'onChange' | 'onBlur' | 'value'
> &
    UseControllerProps<T> & {
        name: Path<T>
    }

/**
 * FormCheckbox - Checkbox integrated with React Hook Form
 */
export function FormCheckbox<T extends FieldValues>({
    name,
    control,
    rules,
    defaultValue,
    shouldUnregister,
    ...checkboxProps
}: FormCheckboxProps<T>) {
    const {
        field: { value, onChange, onBlur, ref, disabled },
        fieldState: { error },
    } = useController({
        name,
        control,
        rules,
        defaultValue,
        shouldUnregister,
    })

    return (
        <Checkbox
            {...checkboxProps}
            ref={ref}
            name={name}
            checked={!!value}
            onChange={(e) => onChange(e.target.checked)}
            onBlur={onBlur}
            disabled={disabled || checkboxProps.disabled}
            error={error?.message}
        />
    )
}

export default Checkbox
