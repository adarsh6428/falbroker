import { zodResolver } from '@hookform/resolvers/zod'
import { addDays, addYears } from 'date-fns'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { DateField } from 'src/components/common/DateField/DateField'
import { LicensePlateDisplay } from 'src/components/shared/LicensePlateInput'
import type { Language } from 'src/context/Language'
import {
    useInsuranceDetails,
    type VehicleMakeModel,
} from 'src/hooks/useInsuranceDetails'
import { GlobalStore } from 'src/store/GlobalStore'
import { JourneyStore } from 'src/store/JourneyStore'
import { formatDate } from 'src/utils/formatDate'
import { getDriverFullName, type PersonInfo } from 'src/utils/getDriverFullName'
import { getVehicleInfo } from 'src/utils/getVehicleInfo'
import { z } from 'zod'
import ActionButtons from '../../components/common/ActionButtons'
import Button from '../../components/common/Button'
import Drawer from '../../components/common/Drawer'
import ImageCompoent from '../../components/common/SVGComponent/ImageCompoent'
import { TextField } from '../../components/common/TextField'
import { additionalDetails } from '../../config/Insurance'
import AdditionalDetails from './AdditionalDetails'
import { CurrencySlider } from './CurrencySlider'

const VehicleTabs: string[] = ['existing', 'transform']

function InsuranceInfo() {
    const { t } = useTranslation()

    const insuranceSchema = useMemo(() => {
        return z
            .object({
                insuranceExpiryDate: z
                    .date({
                        message: t('Insurance expiry date is required'),
                    })
                    .nullable()
                    .refine((val) => val !== null, {
                        message: t('Insurance expiry date is required'),
                    }),
                insuranceStartDate: z
                    .date({
                        message: t('Insurance start date is required'),
                    })
                    .nullable()
                    .refine((val) => val !== null, {
                        message: t('Insurance start date is required'),
                    })
                    .refine(
                        (date) => {
                            if (!date) return true
                            const today = new Date()
                            today.setHours(0, 0, 0, 0)
                            return date >= today
                        },
                        {
                            message: t('Start date cannot be in the past'),
                        }
                    ),
                vehicleValue: z
                    .number()
                    .min(10000, t('Vehicle value is required')),
                trailerValue: z.number().optional(),
            })
            .superRefine((data, ctx) => {
                if (data.insuranceExpiryDate && data.insuranceStartDate) {
                    if (data.insuranceStartDate < data.insuranceExpiryDate) {
                        ctx.addIssue({
                            code: z.ZodIssueCode.custom,
                            message: t(
                                'Start date must be after or equal to expiry date'
                            ),
                            path: ['insuranceStartDate'],
                        })
                    }
                }
            })
    }, [t])

    type InsuranceFormData = {
        insuranceExpiryDate: Date | null
        insuranceStartDate: Date | null
        vehicleValue: number
        trailerValue?: number
    }

    const [openDrawer, setOpenDrawer] = useState(false)
    const [tabName, setTabName] = useState(0)
    const { journeyData, updateJourney } = JourneyStore()

    // Get mutations from hook
    const { vehicleMakeModelMutation, NCDEligibility } = useInsuranceDetails()

    const { SystemStorage } = GlobalStore()
    const personInfo = journeyData?.personBasicInfo as
        | {
              firstName?: string
              fatherName?: string
              familyName?: string
              firstNameT?: string
              fatherNameT?: string
              familyNameT?: string
          }
        | undefined
    interface TVehicleInfo {
        makeCode?: string
        modelCode?: string
        plateText1?: string
        plateText2?: string
        plateText3?: string
    }

    const vehicleInfo = journeyData.vehicleInfo as TVehicleInfo | undefined

    const DriverFullName = getDriverFullName(
        personInfo as PersonInfo,
        SystemStorage.APP_LANG as Language | undefined
    )

    const NumberPlate = useMemo(
        () =>
            [
                vehicleInfo?.plateText1,
                vehicleInfo?.plateText2,
                vehicleInfo?.plateText3,
            ]
                .filter(Boolean)
                .join(''),
        [vehicleInfo]
    )

    const {
        control,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
        trigger,
    } = useForm<InsuranceFormData>({
        resolver: zodResolver(insuranceSchema),
        defaultValues: {
            insuranceExpiryDate: null,
            insuranceStartDate: null,
            vehicleValue: 0,
            trailerValue: undefined,
        },
        criteriaMode: 'firstError',
        mode: 'onChange',
    })
    const allValues = watch()
    const navigate = useNavigate()
    const onSubmit = (data: InsuranceFormData) => {
        console.log('Form submitted:', data)
        // Navigate to quotes page
        navigate('/quotes-listing')
    }

    const handleDrawerOpen = (e: any) => {
        setTabName(e.id - 1)
        setOpenDrawer(true)
    }
    const handleDrawerClose = () => {
        setOpenDrawer(false)
    }

    const fetchAndFilterData = useCallback(async () => {
        try {
            const vehicleMakeModelData =
                await vehicleMakeModelMutation.mutateAsync()

            const filterVehicleData = vehicleMakeModelData.filter(
                (vehicle: VehicleMakeModel) =>
                    vehicle.col_elmmakecode === vehicleInfo?.makeCode &&
                    vehicle.col_elmmodelcode === vehicleInfo?.modelCode
            )
            if (filterVehicleData.length > 0) {
                updateJourney({
                    vehicleMakeModelData: filterVehicleData[0],
                    NumberPlate: NumberPlate,
                })
            }
        } catch (error) {
            console.error('Failed to fetch vehicle make/model:', error)
        }
    }, [])

    const handleFetchNCDEligibility = useCallback(async () => {
        if (journeyData?.NCDFreeYears) return

        try {
            const response = await NCDEligibility.mutateAsync({
                personId: (journeyData?.NationalID as string) || '',
                vehicleIdentifier: VehicleTabs.includes(
                    journeyData?.VehicleSelctedTab as string
                )
                    ? 1
                    : 2,
                vehicleId: (journeyData?.sequenceNo ||
                    journeyData?.customNumber ||
                    '') as string,
            })

            // Try both property names to be safe
            const ncdValue =
                response?.moduleformfielddata?.[0]?.fieldapidetails
                    ?.apiresponsevalueobj
            if (ncdValue !== undefined) {
                updateJourney({
                    NCDFreeYears: ncdValue,
                })
            }
        } catch (error) {
            console.error(
                '[InsuranceInfo] Failed to fetch NCD eligibility:',
                error
            )
        }
    }, [])

    useEffect(() => {
        if (journeyData) {
            if (journeyData.insuranceExpiryDate) {
                setValue(
                    'insuranceExpiryDate',
                    new Date(journeyData.insuranceExpiryDate as string)
                )
            }
            if (journeyData.insuranceStartDate) {
                setValue(
                    'insuranceStartDate',
                    new Date(journeyData.insuranceStartDate as string)
                )
            }
            if (journeyData.vehicleValue) {
                setValue('vehicleValue', journeyData.vehicleValue as number)
            }
            if (journeyData.trailerValue) {
                setValue('trailerValue', journeyData.trailerValue as number)
            }
        }
    }, [])

    useEffect(() => {
        fetchAndFilterData()
        handleFetchNCDEligibility()
    }, [])

    return (
        <>
            <div className="h-screen grid grid-cols-1 md:grid-cols-12">
                <div className="relative col-span-1 md:col-span-3 bg-blue-100 flex items-center justify-center px-3 py-2 min-h-75 md:h-full">
                    <img
                        src="/assets/Pattern.svg"
                        alt=""
                        className="absolute bottom-0 left-0 w-full h-full object-cover opacity-50 pointer-events-none"
                    />
                    <div className="relative w-full md:w-[180px] md:h-[230px] lg:w-[230px] lg:h-[250px] bg-white rounded-xl shadow-xl px-2 flex flex-col justify-around items-center">
                        <img
                            src={
                                journeyData.vehicleMakeModelData
                                    ? `/assets/make/${(journeyData.vehicleMakeModelData as VehicleMakeModel).col_elmmakecode}.svg`
                                    : '/assets/Lexus.svg'
                            }
                            alt=""
                            className="h-25 md:h-20 w-auto object-contain"
                            onError={(e) => {
                                ;(e.target as HTMLImageElement).src =
                                    '/assets/Lexus.svg'
                            }}
                        />
                        <p className="text-2xl font-semibold text-base-black py-3 lg:py-1">
                            {getVehicleInfo(
                                journeyData?.vehicleMakeModelData as VehicleMakeModel,
                                SystemStorage.APP_LANG as string | undefined
                            )}
                        </p>
                    </div>
                </div>
                <div className="col-span-1 md:col-span-9 bg-white flex flex-col h-full">
                    <div className="flex-1 overflow-y-auto p-4 lg:p-8">
                        <div className="px-2 py-1 lg:pr-6">
                            <div className="flex justify-between w-full items-center flex-wrap md:flex-nowrap gap-4">
                                <div className="flex flex-col gap-1">
                                    <p className="text-gray-600 text-sm lg:text-xl font-bold capitalize">
                                        {t('Welcome, ')}
                                        {DriverFullName}
                                    </p>
                                    <p className="text-secondary-900 text-lg lg:text-3xl font-bold">
                                        {t('Let’s Get Your Vehicle Covered!')}
                                    </p>
                                </div>
                                <LicensePlateDisplay
                                    number={
                                        journeyData?.vehicleInfo
                                            ?.plateNumber as string
                                    }
                                    letters={NumberPlate}
                                    badgeImage="/assets/numbperplate/NumberPlate_gray.png"
                                    size="sm"
                                />
                            </div>
                        </div>
                        <p className="text-gray-500 text-base font-normal mt-2">
                            {t(
                                'We’ve auto-fetched your personal and vehicle details to speed things up. Please review and confirm the information below.'
                            )}
                        </p>
                        <div className="w-full bg-gray-100 py-2 px-2 rounded mt-4 border border-gray-200 flex items-center justify-between">
                            <div className="flex items-center gap-2 md:flex-nowrap flex-wrap">
                                <img
                                    src="assets/national_idpin 1.svg"
                                    alt=""
                                    className="w-5 h-5 object-contain shrink-0"
                                />
                                <div className="flex gap-1 items-center whitespace-nowrap">
                                    <p className="text-gray-600 text-base font-normal">
                                        {t('National ID / Iqama No.')}
                                    </p>
                                    <p className="text-gray-700 text-lg font-semibold">
                                        {(journeyData?.NationalID as string) ||
                                            ''}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 border border-gray-200 px-2 py-4 mt-2 lg:mt-4 rounded">
                            <div>
                                <Controller
                                    name="insuranceExpiryDate"
                                    control={control}
                                    render={({ field }) => (
                                        <DateField
                                            className="w-full"
                                            label={t(
                                                'Current Insurance Expiry Date'
                                            )}
                                            required
                                            pickerType="date"
                                            value={field.value}
                                            placeholder={t('DD/MM/YYYY')}
                                            onChange={(date: Date) => {
                                                field.onChange(date)
                                                if (date) {
                                                    setValue(
                                                        'insuranceStartDate',
                                                        addDays(
                                                            addYears(date, 1),
                                                            1
                                                        ),
                                                        { shouldValidate: true }
                                                    )
                                                }
                                            }}
                                        />
                                    )}
                                />
                                {errors.insuranceExpiryDate && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.insuranceExpiryDate.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <Controller
                                    name="insuranceStartDate"
                                    control={control}
                                    render={({ field }) => (
                                        <DateField
                                            className="w-full"
                                            label={t(
                                                'New Insurance Start Date'
                                            )}
                                            required
                                            placeholder={t('DD/MM/YYYY')}
                                            pickerType="date"
                                            value={field.value}
                                            onChange={field.onChange}
                                            disabled={true}
                                        />
                                    )}
                                />
                            </div>
                        </div>
                        <div className="border border-gray-200 px-4 py-4 mt-2 lg:mt-4 rounded">
                            <Controller
                                name="vehicleValue"
                                control={control}
                                render={({ field }) => (
                                    <CurrencySlider
                                        label={t('Vehicle Value')}
                                        description={t(
                                            'Based on the current Market Value, propose the Sum Insured of your vehicle.'
                                        )}
                                        value={field.value}
                                        onChange={field.onChange}
                                        min={10000}
                                        max={500000}
                                        step={1000}
                                        currency="SAR"
                                        required
                                    />
                                )}
                            />
                            {errors.vehicleValue && (
                                <p className="text-red-500 text-xs mt-1 text-right">
                                    {errors.vehicleValue.message}
                                </p>
                            )}
                            <div>
                                <Controller
                                    name="trailerValue"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            label={t(
                                                'Trailer Value (If Attached)'
                                            )}
                                            className="w-full lg:w-100"
                                            value={field.value}
                                            onChange={(e) => {
                                                const val =
                                                    e.target.value.replace(
                                                        /,/g,
                                                        ''
                                                    )
                                                field.onChange(
                                                    val === ''
                                                        ? undefined
                                                        : Number(val)
                                                )
                                            }}
                                            isAmount
                                        />
                                    )}
                                />
                                {errors.trailerValue && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.trailerValue.message}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="border border-gray-200 px-4 py-4 mt-2 lg:mt-4 rounded">
                            <p className="text-sm font-semibold text-gray-800">
                                {t('Additional Details')}
                            </p>
                            <p className="text-sm font-normal text-gray-500 mt-1">
                                {t(
                                    'Please ensure you review the Additional Details for important information related to your motor insurance.'
                                )}
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                {additionalDetails.map((details, index) => (
                                    <div
                                        key={details.id || index}
                                        className="flex justify-between items-center"
                                    >
                                        <div className="border border-gray-200 px-2 py-2 rounded w-full">
                                            <div className="flex justify-between items-center gap-4">
                                                <div className="flex items-center gap-2">
                                                    <ImageCompoent
                                                        src={details?.icon}
                                                        className="w-16 h-16 object-contain"
                                                        alt="policydetails"
                                                    />
                                                    <p className="text-sm font-semibold text-gray-600">
                                                        {t(details?.title)}
                                                    </p>
                                                </div>
                                                <ActionButtons
                                                    onClick={async () => {
                                                        const isValid =
                                                            await trigger()

                                                        if (!isValid) return

                                                        handleDrawerOpen(
                                                            details
                                                        )

                                                        updateJourney({
                                                            insuranceExpiryDate:
                                                                formatDate(
                                                                    allValues.insuranceExpiryDate
                                                                ),
                                                            insuranceStartDate:
                                                                formatDate(
                                                                    allValues.insuranceStartDate
                                                                ),
                                                            vehicleValue:
                                                                allValues.vehicleValue,
                                                            trailerValue:
                                                                allValues.trailerValue,
                                                        })
                                                    }}
                                                    ariaLabel="Go forward"
                                                    className="pointer cursor-pointer"
                                                >
                                                    <ImageCompoent
                                                        src="/assets/icons/rightArrow.svg"
                                                        className={`w-5 h-5 object-contain ${SystemStorage.APP_LANG === 'ar' ? 'rotate-180' : ''}`}
                                                        alt="arrowRight"
                                                        size={12}
                                                    />
                                                </ActionButtons>
                                            </div>
                                            <p className="text-sm font-normal text-gray-500 py-2">
                                                {t(details?.description)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="shrink-0 bg-white border-t border-gray-200 px-10 py-4 flex items-center justify-center gap-4 sticky bottom-0">
                        <Button
                            className="w-full hover:bg-white text-gray-700 shadow-md "
                            variant="text"
                            size="large"
                            color="gray"
                        >
                            {t('Back')}
                        </Button>
                        <Button
                            className="w-full bg-primary-500 hover:bg-primary-600"
                            variant="filled"
                            size="large"
                            onClick={handleSubmit(onSubmit)}
                        >
                            {t('Show Quotes')}
                        </Button>
                    </div>
                </div>
            </div>
            <Drawer
                width="1000px"
                headerClassName="text-xl text-secondary-900 font-semibold"
                isOpen={openDrawer}
                onClose={handleDrawerClose}
                header={t('Additional Details')}
                children={<AdditionalDetails tabName={tabName} />}
            />
        </>
    )
}

export default InsuranceInfo
