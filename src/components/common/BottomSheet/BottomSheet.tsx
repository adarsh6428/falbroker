import { useCallback, useEffect } from 'react'

export interface BottomSheetProps {
    isOpen: boolean
    onClose: () => void
    title?: string
    children: React.ReactNode
    maxHeight?: string
    showCloseButton?: boolean
}

const BottomSheet = ({
    isOpen,
    onClose,
    title,
    children,
    showCloseButton = true,
}: BottomSheetProps) => {
    // Handle escape key
    const handleEscape = useCallback(
        (event: KeyboardEvent) => {
            if (event.key === 'Escape' && isOpen) {
                onClose()
            }
        },
        [isOpen, onClose]
    )

    useEffect(() => {
        if (!isOpen) return

        const scrollY = window.scrollY

        document.body.style.position = 'fixed'
        document.body.style.top = `-${scrollY}px`
        document.body.style.width = '100%'

        document.addEventListener('keydown', handleEscape)

        return () => {
            document.body.style.position = ''
            document.body.style.top = ''
            document.body.style.width = ''

            window.scrollTo(0, scrollY)
            document.removeEventListener('keydown', handleEscape)
        }
    }, [isOpen, handleEscape])

    if (!isOpen) return null

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 z-[1002] transition-all duration-300 ease-in-out bg-black/30 backdrop-blur-sm cursor-pointer animate-fade-in"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Bottom Sheet */}
            <div
                className="fixed bottom-0 left-0 right-0 z-[1002] bg-white shadow-2xl overflow-hidden flex flex-col animate-slide-up rounded-t-2xl"
                // style={{
                //     height: maxHeight,
                // }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="bottom-sheet-title"
            >
                {/* Header */}
                {title && (
                    <div className="shrink-0  px-4 py-4">
                        <div className="flex items-center justify-between">
                            <h2
                                id="bottom-sheet-title"
                                className="text-lg font-semibold text-indigo-900"
                            >
                                {title}
                            </h2>
                            {showCloseButton && (
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                    aria-label="Close"
                                >
                                    <img
                                        src="/assets/icons/x-close.svg"
                                        alt="Close"
                                        className="w-5 h-5"
                                    />
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="flex-1 overflow-y-auto overscroll-contain p-4">
                    {children}
                </div>
            </div>

            {/* Custom animation styles */}
            <style>{`
                @keyframes slide-up {
                    from {
                        transform: translateY(100%);
                    }
                    to {
                        transform: translateY(0);
                    }
                }

                @keyframes fade-in {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }

                .animate-slide-up {
                    animation: slide-up 0.3s ease-out;
                }

                .animate-fade-in {
                    animation: fade-in 0.3s ease-out;
                }
            `}</style>
        </>
    )
}

export default BottomSheet
