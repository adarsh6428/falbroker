import type { RouteConfig } from 'src/types/routeConfig'

export const routeConfigs: RouteConfig[] = [
    {
        routeKey: '/insurance-info',
        title: 'Are you sure?',
        message:
            "Dear user, we're sorry to see you leave. You're just one step away from generating your quotation. Hence, we kindly recommend continuing your journey. Else, you will lose the progress you've already made.",
        navigateRoute: '/',
    },
    {
        routeKey: '/quotes-listing',
        title: 'Are you sure?',
        message:
            "Dear user, you’re just one step away from securing your coverage. Hence, we kindly recommend continuing your journey. Else, you will lose the progress you've already made.",
        navigateRoute: '/',
    },
    {
        routeKey: '/quotation',
        title: 'Are you sure?',
        message:
            'Dear user, you’re just one step away from obtaining your coverage. If you leave now, you will be able to retrieve your selected and active quotation from your user profile on Log-In / Sign-Up to your account.',
        navigateRoute: '/',
    },
    {
        routeKey: '/about-us',
        title: 'Are you sure?',
        message:
            'Dear user, any information you may have entered will be lost if you exit the journey. We recommend continuing with your current journey.',
        navigateRoute: '/',
    },
    {
        routeKey: '/contact-us',
        title: 'Are you sure?',
        message:
            'Dear user, any information you may have entered will be lost if you exit the journey. We recommend continuing with your current journey.',
        navigateRoute: '/',
    },
]
