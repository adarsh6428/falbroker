import { useTranslation } from 'react-i18next'
import { StepCard } from './StepCard'

const steps = [
    {
        title: 'Your identity is verified in seconds',
        description: "Enter your ID or Iqama number, and we'll handle the rest",
    },
    {
        title: 'Verify Vehicle Details',
        description:
            "We'll fetch your car details automatically-no manual entry needed",
    },
    {
        title: 'Compare & Choose',
        description:
            'Compare & Choose Your Policy-prices, benefits, and coverage in one place',
    },
    {
        title: 'Pay Securely',
        description: 'Secure payment, peace of mind!',
    },
]

export function GetInsuredSection() {
    const { t } = useTranslation()

    return (
        <div className="p-0 md:p-8 lg:p-16 bg-white">
            <section
                className="max-w-7xl mx-auto rounded-xl md:rounded-[20px] lg:rounded-2xl relative w-full 
  overflow-hidden"
            >
                {/* SITR Logo Watermark - positioned on right side, hidden on mobile */}
                <div className="absolute inset-0 pointer-events-none rounded-xl md:rounded-[20px] lg:rounded-2xl">
                    <img
                        src="/assets/images/getinsured-background.png"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="px-6 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-14">
                    {/* Content container */}
                    <div className="relative mx-auto">
                        <div className="w-full">
                            <div
                                className={
                                    'flex flex-wrap items-center gap-2 md:gap-3 mb-6 md:mb-8'
                                }
                            >
                                <h2 className="font-poppins text-indigo-900 font-medium text-[24px] leading-8 tracking-normal md:text-[32px] md:leading-10 md:tracking-[-0.01em] lg:text-[40px] lg:leading-12 lg:tracking-[-0.02em]">
                                    {t('Get Insured')}
                                </h2>
                                <span className="font-poppins font-medium text-[24px] leading-8 tracking-normal md:text-[32px] md:leading-10 md:tracking-[-0.01em] lg:text-[40px] lg:leading-12 lg:tracking-[-0.02em] text-gradient-primary">
                                    {t('Fast')}
                                </span>
                            </div>

                            {/* Steps with Vertical Timeline */}
                            <div className="flex flex-col">
                                {steps.map((step, index) => (
                                    <StepCard
                                        key={index}
                                        stepNumber={index + 1}
                                        title={step.title}
                                        description={step.description}
                                        isFirst={index === 0}
                                        isLast={index === steps.length - 1}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
