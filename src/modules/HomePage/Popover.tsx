import type { Dispatch, SetStateAction } from 'react'
import { useTranslation } from 'react-i18next'
import Modal from 'src/components/common/Modal'
import { InfoCircle } from './GetCoveredForm'

export interface PopoverProps {
    title: string
    description: string
    setPopovertype: Dispatch<SetStateAction<string | null>>
}

const Popover = ({ title, description, setPopovertype }: PopoverProps) => {
    const { t } = useTranslation()
    const imageConfig: Record<string, string> = {
        'National ID No.': '/assets/images/national_id.png',
        'Sequence No.': '/assets/images/sequence_no.png',
        'Customs No.': '/assets/images/custom_no.png',
    }
    return (
        <Modal
            onClose={() => setPopovertype(null)}
            isOpen
            title={t(title)}
            width="760px"
            modalTitleClass="!text-indigo-900"
        >
            <div className="flex flex-col gap-4 md:gap-6 lg:gap-8">
                <div className="flex flex-row gap-2 md:gap-3 lg:gap-4 p-2 md:p-3 lg:p-4 rounded lg:rounded-lg border border-gray-300 shadow-[0px_1px_2px_0px_#0A0D120D]">
                    <div className="p-2 lg:p-3 rounded-sm lg:rounded border border-gray-300 w-fit h-fit">
                        <InfoCircle stroke="#0071FF" />
                    </div>
                    <p
                        className="
      font-poppins font-normal
      text-[14px] leading-[20px]
      md:text-[16px] md:leading-6
      lg:text-[18px] lg:leading-7
      gray-700
    "
                    >
                        {t(description)}
                    </p>
                </div>
                <div className="background-gradient-primary px-4 py-2 md:px-8.5 md:py-4 lg:px-10.5 lg:py-6 rounded md:rounded-lg lg:rounded-xl">
                    <img src={imageConfig[title] ?? ''} alt={title} />
                </div>
            </div>
        </Modal>
    )
}

export default Popover
