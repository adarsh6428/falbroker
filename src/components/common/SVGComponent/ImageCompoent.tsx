import React, { type ReactNode } from 'react'

interface IconProps {
    src?: string
    path?: string
    paths?: string[]
    children?: ReactNode
    size?: number
    color?: string
    strokeWidth?: number
    viewBox?: string
    fill?: string
    className?: string
    alt?: string
}

const ImageCompoent: React.FC<IconProps> = ({
    src,
    path,
    paths,
    children,
    size = 24,
    color = 'currentColor',
    strokeWidth = 1.5,
    viewBox = '0 0 24 24',
    fill = 'none',
    className = '',
    alt = '',
}) => {
    if (src) {
        return (
            <img
                src={src}
                alt={alt}
                className={className}
                style={{ width: size, height: size }}
            />
        )
    }

    return (
        <svg
            width={size}
            height={size}
            viewBox={viewBox}
            fill={fill}
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {path && (
                <path
                    d={path}
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            )}
            {paths &&
                paths.map((d, i) => (
                    <path
                        key={i}
                        d={d}
                        stroke={color}
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                ))}
            {children}
        </svg>
    )
}

export default ImageCompoent
