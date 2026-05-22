import type { InsuranceQuote } from '../types'

interface QuoteCardProps {
    quote: InsuranceQuote
}

export const QuoteCard = ({ quote }: QuoteCardProps) => {
    return (
        <div className="px-6 pt-6">
            <div className="flex items-start justify-between mb-4">
                <div className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                        <img src="/assets/icons/logomark.svg" />
                    </div>
                </div>
                <button
                    type="button"
                    className="text-gray-400 hover:text-gray-600 -mt-2 -mr-2"
                    aria-label="Remove quote"
                >
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        />
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                            d="M15 9l-6 6M9 9l6 6"
                        />
                    </svg>
                </button>
            </div>

            <div className="text-center">
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                    {quote.productName}
                </h3>
                <p className="text-sm text-gray-500">{quote.companyName}</p>
            </div>
        </div>
    )
}
