import clsx from 'clsx'
import { useState } from 'react'

interface AccordionProps {
    title: string | React.ReactNode
    icon?: React.ReactNode
    children: React.ReactNode
    defaultOpen?: boolean
    className?: string
    headerClassName?: string
    contentClassName?: string
    iconClassName?: string
    titleClassName?: string
    chevronWrapperClassName?: string
    actionIcons?: React.ReactNode
    showDivider?: boolean
    dividerClassName?: string
}

const Accordion: React.FC<AccordionProps> = ({
    title,
    icon,
    children,
    defaultOpen = false,
    className = '',
    headerClassName = '',
    contentClassName = '',
    iconClassName = '',
    titleClassName = '',
    chevronWrapperClassName = '',
}) => {
    const [isOpen, setIsOpen] = useState(defaultOpen)

    return (
        <div
            className={clsx(
                'border border-gray-200 rounded transition-all duration-200',
                'hover:border-gray-300 hover:shadow-sm',
                className
            )}
        >
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={clsx(
                    'w-full flex items-center justify-between px-4 py-3',
                    'hover:bg-gray-50 transition-all duration-200',
                    'group',
                    headerClassName
                )}
                aria-expanded={isOpen}
            >
                <div className="flex-1 flex items-center gap-3">
                    {icon && (
                        <span
                            className={clsx(
                                'text-gray-500 shrink-0 transition-transform duration-200',
                                'group-hover:scale-110 group-hover:text-gray-700',
                                iconClassName
                            )}
                        >
                            {icon}
                        </span>
                    )}
                    {typeof title === 'string' ? (
                        <span
                            className={clsx(
                                titleClassName ||
                                    'text-sm font-medium text-gray-800',
                                'transition-colors duration-200 group-hover:text-gray-900'
                            )}
                        >
                            {title}
                        </span>
                    ) : (
                        // JSX / Component
                        <div
                            className={clsx(
                                'flex-1 transition-colors duration-200 group-hover:text-gray-900'
                            )}
                        >
                            {title}
                        </div>
                    )}
                </div>
                <div
                    className={clsx(
                        chevronWrapperClassName ||
                            'shrink-0 px-2 py-2 bg-gray-200 rounded-lg cursor-pointer transition-all duration-200 group-hover:bg-gray-300 group-hover:scale-105'
                    )}
                >
                    <svg
                        className={clsx(
                            'w-5 h-5 text-gray-500 transition-all duration-200 shrink-0',
                            'group-hover:text-gray-700',
                            {
                                'rotate-180': isOpen,
                            }
                        )}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </div>
            </button>
            <div
                className={clsx(
                    'grid transition-all duration-300 ease-in-out',
                    {
                        'grid-rows-[1fr]': isOpen,
                        'grid-rows-[0fr]': !isOpen,
                    }
                )}
            >
                <div
                    className={clsx('transition-all duration-300 ease-in-out', {
                        'overflow-visible': isOpen,
                        'overflow-hidden': !isOpen,
                    })}
                >
                    <div className={clsx('px-4 pb-4', contentClassName)}>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Accordion
