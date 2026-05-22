import { useTranslation } from 'src/context/Language'
import Button from '../../../components/common/Button/Button'
import TextField from '../../../components/common/TextField/TextField'
import { VehicleImageCard } from './shared/VehicleImageCard'

type VehicleView = 'front' | 'right' | 'back' | 'left' | 'chassis'

export const VehicleImages = () => {
    const { t } = useTranslation()
    const url = 'https://aminy_comprehensivecar3681//.com'

    const views: Array<{ id: VehicleView; label: string; fillerImg: string }> =
        [
            {
                id: 'front',
                label: t('Front Side'),
                fillerImg: '/assets/images/img_vehicleFront.svg',
            },
            {
                id: 'right',
                label: t('Right Side'),
                fillerImg: '/assets/images/img_vehicleRight.svg',
            },
            {
                id: 'back',
                label: t('Back Side'),
                fillerImg: '/assets/images/img_vehicleBack.svg',
            },
            {
                id: 'left',
                label: t('Left Side'),
                fillerImg: '/assets/images/img_vehicleLeft.svg',
            },
            {
                id: 'chassis',
                label: t('Chassis No. (VIN)'),
                fillerImg: '/assets/images/img_vehicleChassisNo.svg',
            },
        ]

    return (
        <section className="bg-white border border-gray-200 rounded-lg shadow-sm py-6 px-4 md:px-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
                {t('Vehicle Images')}
            </h2>

            {/* Vehicle View Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                {views.map((view) => (
                    <VehicleImageCard
                        key={view.id}
                        label={view.label}
                        fillerImg={view.fillerImg}
                    />
                ))}
            </div>

            {/* Upload Instructions */}
            <div className="bg-indigo-50 rounded-lg p-4 flex items-start gap-3">
                {/* Info Icon */}
                <div className="shrink-0">
                    <img
                        src="/assets/images/icon_info.svg"
                        alt="Info"
                        className="w-6 h-6"
                    />
                </div>
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 mb-2">
                        {t('Want to upload images from your phone?')}
                    </p>
                    <p className="text-sm text-gray-700 mb-3">
                        {t(
                            'Open this same link in your mobile browser to easily capture and upload photos.'
                        )}
                    </p>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden">
                            <TextField
                                value={url}
                                readOnly
                                fullWidth={false}
                                containerClassName="flex-1 !gap-0"
                                inputClassName="border-0 !rounded-none text-sm py-2"
                            />
                            <Button
                                variant="outlined"
                                color="gray"
                                size="medium"
                                className="border-0 border-transparent rounded-none py-3"
                                onClick={() => {
                                    navigator.clipboard.writeText(url)
                                }}
                            >
                                {t('Copy')}
                            </Button>
                        </div>
                        {/* <Button
                            variant="outlined"
                            size="medium"
                            color="primary"
                        >
                            {t('Share Link')}
                        </Button> */}
                    </div>
                </div>
            </div>
        </section>
    )
}
