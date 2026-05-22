import React from 'react'

export interface FloatingAction {
    id: string
    icon: string
    alt: string
    title: string
    onClick: () => void
    variant?: 'primary' | 'secondary'
}

interface FloatingActionIconsProps {
    actions: FloatingAction[]
    position?: 'right' | 'left'
    className?: string
}

const FloatingActionIcons: React.FC<FloatingActionIconsProps> = ({
    actions,
    position = 'right',
    className = '',
}) => {
    const positionClasses = {
        right: 'right-7.5 md:right-3.75',
        left: 'left-7.5 md:left-3.75',
    }

    return (
        <div
            className={`fixed ${positionClasses[position]} bottom-25 hidden md:flex flex-col gap-5 z-999 md:bottom-20 md:gap-3.75 ${className}`}
        >
            {actions.map((action) => {
                const isSecondary = action.variant === 'secondary'

                return (
                    <button
                        key={action.id}
                        className={`
                            ${isSecondary ? 'group' : ''}
                            w-12.5 h-12.5 rounded-lg border-2 border-primary
                            ${isSecondary ? 'bg-white hover:bg-primary' : 'bg-primary'}
                            flex items-center justify-center cursor-pointer
                            transition-all duration-300 ease-out p-0 hover:scale-110
                            md:w-11.25 md:h-11.25
                        `}
                        onClick={action.onClick}
                        title={action.title}
                    >
                        <img
                            src={action.icon}
                            alt={action.alt}
                            className={`
                                w-6 h-6 transition-all duration-300 ease-out
                                ${isSecondary ? 'group-hover:filter-[brightness(0)_invert(1)]' : 'filter-[brightness(0)_invert(1)]'}
                                md:w-[20px] md:h-[20px]
                            `}
                        />
                    </button>
                )
            })}
        </div>
    )
}

export default FloatingActionIcons
