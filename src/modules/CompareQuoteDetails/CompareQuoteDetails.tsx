import { useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import Chip from '../../components/common/Chip'
import type { ChipVariant } from '../../components/common/Chip/Chip'
import { formatCurrency } from '../../utils'
import { QuoteCard } from './components/QuoteCard'
import { SectionHeader } from './components/SectionHeader'
import { StatusIcon } from './components/StatusIcon'
import { useExpandedSections } from './hooks/useExpandedSections'
import type { InsuranceQuote } from './types'

interface CompareQuoteDetailsProps {
    quotes: InsuranceQuote[]
    onClose?: () => void
    onViewPolicyDetails?: (quote: InsuranceQuote) => void
}

export const CompareQuoteDetails = ({
    quotes,
    onClose,
    onViewPolicyDetails,
}: CompareQuoteDetailsProps) => {
    const navigate = useNavigate()
    const { expandedSections, toggleSection } = useExpandedSections()

    const getProductTypeVariant = (type: string): ChipVariant => {
        switch (type) {
            case 'Comp':
                return 'primary'
            case 'TPL+':
                return 'secondary'
            case 'TPL':
                return 'agency'
            default:
                return 'tertiary'
        }
    }

    return (
        <>
            {/* Backdrop Overlay */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Drawer */}
            <div className="fixed inset-0 z-50 overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full">
                        <div className="pointer-events-auto w-screen">
                            <div className="flex h-full flex-col bg-brand-25 shadow-xl">
                                {/* Header */}
                                <header className="bg-white border-b border-gray-200">
                                    <div className="max-w-7xl mx-auto px-6 py-4">
                                        <div className="flex items-center justify-between">
                                            <img
                                                src="/assets/images/logo.png"
                                                alt="AMINY"
                                                className="h-8"
                                            />
                                            <h1 className="text-xl font-semibold text-blue-900">
                                                Compare Quotes
                                            </h1>
                                            <button
                                                onClick={onClose}
                                                className="text-gray-400 hover:text-gray-600 transition-colors"
                                                aria-label="Close"
                                            >
                                                <svg
                                                    className="w-6 h-6"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M6 18L18 6M6 6l12 12"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </header>

                                {/* Scrollable Content */}
                                <div className="flex-1 overflow-y-auto">
                                    <div className="max-w-7xl mx-auto px-6 py-6">
                                        <div className="grid grid-cols-[240px_1fr] gap-6">
                                            <div className="">
                                                <div className="mt-24 pb-4">
                                                    <h3 className="text-base font-semibold text-gray-900 mb-4">
                                                        Premium & Discount
                                                    </h3>
                                                    <div className="flex flex-col gap-4 text-sm text-gray-700">
                                                        <div className="flex items-center gap-1 py-3">
                                                            <span>
                                                                Product Type
                                                            </span>
                                                            <button
                                                                type="button"
                                                                className="text-gray-400"
                                                                aria-label="More information"
                                                            >
                                                                <img
                                                                    src="/assets/icons/info-circle.svg"
                                                                    className="w-4 h-4"
                                                                    alt="More information"
                                                                />
                                                            </button>
                                                        </div>
                                                        <div className="flex items-center gap-1 py-3">
                                                            <span>
                                                                Basic Premium
                                                            </span>
                                                            <button
                                                                type="button"
                                                                className="text-gray-400"
                                                                aria-label="More information"
                                                            >
                                                                <img
                                                                    src="/assets/icons/info-circle.svg"
                                                                    className="w-4 h-4"
                                                                    alt="More information"
                                                                />
                                                            </button>
                                                        </div>
                                                        <div className="flex items-center gap-1 py-3">
                                                            <span>
                                                                No-Claim
                                                                Discount
                                                            </span>
                                                            <button
                                                                type="button"
                                                                className="text-gray-400"
                                                                aria-label="More information"
                                                            >
                                                                <img
                                                                    src="/assets/icons/info-circle.svg"
                                                                    className="w-4 h-4"
                                                                    alt="More information"
                                                                />
                                                            </button>
                                                        </div>
                                                        <div className="flex items-center gap-1 py-3">
                                                            <span>
                                                                Other
                                                                Discount(s)
                                                            </span>
                                                            <button
                                                                type="button"
                                                                className="text-gray-400"
                                                                aria-label="More information"
                                                            >
                                                                <img
                                                                    src="/assets/icons/info-circle.svg"
                                                                    className="w-4 h-4"
                                                                    alt="More information"
                                                                />
                                                            </button>
                                                        </div>
                                                        <div className="flex items-center gap-1 py-3 border-t border-gray-200">
                                                            <span>
                                                                Total Policy
                                                                Premium
                                                            </span>
                                                            <button
                                                                type="button"
                                                                className="text-gray-400"
                                                                aria-label="More information"
                                                            >
                                                                <img
                                                                    src="/assets/icons/info-circle.svg"
                                                                    className="w-4 h-4"
                                                                    alt="More information"
                                                                />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div>
                                                    <SectionHeader
                                                        title="Covers"
                                                        showToggle
                                                        isExpanded={
                                                            expandedSections.covers
                                                        }
                                                        onToggle={() =>
                                                            toggleSection(
                                                                'covers'
                                                            )
                                                        }
                                                    />
                                                    {expandedSections.covers && (
                                                        <div className="flex flex-col gap-4 text-sm text-gray-700">
                                                            <div className="flex items-center gap-1 py-3">
                                                                <span>
                                                                    Natural
                                                                    Disasters
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    className="text-gray-400"
                                                                    aria-label="More information"
                                                                >
                                                                    <img
                                                                        src="/assets/icons/info-circle.svg"
                                                                        className="w-4 h-4"
                                                                        alt="More information"
                                                                    />
                                                                </button>
                                                            </div>
                                                            <div className="flex items-center gap-1 py-3">
                                                                <span>
                                                                    Theft and
                                                                    Fire
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    className="text-gray-400"
                                                                    aria-label="More information"
                                                                >
                                                                    <img
                                                                        src="/assets/icons/info-circle.svg"
                                                                        className="w-4 h-4"
                                                                        alt="More information"
                                                                    />
                                                                </button>
                                                            </div>
                                                            <div className="flex items-center gap-1 py-3">
                                                                <span>
                                                                    Towing
                                                                    Services
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    className="text-gray-400"
                                                                    aria-label="More information"
                                                                >
                                                                    <img
                                                                        src="/assets/icons/info-circle.svg"
                                                                        className="w-4 h-4"
                                                                        alt="More information"
                                                                    />
                                                                </button>
                                                            </div>
                                                            <div className="flex items-center gap-1 py-3">
                                                                <span>
                                                                    Car
                                                                    Replacement
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    className="text-gray-400"
                                                                    aria-label="More information"
                                                                >
                                                                    <img
                                                                        src="/assets/icons/info-circle.svg"
                                                                        className="w-4 h-4"
                                                                        alt="More information"
                                                                    />
                                                                </button>
                                                            </div>
                                                            <div className="flex items-center gap-1 py-3">
                                                                <span>
                                                                    Roadside
                                                                    Assistance
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    className="text-gray-400"
                                                                    aria-label="More information"
                                                                >
                                                                    <img
                                                                        src="/assets/icons/info-circle.svg"
                                                                        className="w-4 h-4"
                                                                        alt="More information"
                                                                    />
                                                                </button>
                                                            </div>
                                                            <div className="flex items-center gap-1 py-3">
                                                                <span>
                                                                    Geographical
                                                                    Extension
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    className="text-gray-400"
                                                                    aria-label="More information"
                                                                >
                                                                    <img
                                                                        src="/assets/icons/info-circle.svg"
                                                                        className="w-4 h-4"
                                                                        alt="More information"
                                                                    />
                                                                </button>
                                                            </div>
                                                            <div className="flex items-center gap-1 py-3">
                                                                <span>
                                                                    Unnamed
                                                                    Driver
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    className="text-gray-400"
                                                                    aria-label="More information"
                                                                >
                                                                    <img
                                                                        src="/assets/icons/info-circle.svg"
                                                                        className="w-4 h-4"
                                                                        alt="More information"
                                                                    />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-3 gap-4">
                                                {quotes.map((quote) => (
                                                    <div
                                                        key={quote.id}
                                                        className="bg-white rounded-lg border border-gray-200"
                                                    >
                                                        <QuoteCard
                                                            quote={quote}
                                                        />

                                                        <div className="px-4 pb-4 border-b border-gray-200">
                                                            <div className="flex flex-col gap-4">
                                                                <div className="flex justify-center py-3">
                                                                    <Chip
                                                                        label={
                                                                            quote.productType
                                                                        }
                                                                        variant={getProductTypeVariant(
                                                                            quote.productType
                                                                        )}
                                                                    />
                                                                </div>
                                                                <div className="text-sm text-gray-900 text-center py-3">
                                                                    {formatCurrency(
                                                                        quote.basicPremium
                                                                    )}
                                                                </div>
                                                                <div className="text-sm text-green-600 text-center py-3">
                                                                    {formatCurrency(
                                                                        quote.noClaimDiscount
                                                                    )}
                                                                </div>
                                                                <div className="text-sm text-green-600 text-center py-3">
                                                                    {formatCurrency(
                                                                        quote.otherDiscounts
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="p-4">
                                                            <Button
                                                                variant="filled"
                                                                fullWidth
                                                                size="medium"
                                                                onClick={() =>
                                                                    navigate(
                                                                        '/quotation'
                                                                    )
                                                                }
                                                            >
                                                                Insure Now for{' '}
                                                                {formatCurrency(
                                                                    quote.totalPolicyPremium
                                                                )}
                                                            </Button>

                                                            <Button
                                                                variant="text"
                                                                color="primary"
                                                                fullWidth
                                                                size="medium"
                                                                onClick={() =>
                                                                    onViewPolicyDetails?.(
                                                                        quote
                                                                    )
                                                                }
                                                            >
                                                                View Policy
                                                                Details
                                                            </Button>
                                                        </div>

                                                        {expandedSections.covers && (
                                                            <div className="p-4">
                                                                <div className="flex flex-col gap-4">
                                                                    <div className="flex justify-center py-3">
                                                                        <StatusIcon
                                                                            status={
                                                                                quote
                                                                                    .covers
                                                                                    .naturalDisasters
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="flex justify-center py-3">
                                                                        <StatusIcon
                                                                            status={
                                                                                quote
                                                                                    .covers
                                                                                    .theftAndFire
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="flex justify-center py-3">
                                                                        <StatusIcon
                                                                            status={
                                                                                quote
                                                                                    .covers
                                                                                    .towingServices
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="flex justify-center py-3">
                                                                        <StatusIcon
                                                                            status={
                                                                                quote
                                                                                    .covers
                                                                                    .carReplacement
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="flex justify-center py-3">
                                                                        <StatusIcon
                                                                            status={
                                                                                quote
                                                                                    .covers
                                                                                    .roadsideAssistance
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="text-sm text-gray-900 text-center py-3">
                                                                        {
                                                                            quote
                                                                                .covers
                                                                                .geographicalExtension
                                                                        }
                                                                    </div>
                                                                    <div className="flex justify-center py-3">
                                                                        <StatusIcon
                                                                            status={
                                                                                quote
                                                                                    .covers
                                                                                    .unnamedDriver
                                                                            }
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
