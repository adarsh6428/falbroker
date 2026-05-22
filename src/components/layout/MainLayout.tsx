import React, { useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet, useLocation } from 'react-router-dom'
import MainFooter from '../../modules/MainFooter'
import MainHeader from '../../modules/MainHeader'
import { GlobalStore } from '../../store/GlobalStore'
import { useLoaderStore } from '../../store/loaderStore'
import { Loader } from '../common/Loader'
import FloatingActionIcons, {
    type FloatingAction,
} from '../shared/FloatingActionIcons'

interface MainLayoutProps {
    hideFooterPaths?: string[]
}

const MainLayout: React.FC<MainLayoutProps> = () => {
    const hideFooterPaths = ['/insurance-info', '/quotation', '/quotes-listing']

    const location = useLocation()
    const { i18n } = useTranslation()
    const { SystemStorage } = GlobalStore()
    const isLoading = useLoaderStore((state) => state.isLoading)

    const shouldHideFooter = hideFooterPaths.includes(location.pathname)

    // Load stored language on mount
    useLayoutEffect(() => {
        const storedLanguage = SystemStorage?.APP_LANG as string | undefined
        if (storedLanguage && storedLanguage !== i18n.language) {
            i18n.changeLanguage(storedLanguage)
        }
    }, [SystemStorage?.APP_LANG, i18n])

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0 })
    }, [location.pathname, location.search, location.hash])

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const floatingActions: FloatingAction[] = [
        {
            id: 'scroll-to-top',
            icon: '/assets/icons/arrow-up.svg',
            alt: 'Scroll to top',
            title: 'Scroll to top',
            onClick: scrollToTop,
            variant: 'secondary',
        },
        {
            id: 'message',
            icon: '/assets/icons/message-text-square.svg',
            alt: 'Message',
            title: 'Message',
            onClick: () => {
                // TODO: Implement message functionality
            },
            variant: 'primary',
        },
    ]

    return (
        <div className="main-layout min-h-screen flex flex-col">
            {/* Global Loader */}
            {isLoading && <Loader fullScreen overlay message="Loading..." />}

            {/* Main content */}
            <div className="main-layout-content flex-1 flex flex-col">
                <MainHeader />
                <main className="flex-1">
                    <Outlet />
                </main>
                {!shouldHideFooter && <MainFooter />}
            </div>

            {/* Floating Action Icons */}
            {!shouldHideFooter && (
                <FloatingActionIcons actions={floatingActions} />
            )}
        </div>
    )
}

export default MainLayout
