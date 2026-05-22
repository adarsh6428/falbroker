import clsx from 'clsx'

export type LoaderProps = {
    size?: 'sm' | 'md' | 'lg' | 'xl'
    variant?: 'spinner' | 'dots' | 'pulse'
    fullScreen?: boolean
    overlay?: boolean
    message?: string
    containerClassName?: string
}

/**
 * Loader component with multiple variants
 * @param size - Size of the loader (sm, md, lg, xl)
 * @param variant - Type of loader animation (spinner, dots, pulse)
 * @param fullScreen - Covers entire screen when true
 * @param overlay - Shows semi-transparent overlay background
 * @param message - Optional message to display below loader
 * @param containerClassName - Additional classes for the container
 */
export const Loader = ({
    size = 'md',
    variant = 'spinner',
    fullScreen = false,
    overlay = true,
    message,
    containerClassName,
}: LoaderProps) => {
    const sizeClasses = {
        sm: 'w-8 h-8',
        md: 'w-12 h-12',
        lg: 'w-16 h-16',
        xl: 'w-20 h-20',
    }

    const containerClasses = clsx(
        'flex flex-col items-center justify-center gap-4',
        fullScreen && 'fixed inset-0 z-50',
        overlay && fullScreen && 'bg-black/20',
        containerClassName
    )

    const renderLoader = () => {
        switch (variant) {
            case 'dots':
                return (
                    <div className="flex gap-2">
                        <div
                            className={`${sizeClasses[size]} bg-primary rounded-full animate-bounce`}
                        />
                        <div
                            className={`${sizeClasses[size]} bg-primary rounded-full animate-bounce`}
                            style={{ animationDelay: '0.1s' }}
                        />
                        <div
                            className={`${sizeClasses[size]} bg-primary rounded-full animate-bounce`}
                            style={{ animationDelay: '0.2s' }}
                        />
                    </div>
                )
            case 'pulse':
                return (
                    <div
                        className={`${sizeClasses[size]} bg-primary rounded-full animate-pulse`}
                    />
                )
            case 'spinner':
            default:
                return (
                    <div
                        className={`${sizeClasses[size]} border-4 border-primary/20 border-t-primary rounded-full animate-spin`}
                    />
                )
        }
    }

    return (
        <div className={containerClasses}>
            {renderLoader()}
            {message && (
                <p className="text-sm font-medium text-gray-700">{message}</p>
            )}
        </div>
    )
}

export default Loader
