type VehicleImageCardProps = {
    label: string
    fillerImg: string
    imageUrl?: string
    onUpload?: (file: File) => void
}

export const VehicleImageCard = ({
    label,
    imageUrl,
    fillerImg,
    onUpload,
}: VehicleImageCardProps) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file && onUpload) {
            onUpload(file)
        }
    }

    return (
        <div className="flex flex-col border border-gray-200 rounded-lg overflow-hidden">
            <label className="cursor-pointer flex-1 ">
                <div className="flex w-full h-full p-4 justify-center items-center">
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={label}
                            className="w-full h-full object-contain"
                        />
                    ) : (
                        <img src={fillerImg} />
                    )}
                </div>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                />
            </label>
            <p className="text-sm text-center text-gray-700 px-1 py-3 bg-gray-50">
                {label}
            </p>
        </div>
    )
}
