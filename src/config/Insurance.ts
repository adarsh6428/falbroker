export interface FeatureItem {
    id: number | string
    step: string // step name
    icon: string
    title: string
    description: string
}

export const additionalDetails: FeatureItem[] = [
    {
        id: 1,
        step: 'POLICYHOLDER_DETAILS',
        icon: '/assets/icons/policyDetialIcon.svg',
        title: 'Policyholder Details',
        description:
            'In this section, you can check and edit the insured driver details.',
    },
    {
        id: 2,
        step: 'DRIVER_DETAILS',
        icon: '/assets/icons/policyDetialIcon.svg',
        title: 'Driver Details',
        description:
            'Here you can check, edit and add new additional driver details.',
    },
    {
        id: 3,
        step: 'VEHICLE_DETAILS',
        icon: '/assets/icons/policyDetialIcon.svg',
        title: 'Vehicle Details',
        description:
            'In this section, you will be able to check and edit the vehicle details.',
    },
]
