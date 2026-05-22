export default function SponserSlider() {
    return (
        <section className="w-full px-4 pt-24 pb-8 bg-white">
            <div>
                {/* Authorized Logo */}
                <div className="text-center mb-8">
                    <img
                        src="/assets/icons/authorized-logo.svg"
                        alt="Authorized by Insurance Authority"
                        className="mx-auto h-auto w-auto"
                    />
                </div>

                {/* Sponsors Carousel */}
                <div className="overflow-hidden">
                    <div className="flex animate-carousel gap-8">
                        {SPONSORS.map((sponsor, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 flex items-center justify-center"
                            >
                                <img
                                    src={sponsor}
                                    alt={`Sponsor ${index + 1}`}
                                    className="h-auto w-auto object-contain"
                                />
                            </div>
                        ))}
                        {/* Duplicate sponsors for seamless loop */}
                        {SPONSORS.map((sponsor, index) => (
                            <div
                                key={`duplicate-${index}`}
                                className="flex-shrink-0 flex items-center justify-center"
                            >
                                <img
                                    src={sponsor}
                                    alt={`Sponsor ${index + 1}`}
                                    className="h-auto w-auto object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

const SPONSORS = [
    '/assets/icons/sponser-01.svg',
    '/assets/icons/sponser-02.svg',
    '/assets/icons/sponser-03.svg',
    '/assets/icons/sponser-04.svg',
    '/assets/icons/sponser-05.svg',
    '/assets/icons/sponser-06.svg',
    '/assets/icons/sponser-07.svg',
    '/assets/icons/sponser-08.svg',
]
