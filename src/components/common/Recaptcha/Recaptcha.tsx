import { useCallback, useEffect, useRef, useState } from 'react'

declare global {
    interface Window {
        grecaptcha: {
            ready: (callback: () => void) => void
            render: (
                container: HTMLElement,
                parameters: {
                    sitekey: string
                    callback: (token: string) => void
                    'expired-callback'?: () => void
                    'error-callback'?: () => void
                }
            ) => number
            reset: (widgetId?: number) => void
            getResponse: (widgetId?: number) => string
            execute: (
                siteKey: string,
                options: { action: string }
            ) => Promise<string>
        }
        onRecaptchaLoad: (() => void) | null
    }
}

interface ReCaptchaProps {
    siteKey: string
    callback: (token: string) => void
    onExpired?: () => void
    onError?: () => void
}

const ReCaptcha = ({
    siteKey,
    callback,
    onExpired,
    onError,
}: ReCaptchaProps) => {
    const recaptchaRef = useRef<HTMLDivElement>(null)
    const [isRecaptchaLoaded, setIsRecaptchaLoaded] = useState(false)
    const [widgetId, setWidgetId] = useState<number | null>(null)
    const scriptRef = useRef<HTMLScriptElement | null>(null)

    const onRecaptchaLoad = useCallback(() => {
        setIsRecaptchaLoaded(true)
    }, [])

    useEffect(() => {
        window.onRecaptchaLoad = onRecaptchaLoad

        if (!window.grecaptcha) {
            const existingScript = document.querySelector(
                'script[src*="recaptcha/api.js"]'
            )

            if (!existingScript) {
                const script = document.createElement('script')
                script.src =
                    'https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit'
                script.async = true
                script.defer = true

                script.onerror = () => {
                    console.error('Failed to load reCAPTCHA script')
                    onError?.()
                }

                document.head.appendChild(script)
                scriptRef.current = script
            }
        } else if (
            window.grecaptcha &&
            typeof window.grecaptcha.render === 'function'
        ) {
            onRecaptchaLoad()
        }

        return () => {
            window.onRecaptchaLoad = null
        }
    }, [onRecaptchaLoad, onError])

    useEffect(() => {
        if (isRecaptchaLoaded && recaptchaRef.current && widgetId === null) {
            try {
                const id = window.grecaptcha.render(recaptchaRef.current, {
                    sitekey: siteKey,
                    callback: callback,
                    'expired-callback': onExpired,
                    'error-callback': onError,
                })
                setWidgetId(id)
            } catch (error) {
                console.error('Failed to render reCAPTCHA:', error)
                onError?.()
            }
        }
    }, [isRecaptchaLoaded, siteKey, callback, onExpired, onError, widgetId])

    return <div ref={recaptchaRef}></div>
}

export default ReCaptcha
