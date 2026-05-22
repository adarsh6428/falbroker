import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import { JourneyStore } from 'src/store/JourneyStore'
import type { SubmitQuoteResult } from '../QuotesListing/hooks/useSubmitQuote'
import type { QuoteData } from '../QuotesListing/types'
import { OTPVerificationModal } from '../Registration/components/OTPVerificationModal'
import { InsureButton } from './components/InsureButton'
import { OwnerDetails } from './components/OwnerDetails'
import { PlanSummary } from './components/PlanSummary'
import { QuotationDetails } from './components/QuotationDetails'
import { VehicleImages } from './components/VehicleImages'
import type { AdjustedPricing } from './context/QuotationContext'
import { QuotationProvider } from './context/QuotationContext'
import { quotationFormSchema } from './schemas/quotationSchema'

interface LocationState {
    suqdResponse: SubmitQuoteResult | null
    quoteData: QuoteData | null
    selectedCoverIds: string[]
    adjustedPricing: AdjustedPricing | null
}

export const QuotationPage = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { journeyData } = JourneyStore()
    const [isOTPModalOpen, setIsOTPModalOpen] = useState(false)

    // Get data from navigation state
    const state = location.state as LocationState | null

    // Redirect if no data available
    if (!state || !state.quoteData) {
        // Navigate back to quotes listing
        if (typeof window !== 'undefined') {
            setTimeout(() => navigate('/quotes-listing'), 0)
        }
    }

    const methods = useForm({
        resolver: zodResolver(quotationFormSchema),
        defaultValues: {
            email: '',
            phone: '',
            countryCode: '',
            termsAgreed: false,
            vehicleImages: {
                front: null,
                right: null,
                back: null,
                left: null,
                chassis: null,
            },
        },
    })

    const handleSubmit = methods.handleSubmit(async (data) => {
        try {
            console.log('Quotation Form Data:', data)
            // Open OTP modal for verification
            setIsOTPModalOpen(true)
        } catch (error) {
            console.error('Form submission error:', error)
        }
    })

    // If no state, show loading or return null (will redirect)
    if (!state || !state.quoteData) {
        return null
    }

    return (
        <QuotationProvider
            value={{
                suqdResponse: state.suqdResponse,
                quoteData: state.quoteData,
                selectedCoverIds: state.selectedCoverIds || [],
                adjustedPricing: state.adjustedPricing,
            }}
        >
            <FormProvider {...methods}>
                <form
                    onSubmit={handleSubmit}
                    className="bg-brand-body py-8 pb-0 md:pb-30"
                >
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 space-y-6">
                                <QuotationDetails />
                                <OwnerDetails />
                                <VehicleImages />
                            </div>

                            <div className="lg:col-span-1 space-y-6">
                                <PlanSummary />
                            </div>
                        </div>
                    </div>

                    {/* Fixed Bottom Action */}
                    <InsureButton />
                </form>
            </FormProvider>

            {/* OTP Verification Modal */}
            {isOTPModalOpen && (
                <OTPVerificationModal
                    onClose={() => setIsOTPModalOpen(false)}
                    vehicleData={journeyData.vehicleInfo}
                />
            )}
        </QuotationProvider>
    )
}
