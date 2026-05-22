import { useEffect, useMemo, useRef, useState } from 'react'
import { TextField } from 'src/components'
import './CurrencySlider.css'

interface CurrencySliderProps {
    value: number
    onChange: (value: number) => void
    min?: number
    max: number
    step?: number
    label?: string
    description?: string
    required?: boolean
    currency?: string
}

export function CurrencySlider({
    value,
    onChange,
    min = 0,
    max,
    step = 100,
    label,
    description,
    required = false,
    // currency = 'SAR',
}: CurrencySliderProps) {
    const [inputValue, setInputValue] = useState<string>('')
    const [isFocused, setIsFocused] = useState(false)
    const debounceRef = useRef<number | null>(null)

    const [dir, setDir] = useState<'ltr' | 'rtl'>(() => {
        if (typeof document === 'undefined') return 'ltr'
        return document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr'
    })

    useEffect(() => {
        if (typeof document === 'undefined') return

        const el = document.documentElement
        const update = () => {
            setDir(el.dir === 'rtl' ? 'rtl' : 'ltr')
        }

        update()

        const observer = new MutationObserver(() => {
            update()
        })

        observer.observe(el, {
            attributes: true,
            attributeFilter: ['dir'],
        })

        return () => {
            observer.disconnect()
        }
    }, [])

    const isRTL = dir === 'rtl'

    const rangeKey = useMemo(() => {
        return `currency-slider-${dir}`
    }, [dir])

    // Format number with commas
    const formatNumber = (num: number | null | undefined): string => {
        if (num === null || num === undefined) return ''
        return new Intl.NumberFormat('en-US').format(num)
    }

    // Parse number from string (remove commas)
    const parseNumber = (
        str: string | null | undefined
    ): number | undefined => {
        if (str === null || str === undefined || str === '') return undefined
        const cleaned = str.replace(/,/g, '')
        const num = Number(cleaned)
        return Number.isNaN(num) ? undefined : num
    }

    // Sync external value to input
    useEffect(() => {
        if (!isFocused) {
            setInputValue(formatNumber(value))
        }
    }, [value, isFocused])

    // Handle slider change
    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = Number(e.target.value)
        onChange(newValue)
    }

    // Handle input change with debounce
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value
        setInputValue(raw)

        if (raw === '' || raw === null) {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current)
                debounceRef.current = null
            }
            onChange(min)
            return
        }

        // Debounce validation
        if (debounceRef.current) {
            clearTimeout(debounceRef.current)
        }

        debounceRef.current = window.setTimeout(() => {
            const cleaned = raw.replace(/,/g, '')
            const num = Number(cleaned)
            if (!Number.isNaN(num)) {
                const rounded = Math.round(num / step) * step
                const clamped = Math.min(Math.max(rounded, min), max)
                onChange(clamped)
            }
        }, 500)
    }

    // Handle input focus
    const handleFocus = () => {
        setIsFocused(true)
        const numeric = parseNumber(inputValue)
        if (numeric !== undefined) {
            setInputValue(String(numeric))
        }
    }

    // Handle input blur
    const handleBlur = () => {
        setIsFocused(false)
        const numeric = parseNumber(inputValue)

        if (numeric === undefined) {
            setInputValue(formatNumber(value))
            return
        }

        const rounded = Math.round(numeric / step) * step
        const clamped = Math.min(Math.max(rounded, min), max)
        setInputValue(formatNumber(clamped))
        onChange(clamped)
    }

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current)
            }
        }
    }, [])

    // Calculate slider progress percentage
    const progress = ((value - min) / (max - min)) * 100

    return (
        <div className="flex flex-col gap-2 w-full my-2">
            {/* Label */}
            {label && (
                <label className="text-sm font-semibold text-gray-800">
                    {label}
                    {required && (
                        <span
                            className="text-red-500"
                            style={{ marginInlineStart: '0.125rem' }}
                        >
                            *
                        </span>
                    )}
                </label>
            )}

            {/* Description */}
            {description && (
                <p className="text-sm text-gray-500">{description}</p>
            )}

            <div
                className={`flex flex-col md:flex-row gap-4 items-center w-full mt-1 ${
                    isRTL ? 'md:flex-row-reverse' : ''
                }`}
            >
                {/* Slider */}
                <div className="flex-1 w-full">
                    <input
                        key={rangeKey}
                        type="range"
                        min={min}
                        max={max}
                        step={step}
                        value={value}
                        onChange={handleSliderChange}
                        className="currency-slider"
                        dir={isRTL ? 'rtl' : 'ltr'}
                        style={
                            {
                                '--slider-progress': `${progress}%`,
                            } as React.CSSProperties
                        }
                    />
                </div>

                {/* Input */}
                <div className="flex justify-end items-center gap-2  min-w-[140px]">
                    {/* <input

                    /> */}
                    <TextField
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        isAmount={true}
                        onKeyDown={(e) => {
                            const allowedKeys = [
                                'Backspace',
                                'Delete',
                                'ArrowLeft',
                                'ArrowRight',
                                'Tab',
                            ]

                            if (allowedKeys.includes(e.key)) return

                            // Block if not a digit
                            if (!/^\d$/.test(e.key)) {
                                e.preventDefault()
                            }
                        }}
                        className="flex-1 outline-none text-gray-700 font-medium text-start text-sm"
                        placeholder="0"
                    />
                </div>
            </div>
        </div>
    )
}
