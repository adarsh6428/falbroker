import type { VehicleMakeModel } from 'src/hooks/useInsuranceDetails'

export const getVehicleInfo = (
    vehicleInfo: VehicleMakeModel,
    appLang?: string
) => {
    if (!vehicleInfo) return ''

    const lang = appLang || 'ar'

    return lang === 'en'
        ? `${vehicleInfo.col_aminymakecode ?? ''} ${vehicleInfo.col_aminymodelcode ?? ''}`.trim()
        : `${vehicleInfo.col_aminymakecodearabic ?? ''} ${vehicleInfo.col_aminymodelcodearabic ?? ''}`.trim()
}
