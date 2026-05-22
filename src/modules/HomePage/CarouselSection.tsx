import React, { useEffect, useState } from 'react'
// import { useTranslation } from '../../context/useTranslation';
import { useTranslation } from 'react-i18next'
import '../../styles/CarouselSection.css'

interface CarouselItem {
    id: number
    title: string
    description: string
    image: string
}

const carouselData: CarouselItem[] = [
    {
        id: 1,
        title: 'Comprehensive Coverage',
        description:
            'Get complete protection for your vehicle with our comprehensive insurance plans',
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=600&fit=crop',
    },
    {
        id: 2,
        title: 'Family Protection',
        description:
            "Secure your family's future with our life and health insurance solutions",
        image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=600&fit=crop',
    },
    {
        id: 3,
        title: 'Property Insurance',
        description:
            'Protect your home and valuable assets with our property insurance',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
    },
    {
        id: 4,
        title: 'Travel Insurance',
        description:
            "Travel with confidence knowing you're covered wherever you go",
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop',
    },
]

const CarouselSection: React.FC = () => {
    const { t } = useTranslation()
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(
                (prevIndex) => (prevIndex + 1) % carouselData.length
            )
        }, 4000) // Auto-slide every 4 seconds

        return () => clearInterval(interval)
    }, [])

    const goToSlide = (index: number) => {
        setCurrentIndex(index)
    }

    const goToPrevious = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? carouselData.length - 1 : prevIndex - 1
        )
    }

    const goToNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselData.length)
    }

    const currentItem = carouselData[currentIndex]

    return (
        <section className="carousel-section">
            <div className="carousel-container">
                {/* Fixed Image on Left */}
                <div className="fixed-image">
                    <img
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=800&fit=crop"
                        alt="Insurance Services"
                    />
                    <div className="fixed-image-overlay">
                        <h3>{t('Your Trusted Insurance Partner')}</h3>
                    </div>
                </div>

                {/* Carousel on Right */}
                <div className="carousel-content">
                    <div className="carousel-wrapper">
                        <div className="carousel-slide">
                            <div className="slide-image">
                                <img
                                    src={currentItem.image}
                                    alt={currentItem.title}
                                />
                            </div>
                            <div className="slide-text">
                                <h2>{t(currentItem.title)}</h2>
                                <p>{t(currentItem.description)}</p>
                            </div>
                        </div>

                        {/* Navigation Arrows */}
                        <button
                            className="carousel-arrow prev"
                            onClick={goToPrevious}
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path
                                    d="M15 18L9 12L15 6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                        <button
                            className="carousel-arrow next"
                            onClick={goToNext}
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path
                                    d="M9 18L15 12L9 6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>

                        {/* Dots Indicator */}
                        <div className="carousel-dots">
                            {carouselData.map((_, index) => (
                                <button
                                    key={index}
                                    className={`dot ${index === currentIndex ? 'active' : ''}`}
                                    onClick={() => goToSlide(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CarouselSection
