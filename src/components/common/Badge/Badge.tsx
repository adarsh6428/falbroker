export type BadgeVariant = 'orange' | 'blue' | 'green' | 'gray'

export interface BadgeProps {
    children: React.ReactNode
    variant?: BadgeVariant
}

const Badge = ({ children, variant = 'gray' }: BadgeProps) => {
    return <span className={`badge badge-${variant}`}>{children}</span>
}

export default Badge
