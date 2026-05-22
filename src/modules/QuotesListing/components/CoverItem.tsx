import clsx from 'clsx'
import { useState } from 'react'
import { Checkbox } from 'src/components/common/Checkbox'
import { useLanguage } from 'src/context/Language/useLanguage'
import { formatCurrency } from 'src/utils'
import type { CoverItem as Cover, KeywordConfig } from '../types'
import DependencyQuestions from './DependencyQuestions'

interface CoverItemProps {
    cover: Cover
    isSelected?: boolean
    onToggle?: (coverId: string, selected: boolean) => void
    quoteId?: string
    /** Dependency questions for this cover */
    dependencyQuestions?: KeywordConfig[]
    /** Current dependency values for this cover */
    dependencyValues?: Record<string, string>
    /** Callback when dependency value changes */
    onDependencyValueChange?: (
        keyword: string,
        value: string,
        display?: { en: string; ar: string }
    ) => void
    /** Keyword values for dropdown options */
    keywordValues?: Array<{
        keyword: string
        keywordvalue: string
        keyworddisplay: string
        metadata?: string | null
    }>
}

function CoverItem({
    cover,
    isSelected = false,
    onToggle,
    quoteId,
    dependencyQuestions = [],
    dependencyValues = {},
    onDependencyValueChange,
    keywordValues,
}: CoverItemProps) {
    const { language } = useLanguage()
    const [showTooltip, setShowTooltip] = useState(false)
    const isFree = cover?.price === 'FREE'
    const isPaidCover = !cover?.included && !isFree

    const hasDependencies =
        dependencyQuestions && dependencyQuestions.length > 0

    // Get translated cover name
    const coverName = (() => {
        const metadata = cover.metadata as {
            bilingualName?: { en: string; ar: string }
        } | null

        if (metadata?.bilingualName) {
            return language === 'ar-SA'
                ? metadata.bilingualName.ar
                : metadata.bilingualName.en
        }

        return cover.name
    })()

    // Get translated cover description
    const coverDescription = (() => {
        const metadata = cover.metadata as {
            bilingualDescription?: { en: string; ar: string }
        } | null

        if (metadata?.bilingualDescription) {
            return language === 'ar-SA'
                ? metadata.bilingualDescription.ar
                : metadata.bilingualDescription.en
        }

        return null
    })()

    return (
        <div className="py-1">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {cover.included ? (
                        <>
                            <img src="/assets/icons/green-check.svg" />
                            <span className="text-sm text-gray-700">
                                {coverName}
                            </span>
                        </>
                    ) : isPaidCover ? (
                        <Checkbox
                            id={`cover-${quoteId}-${cover.id}`}
                            checked={isSelected}
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) => onToggle?.(cover.id, e.target.checked)}
                            label={coverName}
                            containerClassName="m-0"
                            className="w-4 h-4"
                            inputClassName="w-4 h-4"
                        />
                    ) : (
                        <>
                            <div className="w-4 h-4 border-2 border-gray-300 rounded shrink-0" />
                            <span className="text-sm text-gray-700">
                                {coverName}
                            </span>
                        </>
                    )}
                    {cover.hasInfo && coverDescription && (
                        <div
                            className="relative"
                            onMouseEnter={() => setShowTooltip(true)}
                            onMouseLeave={() => setShowTooltip(false)}
                        >
                            <img src="/assets/icons/help-circle.svg" />
                            {showTooltip && (
                                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-50 w-64">
                                    <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg">
                                        <div className="absolute left-1/2 -translate-x-1/2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-gray-900"></div>
                                        {coverDescription}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                <div
                    className={clsx(
                        'text-sm font-semibold whitespace-nowrap',
                        isFree ? 'text-secondary-600' : 'text-gray-900'
                    )}
                >
                    {isFree
                        ? 'FREE'
                        : `${formatCurrency(typeof cover.price === 'number' ? cover.price : 0)}`}
                </div>
            </div>

            {/* Show dependency questions when cover is selected */}
            {isSelected && hasDependencies && onDependencyValueChange && (
                <DependencyQuestions
                    keywords={dependencyQuestions}
                    values={dependencyValues}
                    onValueChange={onDependencyValueChange}
                    keywordValues={keywordValues}
                />
            )}
        </div>
    )
}

export default CoverItem
