import { useCallback, useEffect, useRef, useState } from 'react'

export const useRecaptchaV3 = (siteKey: string) => {
    const [isLoaded, setIsLoaded] = useState(false)
    const scriptRef = useRef<HTMLScriptElement | null>(null)

    useEffect(() => {
        // Check if script already exists
        const existingScript = document.querySelector(
            `script[src*="recaptcha/api.js?render=${siteKey}"]`
        )

        if (existingScript) {
            setIsLoaded(true)
            return
        }

        // Create and load the script
        const script = document.createElement('script')
        script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`
        script.async = true
        script.defer = true

        script.onload = () => {
            setIsLoaded(true)
        }

        script.onerror = () => {
            console.error('Failed to load reCAPTCHA v3 script')
        }

        document.head.appendChild(script)
        scriptRef.current = script

        return () => {
            // Cleanup is optional since reCAPTCHA badge persists
        }
    }, [siteKey])

    const executeRecaptcha = useCallback(
        async (action: string): Promise<string | null> => {
            if (!isLoaded || !window.grecaptcha) {
                console.error('reCAPTCHA not loaded yet')
                return null
            }

            return new Promise((resolve) => {
                window.grecaptcha.ready(async () => {
                    try {
                        const token = await window.grecaptcha.execute(siteKey, {
                            action,
                        })
                        resolve(token)
                    } catch (error) {
                        console.error('reCAPTCHA execution failed:', error)
                        resolve(null)
                    }
                })
            })
        },
        [isLoaded, siteKey]
    )

    return { isLoaded, executeRecaptcha }
}
