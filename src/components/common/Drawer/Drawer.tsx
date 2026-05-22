import { useCallback, useEffect } from 'react'

export interface DrawerProps {
    isOpen: boolean
    onClose: () => void
    header?: React.ReactNode
    children: React.ReactNode
    width?: string
    footer?: React.ReactNode
    headerClassName?: string
}

const Drawer = ({
    isOpen,
    onClose,
    header,
    children,
    width = '700px',
    footer,
    headerClassName,
}: DrawerProps) => {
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
        if (isOpen) {
            // Save current scroll position
            const scrollY = window.scrollY
            const scrollX = window.scrollX

            // Prevent body scroll when drawer is open
            document.body.style.position = 'fixed'
            document.body.style.top = `-${scrollY}px`
            document.body.style.left = `-${scrollX}px`
            document.body.style.right = '0'
            document.body.style.overflow = 'hidden'

            // Add escape key listener
            document.addEventListener('keydown', handleEscape)

            return () => {
                // Restore body scroll and position
                document.body.style.position = ''
                document.body.style.top = ''
                document.body.style.left = ''
                document.body.style.right = ''
                document.body.style.overflow = ''

                // Restore scroll position
                window.scrollTo(scrollX, scrollY)
                document.removeEventListener('keydown', handleEscape)
            }
        }
    }, [isOpen, handleEscape])

    if (!isOpen) return null

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 z-[1001] transition-all duration-300 ease-in-out backdrop-blur-sm cursor-pointer"
                style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                }}
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Drawer */}
            <div
                className="fixed top-0 right-0 bottom-0 z-[1002] bg-white shadow-2xl overflow-hidden flex flex-col animate-slide-in-right"
                style={{
                    width: 'min(100vw, ' + width + ')',
                    maxWidth: '100vw',
                }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="drawer-title"
            >
                {/* Header */}
                {header && (
                    <div className="shrink-0 border-b border-gray-200">
                        {typeof header === 'string' ? (
                            <div className="flex items-center justify-between px-6 py-4">
                                <h2
                                    id="drawer-title"
                                    className={` ${headerClassName ? headerClassName : 'text-lg font-semibold text-gray-800'}`}
                                >
                                    {header}
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                    aria-label="Close drawer"
                                >
                                    <svg
                                        className="w-5 h-5 text-gray-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                        ) : (
                            header
                        )}
                    </div>
                )}

                {/* Content */}
                <div className="flex-1 overflow-y-auto overscroll-contain scrollbar-hide">
                    {children}
                </div>

                {/* Footer */}
                {footer && <div className="shrink-0">{footer}</div>}
            </div>

            {/* Custom animation styles */}
            <style>{`
                @keyframes slide-in-right {
                    from {
                        transform: translateX(100%);
                    }
                    to {
                        transform: translateX(0);
                    }
                }

                .animate-slide-in-right {
                    animation: slide-in-right 0.3s ease-out;
                }

                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }

                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </>
    )
}

export default Drawer
