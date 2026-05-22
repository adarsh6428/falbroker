import { useTranslation } from 'react-i18next'
import Button from '../Button/Button'
import Modal from '../Modal/Modal'

export interface ExitJourneyModalProps {
    isOpen: boolean
    onClose: () => void
    onExit: () => void
    title?: string
    exitText?: string
    continueText?: string
    message?: string
}

const ExitJourneyModal = ({
    isOpen,
    onClose,
    onExit,
    title = 'Are you Sure ?',
    exitText = 'EXIT JOURNEY',
    continueText = 'CONTINUE JOURNEY',
    message,
}: ExitJourneyModalProps) => {
     const { t } = useTranslation()

    return (
        <Modal isOpen={isOpen} onClose={onClose} width="600px">
            <div className="flex flex-col p-6 items-start">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-6">
                    <img src="../../assets/images/FeaturedIcon.svg" />
                </div>

                <h2 className="text-base font-semibold text-gray-900 mb-1.5">
                    {t(title)}
                </h2>

                <p className="text-gray-600 text-sm font-normal leading-relaxed mb-6">
                    {t(message ?? "")}
                </p>

                <div className="flex gap-4 w-full justify-end">
                    <Button
                        variant="outlined"
                        color="gray"
                        onClick={onClose}
                        noHover
                        className="py-3 px-8 text-base! font-semibold shadow-sm"
                    >
                        {t(continueText)}
                    </Button>
                    <Button
                        color="danger"
                        onClick={onExit}
                        noHover
                        className="py-3 px-8 text-base! font-semibold shadow-sm"
                    >
                        {t(exitText)}
                    </Button>
                </div>
            </div>
        </Modal>
    )
}

export default ExitJourneyModal
