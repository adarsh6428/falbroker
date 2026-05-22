import { useTranslation } from 'react-i18next'
import { steps } from '../QuotesListing/constants'
import GetCoveredForm from './GetCoveredForm'
import { StepCard } from './StepCard'

const GetCoveredSection = () => {
    const { t } = useTranslation()
    return (
        <div className="py-0 md:py-16 lg:py-28">
            {/* Wrapper with position relative for sticky context */}
            <div className="relative">
                {/* Floating form column - Desktop only */}
                <div className="hidden lg:block absolute inset-0 h-full w-full pointer-events-none z-10">
                    <div className="w-full max-w-7xl mx-auto h-full px-4 md:px-6 lg:px-14">
                        <div className="flex justify-end h-full">
                            <div className="w-[480px] xl:w-[520px] pointer-events-auto">
                                <div className="sticky top-4 pt-6 md:pt-10 mb-24">
                                    <GetCoveredForm />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content sections */}
                <div>
                    {/* Top Section */}
                    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-14">
                        {/* Content with padding for floating form on desktop */}
                        <div className="w-full lg:pe-[500px] xl:pe-[540px]">
                            {/* Top section content */}
                            <section
                                className="py-6 md:py-10 flex flex-col gap-4 md:gap-6 lg:gap-8"
                                id="get-covered-section"
                            >
                                <div className="flex flex-col justify-center items-start">
                                    <span
                                        className="
  font-poppins
  font-medium
  text-[24px] leading-8 tracking-normal
  md:text-[32px] md:leading-10 md:tracking-[-0.01em]
  lg:text-[40px] lg:leading-12 lg:tracking-[-0.02em]
  lg:text-center
  text-gradient-primary
"
                                    >
                                        {t('A journey')}
                                    </span>
                                    <span
                                        className="
  font-poppins
  font-medium
  text-[24px] leading-8 tracking-normal
  md:text-[32px] md:leading-10 md:tracking-[-0.01em]
  lg:text-[40px] lg:leading-12 lg:tracking-[-0.02em]
  text-indigo-900
"
                                    >
                                        {t('Powered by Technology.')}
                                    </span>
                                </div>
                                <div className="p-4 md:p-6 lg:p-8 bg-gray-50 rounded-lg md:rounded-xl lg:rounded-3xl flex flex-col gap-4 md:gap-6 lg:gap-8">
                                    {/* <div>
                                        <img
                                            src="/assets/images/leadership_icons.png"
                                            alt="leadership_icons"
                                        />
                                    </div> */}
                                    <div>
                                        <h3
                                            className="
  font-poppins
  font-semibold
  text-[16px] leading-6
  md:text-[22px] md:leading-7.5
  lg:text-[28px] lg:leading-9
  tracking-normal
  text-brand-900
"
                                        >
                                            {t('Personalised Coverage')}
                                        </h3>
                                        <p
                                            className="
  font-poppins
  font-normal
  text-[14px] leading-[20px]
  md:text-[17px] md:leading-6.25
  lg:text-[20px] lg:leading-7.5
  tracking-normal
  text-gray-600
"
                                        >
                                            {t(
                                                'New ride or renewal, get motor insurance personalised for your journey.'
                                            )}
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-[url('/assets/images/aminy_image.svg')] bg-no-repeat bg-cover bg-center relative h-33.25 rounded-lg md:h-45 md:rounded-[18px] lg:h-57.5 lg:rounded-2xl">
                                    <div className="absolute inset-0 bg-black opacity-50 rounded-lg md:rounded-[18px] lg:rounded-2xl " />

                                    <p
                                        className="absolute bottom-4 md:bottom-6 lg:bottom-8 left-4 md:left-6 lg:left-8 right-4 md:right-6 lg:right-8 font-poppins font-semibold text-[16px] leading-6 tracking-normal md:font-medium md:text-[22px] md:leading-7.5 lg:text-[28px] lg:leading-9 text-white
"
                                    >
                                        {t(
                                            'Find personalised motor insurance built for your journey.'
                                        )}
                                    </p>
                                </div>
                                <div className="flex flex-col-reverse gap-0 md:flex-row rounded-lg md:rounded-xl lg:rounded-2xl">
                                    <div className="p-4 md:px-4 md:py-10 lg:px-8 lg:py-13 flex-1 bg-indigo-50 rounded-b-lg md:rounded-l-xl lg:rounded-l-2xl">
                                        <h3
                                            className="
  font-poppins
  font-semibold
  text-[16px] leading-6 tracking-normal
  md:text-[22px] md:leading-7.5
  lg:text-[28px] lg:leading-9
  text-brand-900
"
                                        >
                                            {t('Easy Steps')}
                                        </h3>
                                        <p
                                            className="
  font-poppins
  font-normal
  text-[14px] leading-[20px] tracking-normal
  md:text-[17px] md:leading-6.25
  lg:text-[20px] lg:leading-7.5
  text-gray-600
"
                                        >
                                            {t(
                                                'Get insured in minutes with just your ID, date of birth, and vehicle number'
                                            )}
                                        </p>
                                    </div>
                                    <div className="w-full h-31.25 md:h-full lg:h-67 md:w-2/5">
                                        <img
                                            src="/assets/images/Home4.jpg"
                                            alt="home4"
                                            className="w-full h-full object-cover rounded-t-lg md:rounded-l-none md:rounded-r-lg lg:rounded-r-2xl"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Mobile form - only visible on mobile/tablet */}
                            <section className="lg:hidden mt-4">
                                <GetCoveredForm />
                            </section>
                        </div>
                    </div>

                    {/* Get Insured Fast section - Full Width */}
                    <div className="w-full mt-4 md:mt-6 lg:mt-8">
                        {/* Full width background section */}
                        <div className="w-full p-0 md:p-8 lg:p-16 bg-white">
                            <div className="max-w-7xl mx-auto rounded-xl md:rounded-[20px] lg:rounded-2xl relative w-full overflow-hidden">
                                {/* SITR Logo Watermark */}
                                <div className="absolute inset-0 pointer-events-none rounded-xl md:rounded-[20px] lg:rounded-2xl">
                                    <img
                                        src="/assets/images/getinsured-background.png"
                                        alt=""
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="px-6 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-14">
                                    {/* Content container with padding for form overlay on desktop */}
                                    <div className="relative mx-auto">
                                        <div className="w-full lg:pe-[520px] xl:pe-[560px]">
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
                                                        description={
                                                            step.description
                                                        }
                                                        isFirst={index === 0}
                                                        isLast={
                                                            index ===
                                                            steps.length - 1
                                                        }
                                                    />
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
        </div>
    )
}

export default GetCoveredSection
