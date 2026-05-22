import { useState } from 'react'

export interface ExpandedSections {
    coverageDetails: boolean
    insurerStrength: boolean
    covers: boolean
}

export const useExpandedSections = () => {
    const [expandedSections, setExpandedSections] = useState<ExpandedSections>({
        coverageDetails: true,
        insurerStrength: true,
        covers: true,
    })

    const toggleSection = (section: keyof ExpandedSections) => {
        setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }))
    }

    return { expandedSections, toggleSection }
}
