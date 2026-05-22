export async function decryptWithAesGcm(
    encryptedBase64: string,
    rawKey: string
): Promise<string> {
    try {
        // Convert key to bytes (must match encryption key length)
        const keyBytes = Uint8Array.from(atob(rawKey), (c) => c.charCodeAt(0))
        // if (![16, 24, 32].includes(keyBytes.length)) {
        //     throw new Error(
        //         `AES key length must be 16, 24, or 32 bytes, got ${keyBytes.length}`
        //     )
        // }

        // Import the key
        const cryptoKey = await crypto.subtle.importKey(
            'raw',
            keyBytes,
            { name: 'AES-GCM' },
            false,
            ['decrypt']
        )

        // Decode Base64 to bytes
        //const binary = atob(encryptedBase64)
        const combined = Uint8Array.from(atob(encryptedBase64), (c) =>
            c.charCodeAt(0)
        )

        // Extract IV and ciphertext
        const iv = combined.slice(0, 12) // first 12 bytes = IV
        const ciphertext = combined.slice(12)

        // Decrypt
        const decrypted = await crypto.subtle.decrypt(
            { name: 'AES-GCM', iv },
            cryptoKey,
            ciphertext
        )

        // Decode to string
        const decoder = new TextDecoder()
        return decoder.decode(decrypted)
    } catch (error) {
        console.error('Decryption error:', error)
        return ''
    }
}
