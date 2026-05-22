import clsx from 'clsx'
import { useRef, useState } from 'react'
import {
    useController,
    type Control,
    type FieldValues,
    type Path,
} from 'react-hook-form'

export type AttachFileInputProps = {
    file?: File | null
    onFileChange?: (file: File | null) => void
    label?: string
    error?: string
    helperText?: string
    disabled?: boolean
    required?: boolean
    containerClassName?: string
    placeholder?: string
    name?: string
    id?: string
    accept?: string
}

/**
 * Standalone AttachFileInput component
 * Combines a file display label and a Select File button
 */
export const AttachFileInput = ({
    file,
    onFileChange,
    label,
    error,
    helperText,
    disabled,
    required,
    containerClassName,
    placeholder = 'No file chosen',
    name,
    id,
    accept,
}: AttachFileInputProps) => {
    const [isFocused, setIsFocused] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    // Handle focus for the entire container
    const handleFocus = () => setIsFocused(true)
    const handleBlur = () => setIsFocused(false)

    // Base styles reusing design system tokens
    const containerClasses = clsx(
        'flex items-center bg-gray-50 border rounded-md transition-shadow duration-200',
        'border-gray-300',
        isFocused && 'border-primary ring-1 ring-primary',
        error && 'border-red-500',
        disabled && 'bg-gray-100 cursor-not-allowed',
        containerClassName
    )

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            onFileChange?.(e.target.files[0])
        }
    }

    const handleButtonClick = () => {
        inputRef.current?.click()
    }

    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && (
                <label
                    htmlFor={id || name}
                    className="text-sm text-gray-700 font-medium"
                >
                    {label}
                    {required && <span className="text-red-500">*</span>}
                </label>
            )}

            <div
                className={containerClasses}
                onFocus={handleFocus}
                onBlur={(e) => {
                    // Check if focus is moving outside the component
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                        handleBlur()
                    }
                }}
            >
                {/* File Name Display */}
                <div className="flex-1 px-[14px] py-[10px] text-gray-500 truncate">
                    <span className="truncate">
                        {file?.name || placeholder}
                    </span>
                </div>

                {/* Select File Button */}
                <button
                    type="button"
                    onClick={handleButtonClick}
                    disabled={disabled}
                    className={clsx(
                        'px-[14px] py-[10px] bg-white leading-6 border border-l-0 rounded-l-none border-gray-300 text-primary rounded-md font-medium text-sm transition-colors',
                        'hover:bg-primary hover:text-white',
                        disabled && 'cursor-not-allowed opacity-50'
                    )}
                >
                    Select File
                </button>

                {/* Hidden File Input */}
                <input
                    ref={inputRef}
                    type="file"
                    onChange={handleFileChange}
                    disabled={disabled}
                    className="hidden"
                    name={name}
                    id={id}
                    accept={accept}
                />
            </div>

            {error && (
                <span className="form-error text-red-500 text-sm" role="alert">
                    {error}
                </span>
            )}

            {!error && helperText && (
                <span className="form-helper text-gray-700 text-sm">
                    {helperText}
                </span>
            )}
        </div>
    )
}

/**
 * Props for FormAttachFileInput
 * Integrated with React Hook Form
 */
export type FormAttachFileInputProps<T extends FieldValues> = Omit<
    AttachFileInputProps,
    'file' | 'onFileChange'
> & {
    control: Control<T>
    name: Path<T> // Name for the file field
}

/**
 * FormAttachFileInput - Integrated with React Hook Form
 */
export function FormAttachFileInput<T extends FieldValues>({
    name,
    control,
    ...props
}: FormAttachFileInputProps<T>) {
    const {
        field: { value: fileValue, onChange: onFileChange },
        fieldState: { error: fileError },
    } = useController({
        name,
        control,
    })

    const error = fileError?.message

    return (
        <AttachFileInput
            {...props}
            file={fileValue ?? null}
            onFileChange={onFileChange}
            error={error}
            name={name}
            id={name}
        />
    )
}

export default AttachFileInput
