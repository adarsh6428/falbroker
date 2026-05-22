import React from 'react'
import Chip from '../../../components/common/Chip'
import { formatCurrency } from '../../../utils'

interface InsuranceInfoCardProps {
    insuranceType: string
    insuranceLogo?: string
    sumInsured: number
    repairMethod: string | undefined
    policyStartDate: string
}

export const InsuranceInfoCard: React.FC<InsuranceInfoCardProps> = ({
    insuranceType,
    insuranceLogo,
    sumInsured,
    repairMethod,
    policyStartDate,
}) => {
    return (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
                {/* Logo */}
                <div className="shrink-0">
                    {insuranceLogo ? (
                        <img
                            src={insuranceLogo}
                            alt="Insurance Logo"
                            className="h-12 w-auto"
                        />
                    ) : (
                        <div className="h-12 w-16 bg-gray-200 rounded flex items-center justify-center">
                            <span className="text-xs text-gray-400">LOGO</span>
                        </div>
                    )}
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 flex-1 w-full">
                    {insuranceType && (
                        <div>
                            <div className="text-xs text-gray-600 mb-1">
                                Insurance Type
                            </div>
                            <Chip
                                label={insuranceType}
                                className="border border-warning-200 bg-warning-50 text-warning-700"
                            />
                        </div>
                    )}
                    <div>
                        <div className="text-xs text-gray-600">Sum Insured</div>
                        <div className="font-semibold text-primary">
                            {formatCurrency(sumInsured)}
                        </div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-600">
                            Repair Method
                        </div>
                        <div className="font-semibold text-gray-900">
                            {repairMethod ?? '-'}
                        </div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-600">
                            Policy Start Date
                        </div>
                        <div className="font-semibold text-gray-900">
                            {policyStartDate}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
