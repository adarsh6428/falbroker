import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export interface ModalProps {
    isOpen: boolean
    onClose: () => void
    title?: string
    children: React.ReactNode
    width?: string
    maxWidth?: string
    modalTitleClass?: string
    isOutsideClickAllowed?: boolean
}

const Modal = ({
    isOpen,
    onClose,
    title,
    children,
    width = '600px',
    maxWidth = '90vw',
    modalTitleClass,
    isOutsideClickAllowed = true,
}: ModalProps) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }

        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }
        if (isOutsideClickAllowed) {
            document.addEventListener('keydown', handleEscape)
        }
        return () => document.removeEventListener('keydown', handleEscape)
    }, [isOpen, onClose])

    if (!isOpen) return null

    if (typeof document === 'undefined') return null

    const modalContent = (
        <>
            {/* Overlay with centered modal container */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-1000 flex items-end md:items-center justify-center p-0 md:p-4"
                onClick={() => {
                    if (isOutsideClickAllowed) {
                        onClose()
                    }
                }}
            >
                {/* Modal */}
                <div
                    className={`bg-white rounded-b-0 md:rounded-xl shadow-2xl max-h-[90vh] flex flex-col relative md:w-[${width}] max-w-[${maxWidth}] `}
                    // style={{ width, maxWidth }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {title ? (
                        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-200">
                            <h2
                                className={`text-lg font-semibold text-gray-900 m-0 ${modalTitleClass || ''}`}
                            >
                                {title}
                            </h2>
                            <button
                                className="bg-transparent border-none p-1 cursor-pointer text-gray-500 hover:text-gray-900 transition-colors flex items-center justify-center"
                                onClick={onClose}
                                aria-label="Close"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="w-5 h-5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    ) : (
                        <button
                            className="absolute top-4 right-4 z-10 bg-transparent border-none p-1 cursor-pointer text-gray-500 hover:text-gray-900 transition-colors flex items-center justify-center"
                            onClick={onClose}
                            aria-label="Close"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    )}
                    <div className="p-0 overflow-y-auto flex-1 m-3 md:m-4 lg:m-6">
                        {children}
                    </div>
                </div>
            </div>
        </>
    )

    return createPortal(modalContent, document.body)
}

export default Modal
