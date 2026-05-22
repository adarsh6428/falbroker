import Button from 'src/components/common/Button/Button'
import { useTranslation } from 'src/context/Language'
import type { QuoteData } from '../types'
import QuoteBadge from './QuoteBadge'

interface CompareBarProps {
    selectedQuotes: QuoteData[]
    maxCompare?: number
    onRemove: (id: string) => void
    onCompare: () => void
}

function CompareBar({
    selectedQuotes,
    maxCompare = 3,
    onRemove,
    onCompare,
}: CompareBarProps) {
    const { t } = useTranslation()
    if (selectedQuotes.length === 0) {
        return null
    }

    const emptySlots = Math.max(0, maxCompare - selectedQuotes.length)

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-brand-950 border-t shadow-2xl z-50">
            <div className="container mx-auto px-4 py-3 md:py-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
                    {/* Selected Quotes */}
                    <div className="flex items-center gap-3 md:gap-4 flex-1">
                        {selectedQuotes.map((quote) => (
                            <div
                                key={quote.id}
                                className="shrink-0 bg-white rounded-lg px-3 py-2.5 md:px-4 md:py-3 min-w-50 sm:min-w-60 md:min-w-70 relative overflow-visible"
                            >
                                {/* Remove Button */}
                                <button
                                    onClick={() => onRemove(quote.id)}
                                    className="absolute -top-2 -right-2 rounded-full shadow-md cursor-pointer transition-colors "
                                    aria-label={t('Remove from compare')}
                                >
                                    <img src="/assets/icons/close-icon.svg" />
                                </button>

                                {/* Quote Info */}
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1 min-w-0 gap-0.5">
                                        <div className="text-sm sm:text-xs text-gray-500">
                                            {quote.companyName}
                                        </div>
                                        <div className="font-semibold text-gray-900 text-xs sm:text-sm truncate">
                                            {quote.insuranceName}
                                        </div>
                                    </div>
                                    {quote.badges.length > 0 && (
                                        <QuoteBadge badge={quote.badges[0]} />
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* Empty Slots - Hidden on mobile */}
                        {Array.from({ length: emptySlots }).map((_, index) => (
                            <div
                                key={`empty-${index}`}
                                className="hidden md:flex shrink-0 border-2 border-dashed bg- border-gray-25 rounded-lg px-4 py-2 min-w-70 items-center justify-center text-gray-300 h-16"
                            >
                                <span className="text-sm font-medium">
                                    {t('Add To Compare')}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Compare Button */}
                    <Button
                        onClick={onCompare}
                        disabled={selectedQuotes.length < 2}
                        color="secondary"
                        variant="filled"
                        size="large"
                        fullWidth={false}
                        className="w-full md:w-auto shrink-0 whitespace-nowrap"
                    >
                        {t('Compare Quotes')}
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default CompareBar
