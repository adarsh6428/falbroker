import React from 'react'
// import './step-indicator.css';

export interface Step {
    label: string
    number: number
    disabled?: boolean
}

export interface StepIndicatorProps {
    steps: Step[]
    currentStep: number
    variant?: 'default' | 'drawer'
    className?: string
    onStepClick?: (step: number) => void
}

const StepIndicator: React.FC<StepIndicatorProps> = ({
    steps,
    currentStep,
    variant = 'default',
    className = '',
    onStepClick,
}) => {
    const handleStepClick = (step: Step) => {
        if (step.disabled || !onStepClick) return
        onStepClick(step.number)
    }

    return (
        <div className={`step-indicator ${variant} ${className}`}>
            {steps.map((step, index) => {
                const isActive = currentStep === step.number
                const isCompleted = currentStep > step.number
                const isDisabled = step.disabled || (!isActive && !isCompleted)
                const stepPosition = index + 1

                return (
                    <div
                        key={step.number}
                        className={`step-item ${isActive ? 'active' : ''} ${
                            isCompleted ? 'completed' : ''
                        } ${isDisabled ? 'disabled' : ''} step-${stepPosition}`}
                        // onClick={() => handleStepClick(step)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                handleStepClick(step)
                            }
                        }}
                        style={{
                            cursor:
                                onStepClick && !isDisabled
                                    ? 'pointer'
                                    : 'default',
                            borderTopColor:
                                isActive || isCompleted
                                    ? 'var(--primary)'
                                    : 'var(--border-light)',
                        }}
                        aria-current={isActive ? 'step' : undefined}
                        aria-disabled={isDisabled}
                    >
                        <div className="step-label">{step.label}</div>
                    </div>
                )
            })}
        </div>
    )
}

export default StepIndicator
