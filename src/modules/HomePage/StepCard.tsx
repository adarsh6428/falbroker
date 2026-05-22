import { useTranslation } from 'react-i18next'

interface StepCardProps {
    stepNumber?: number
    title: string
    description: string
    isFirst?: boolean
    isLast?: boolean
    className?: string
}

export function StepCard({
    title,
    description,
    isFirst = false,
    isLast = false,
    className,
}: StepCardProps) {
    const { t } = useTranslation()

    return (
        <div className={`flex w-full gap-3 max-w-142 ${className}`}>
            {/* Timeline Connector */}
            <div
                className={`flex flex-col items-center w-6 md:w-8 lg:w-10 shrink-0 ${isFirst ? 'pt-4 md:pt-6 lg:pt-8' : ''}`}
            >
                {!isFirst && (
                    <div className="min-h-4 md:min-h-6 lg:min-h-8 w-0.5 bg-[repeating-linear-gradient(to_bottom,#54A0FF_0px,#54A0FF_4px,transparent_4px,transparent_8px)]" />
                )}

                {/* Blue dot indicator  */}
                <div className="p-1 md:p-2 lg:p-2.5 rounded-full bg-white">
                    <div className="w-2.5 h-2.5 md:w-4 md:h-4 lg:w-5 lg:h-5 shrink-0 rounded-full bg-brand-300"></div>
                </div>

                {/* Dashed vertical line connecting to next step */}
                {!isLast && (
                    <div className="min-h-15 md:min-h-17.5 lg:min-h-20 w-0.5 flex-1 bg-[repeating-linear-gradient(to_bottom,#54A0FF_0px,#54A0FF_4px,transparent_4px,transparent_8px)]" />
                )}
            </div>

            {/* Card Content */}
            <div
                className={`flex-1 bg-white p-4 md:p-6 lg:p-8 rounded-md md:rounded-lg lg:rounded-xl shadow-[0px_2px_12px_rgba(0,0,0,0.06)] ${isLast ? '0' : 'mb-3.5 md:mb-6 lg:mb-8'}`}
            >
                <p className="font-poppins  md:text-xl lg:text-[28px] font-medium text-base md:font-semibold text-brand-900 mb-1 md:mb-2 lg:mb-3">
                    {t(title)}
                </p>

                <p className="font-poppins text-sm md:text-base lg:text-xl font-normal text-gray-500">
                    {t(description)}
                </p>
            </div>
        </div>
    )
}
