interface PagePlaceholderProps {
    title: string
    description?: string
}

const PagePlaceholder = ({ title, description }: PagePlaceholderProps) => {
    return (
        <div className="page-container">
            <div
                style={{
                    backgroundColor: 'var(--white)',
                    padding: 'var(--spacing-3xl)',
                    borderRadius: 'var(--radius-lg)',
                    textAlign: 'center',
                }}
            >
                <h1
                    style={{
                        fontSize: 'var(--font-size-3xl)',
                        fontWeight: 'var(--font-weight-semibold)',
                        color: 'var(--text-primary)',
                        marginBottom: 'var(--spacing-md)',
                    }}
                >
                    {title}
                </h1>
                {description && (
                    <p
                        style={{
                            fontSize: 'var(--font-size-base)',
                            color: 'var(--text-secondary)',
                        }}
                    >
                        {description}
                    </p>
                )}
            </div>
        </div>
    )
}

export default PagePlaceholder
