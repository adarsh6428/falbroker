import { useLanguage } from 'src/context/Language/useLanguage'
import type { KeywordConfig } from '../types'
import { getKeywordListOptionsBiLingual } from '../utils'

interface DependencyQuestionsProps {
    /** Array of keyword configurations for questions to display */
    keywords: KeywordConfig[]
    /** Current values for each question keyword */
    values: Record<string, string>
    /** Callback when a value changes */
    onValueChange: (
        keyword: string,
        value: string,
        display?: { en: string; ar: string }
    ) => void
    /** Array of keyword values for dropdown options */
    keywordValues?: Array<{
        keyword: string
        keywordvalue: string
        keyworddisplay: string
        metadata?: string | null
    }>
}

function DependencyQuestions({
    keywords,
    values,
    onValueChange,
    keywordValues,
}: DependencyQuestionsProps) {
    const { language } = useLanguage()

    if (!keywords || keywords.length === 0) return null

    return (
        <div className="ml-6 mt-2 space-y-2">
            {keywords.map((question) => {
                const value = values[question.keyword] || ''
                const keywordType = question.keywordtype?.toLowerCase()

                // Render different input types based on keywordtype
                switch (keywordType) {
                    case 'list': {
                        // Dropdown
                        const options = getKeywordListOptionsBiLingual(
                            question.keyword,
                            keywordValues
                        )

                        return (
                            <div key={question.keyword} className="space-y-1">
                                <label className="text-xs font-medium text-gray-700">
                                    {question.keywordcaption}
                                    {question.ismandatory && (
                                        <span className="text-red-500 ml-1">
                                            *
                                        </span>
                                    )}
                                </label>
                                <select
                                    value={value}
                                    onChange={(e) => {
                                        const selectedValue = e.target.value
                                        const selectedOption = options.find(
                                            (opt) => opt.value === selectedValue
                                        )
                                        onValueChange(
                                            question.keyword,
                                            selectedValue,
                                            selectedOption?.display
                                        )
                                    }}
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500"
                                    required={question.ismandatory || false}
                                >
                                    <option value="">
                                        Select {question.keywordcaption}
                                    </option>
                                    {options.map((opt) => (
                                        <option
                                            key={opt.value}
                                            value={opt.value}
                                        >
                                            {language === 'ar-SA'
                                                ? opt.display.ar
                                                : opt.display.en}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )
                    }

                    case 'flag':
                    case 'boolean': {
                        // Checkbox
                        return (
                            <div
                                key={question.keyword}
                                className="flex items-center gap-2"
                            >
                                <input
                                    type="checkbox"
                                    id={`dep-${question.keyword}`}
                                    checked={value === 'Y' || value === 'true'}
                                    onChange={(e) => {
                                        onValueChange(
                                            question.keyword,
                                            e.target.checked ? 'Y' : 'N'
                                        )
                                    }}
                                    className="w-4 h-4 text-brand-600 border-gray-300 rounded focus:ring-brand-500"
                                />
                                <label
                                    htmlFor={`dep-${question.keyword}`}
                                    className="text-xs text-gray-700"
                                >
                                    {question.keywordcaption}
                                    {question.ismandatory && (
                                        <span className="text-red-500 ml-1">
                                            *
                                        </span>
                                    )}
                                </label>
                            </div>
                        )
                    }

                    case 'text':
                    case 'string': {
                        // Text input
                        return (
                            <div key={question.keyword} className="space-y-1">
                                <label className="text-xs font-medium text-gray-700">
                                    {question.keywordcaption}
                                    {question.ismandatory && (
                                        <span className="text-red-500 ml-1">
                                            *
                                        </span>
                                    )}
                                </label>
                                <input
                                    type="text"
                                    value={value}
                                    onChange={(e) =>
                                        onValueChange(
                                            question.keyword,
                                            e.target.value
                                        )
                                    }
                                    placeholder={question.keywordcaption}
                                    maxLength={question.maxlength || undefined}
                                    minLength={question.minlength || undefined}
                                    required={question.ismandatory || false}
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500"
                                />
                            </div>
                        )
                    }

                    case 'number':
                    case 'numeric': {
                        // Number input
                        return (
                            <div key={question.keyword} className="space-y-1">
                                <label className="text-xs font-medium text-gray-700">
                                    {question.keywordcaption}
                                    {question.ismandatory && (
                                        <span className="text-red-500 ml-1">
                                            *
                                        </span>
                                    )}
                                </label>
                                <input
                                    type="number"
                                    value={value}
                                    onChange={(e) =>
                                        onValueChange(
                                            question.keyword,
                                            e.target.value
                                        )
                                    }
                                    placeholder={question.keywordcaption}
                                    min={question.keyminvalue || undefined}
                                    max={question.keymaxvalue || undefined}
                                    required={question.ismandatory || false}
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500"
                                />
                            </div>
                        )
                    }

                    default:
                        return null
                }
            })}
        </div>
    )
}

export default DependencyQuestions
