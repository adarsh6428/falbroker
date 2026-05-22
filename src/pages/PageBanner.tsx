import { Link } from 'react-router-dom'

type PageHeaderProps = {
    title: string
    subtitle?: string
    children?: React.ReactNode
}

export default function PageBanner({
    title,
    subtitle,
    children,
}: PageHeaderProps) {
    return (
        <div className="w-full p-6 md:p-16 bg-[url('/assets/images/common-bg-header.svg')] bg-cover bg-center">
            <div className="rounded-2xl bg-white px-4 py-16 shadow-md relative">
                <div className="container">
                    <div className="absolute top-6 left-6 md:top-16 md:left-16">
                        <Link
                            to="/"
                            className="flex items-center gap-2 text-xs xl:text-sm  font-semibold text-gray-600 hover:text-gray-800"
                        >
                            <img
                                src="/assets/icons/back-button.svg"
                                alt="Back"
                                className="h-4 w-4"
                            />
                            Back To Home
                        </Link>
                    </div>

                    {/* Title Section */}
                    <div className="text-center">
                        <h1 className=" text-xl lg:text-2xl xl:text-4xl  font-semibold text-indigo-900 mb-4">
                            {title}
                        </h1>
                        {subtitle && (
                            <p className="mt-4 text-xs xl:text-lg text-gray-500 font-normal">
                                {subtitle}
                            </p>
                        )}
                    </div>
                    {/* Dynamic Section */}
                    {children && <div className="mt-10">{children}</div>}
                </div>
            </div>
        </div>
    )
}
