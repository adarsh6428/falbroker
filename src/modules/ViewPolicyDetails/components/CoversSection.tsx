import React from 'react'
import { useTranslation } from 'react-i18next'
import { formatCurrency } from '../../../utils'
import type { CoverItem } from '../types'

interface CoversSectionProps {
    covers: CoverItem[]
}

export const CoversSection: React.FC<CoversSectionProps> = ({ covers }) => {
    const freeCovers = covers.filter((cover) => cover.value === 'FREE')
    const paidCovers = covers.filter((cover) => cover.value !== 'FREE')
    const { t } = useTranslation()

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Covers</h3>

            {/* FREE Covers */}
            {freeCovers.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    {freeCovers.map((cover) => (
                        <div
                            key={cover.id}
                            className="flex items-center justify-between"
                        >
                            <div className="flex items-center gap-2">
                                <img
                                    src="/assets/icons/green-check.svg"
                                    alt="free"
                                />
                                <span className="text-sm text-gray-700">
                                    {cover.label}
                                </span>
                            </div>
                            <span className="text-sm font-semibold text-primary">
                                {t('FREE')}
                            </span>
                        </div>
                    ))}
                </div>
            )}

            {/* Divider */}
            {freeCovers.length > 0 && paidCovers.length > 0 && (
                <div className="border-t border-gray-200 my-4"></div>
            )}

            {/* PAID Covers */}
            {paidCovers.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {paidCovers.map((cover) => (
                        <div
                            key={cover.id}
                            className="flex items-center justify-between"
                        >
                            <div className="flex items-center gap-2">
                                <img
                                    src="/assets/icons/blue-check.svg"
                                    alt="paid"
                                />
                                <span className="text-sm text-gray-700">
                                    {cover.label}
                                </span>
                            </div>
                            <span className="text-sm font-semibold text-gray-900">
                                {formatCurrency(cover.value as number)}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
