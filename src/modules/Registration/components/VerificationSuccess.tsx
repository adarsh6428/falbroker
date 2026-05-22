import React from 'react'
import Button from '../../../components/common/Button/Button'

interface VerificationSuccessProps {
    title: string
    description: string
    onContinue: () => void
    customerName?: string
}

interface PaymentSuccessProps {
    email: string
    onContinue: () => void
}

export const VerificationSuccess: React.FC<VerificationSuccessProps> = ({
    title,
    description,
    onContinue,
    customerName,
}) => {
    return (
        <div className="flex flex-col h-full p-8 anim-fade-in">
            <div className="flex-1 items-center text-center flex flex-col justify-center">
                <div className="relative mb-8 flex items-center justify-center">
                    <div className="absolute w-24 h-24 rounded-full border border-green-100 opacity-50 animate-pulse" />
                    <div className="absolute w-20 h-20 rounded-full border border-green-200 opacity-75 animate-ping-slow" />

                    <div className="relative w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-200">
                        {/* <img /> */}
                    </div>
                </div>

                <div className="space-y-3 mb-8">
                    <h2 className="text-2xl font-bold text-blue-900">
                        {title}
                        {customerName && (
                            <span className="block mt-1">{customerName}</span>
                        )}
                    </h2>
                    <p className="text-gray-500 text-sm mx-auto leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>

            <div className="w-full max-w-50 self-end">
                <Button
                    onClick={onContinue}
                    color="primary"
                    className="w-full rounded-lg!"
                >
                    Continue to Payment
                </Button>
            </div>
        </div>
    )
}

export const PaymentSuccess: React.FC<PaymentSuccessProps> = ({
    email = 'abc@gmail.com',
    onContinue,
}) => {
    return (
        <div className="flex flex-col p-8 anim-fade-in space-y-4">
            <h2 className="text-2xl font-bold text-indigo-900">
                Payment Successful! 🎉
            </h2>

            <p className="text-gray-600 text-sm">
                Your payment has been completed successfully.
                <br /> <br />
                We’ve sent an account activation link to your registered email
                address. Please check your inbox to activate your account and
                access your policy.
            </p>

            <div className="flex justify-between items-center border border-gray-200 bg-gray-50 p-3 rounded">
                <p className="">
                    Email ID: <span className="font-semibold">{email}</span>
                </p>
                <Button variant="text" className="bg-white rounded-2xl">
                    <img src="/assets/icons/edit-secondary.svg" />
                </Button>
            </div>

            <div className="grid grid-cols-4">
                <div className="flex flex-col gap-1">
                    <img
                        src=""
                        className="w-20 h-8 bg-gray-200 border-0 rounded"
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-gray-700">Policy Start Date</p>
                    <p className="font-sm font-semibold text-indigo-700">
                        12-Dec-2026
                    </p>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-gray-700">Sum Insured</p>
                    <p className="font-sm font-semibold text-indigo-700">
                        15000
                    </p>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-gray-700">Vehicle</p>
                    <p className="font-sm font-semibold text-indigo-700">
                        Lexus LX 2022
                    </p>
                </div>
            </div>

            <div className="w-full border-t border-gray-200 pt-4 flex flex-row justify-end">
                <Button
                    onClick={onContinue}
                    color="primary"
                    className="w-full max-w-50 rounded-lg! "
                >
                    Continue to Payment
                </Button>
            </div>
        </div>
    )
}
