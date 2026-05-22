import { useEffect, useState, type ReactNode } from 'react'

type Position = 'top' | 'right' | 'bottom' | 'left'

interface TooltipProps {
    content: ReactNode
    children: ReactNode
    position?: Position
    /** Show/hide the arrow */
    showArrow?: boolean
    /** Custom class for the tooltip container wrapper */
    containerClassName?: string
    /** Custom class for the trigger element */
    triggerClassName?: string
    /** Custom class for the tooltip box */
    tooltipClassName?: string
    /** Custom class for the content inside tooltip */
    contentClassName?: string
    /** Custom class for the arrow */
    arrowClassName?: string
    /** Delay before showing tooltip (ms), default: 0 */
    showDelay?: number
    /** Delay before unmounting tooltip after hide animation (ms), default: 300 */
    hideDelay?: number
    /** Disable the tooltip */
    disabled?: boolean
}

// Position-based classes for the tooltip box (base positioning only, no transforms)
const positionClasses: Record<Position, string> = {
    top: 'bottom-full left-1/2 mb-2',
    bottom: 'top-full left-1/2 mt-2',
    left: 'right-full top-1/2 mr-2',
    right: 'left-full top-1/2 ml-2',
}

// Position-based transform for hidden state (slides in from opposite direction)
const hiddenTransformClasses: Record<Position, string> = {
    top: '-translate-x-1/2 translate-y-3 scale-95 opacity-0',
    bottom: '-translate-x-1/2 -translate-y-3 scale-95 opacity-0',
    left: 'translate-x-3 -translate-y-1/2 scale-95 opacity-0',
    right: '-translate-x-3 -translate-y-1/2 scale-95 opacity-0',
}

// Position-based transform for visible state
const visibleTransformClasses: Record<Position, string> = {
    top: '-translate-x-1/2 translate-y-0 scale-100 opacity-80',
    bottom: '-translate-x-1/2 translate-y-0 scale-100 opacity-80',
    left: 'translate-x-0 -translate-y-1/2 scale-100 opacity-80',
    right: 'translate-x-0 -translate-y-1/2 scale-100 opacity-80',
}

// Arrow position classes
const arrowPositionClasses: Record<Position, string> = {
    top: 'top-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-b-transparent border-t-gray-800',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-t-transparent border-b-gray-800',
    left: 'left-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-r-transparent border-l-gray-800',
    right: 'right-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-l-transparent border-r-gray-800',
}

// Arrow border width classes based on position
const arrowBorderClasses: Record<Position, string> = {
    top: 'border-t-[6px] border-l-[6px] border-r-[6px] border-b-0',
    bottom: 'border-b-[6px] border-l-[6px] border-r-[6px] border-t-0',
    left: 'border-l-[6px] border-t-[6px] border-b-[6px] border-r-0',
    right: 'border-r-[6px] border-t-[6px] border-b-[6px] border-l-0',
}

export default function Tooltip({
    content,
    children,
    position = 'top',
    showArrow = true,
    containerClassName = '',
    triggerClassName = '',
    tooltipClassName = '',
    contentClassName = '',
    arrowClassName = '',
    showDelay = 0,
    hideDelay = 300,
    disabled = false,
}: TooltipProps) {
    const [isHovered, setIsHovered] = useState(false)
    const [shouldRender, setShouldRender] = useState(false)
    const [isVisible, setIsVisible] = useState(false)

    // Handle mounting/unmounting with delays for animation
    useEffect(() => {
        if (disabled) {
            setShouldRender(false)
            setIsVisible(false)
            return
        }

        let showTimer: ReturnType<typeof setTimeout>
        let hideTimer: ReturnType<typeof setTimeout>
        let visibilityTimer: ReturnType<typeof setTimeout>

        if (isHovered) {
            // Show: first render, then animate in
            showTimer = setTimeout(() => {
                setShouldRender(true)
                // Small delay to ensure element is rendered before animating
                visibilityTimer = setTimeout(() => {
                    setIsVisible(true)
                }, 10)
            }, showDelay)
        } else {
            // Hide: first animate out, then unmount
            setIsVisible(false)
            hideTimer = setTimeout(() => {
                setShouldRender(false)
            }, hideDelay)
        }

        return () => {
            clearTimeout(showTimer)
            clearTimeout(hideTimer)
            clearTimeout(visibilityTimer)
        }
    }, [isHovered, showDelay, hideDelay, disabled])

    return (
        <span
            className={`relative inline-flex items-center ${containerClassName}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <span
                className={`inline-flex items-center cursor-pointer ${triggerClassName}`}
            >
                {children}
            </span>

            {shouldRender && (
                <span
                    className={`absolute bg-gray-800 text-white px-2.5 py-1.5 rounded text-xs leading-normal whitespace-nowrap z-1000 pointer-events-none transition-all duration-300 ease-in-out ${positionClasses[position]} ${
                        isVisible
                            ? visibleTransformClasses[position]
                            : hiddenTransformClasses[position]
                    } ${tooltipClassName}`}
                    role="tooltip"
                >
                    <span className={`block ${contentClassName}`}>
                        {content}
                    </span>
                    {showArrow && (
                        <span
                            className={`absolute w-0 h-0 border-solid ${arrowPositionClasses[position]} ${arrowBorderClasses[position]} ${arrowClassName}`}
                        />
                    )}
                </span>
            )}
        </span>
    )
}
