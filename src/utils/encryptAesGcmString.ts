export async function encryptWithAesGcm(
    plaintext: string,
    base64Key: string
): Promise<string> {
    try {
        const parsedKey = base64Key

        // Convert Base64 key to Uint8Array
        const keyBytes = Uint8Array.from(atob(parsedKey), (c) =>
            c.charCodeAt(0)
        )
        // Import the key
        const cryptoKey = await crypto.subtle.importKey(
            'raw',
            keyBytes,
            { name: 'AES-GCM' },
            false,
            ['encrypt']
        )

        // Generate 12-byte IV
        const iv = crypto.getRandomValues(new Uint8Array(12))

        // Encode plaintext
        const encoder = new TextEncoder()
        const plainBytes = encoder.encode(plaintext)

        // Encrypt
        const encrypted = await crypto.subtle.encrypt(
            { name: 'AES-GCM', iv },
            cryptoKey,
            plainBytes
        )

        // Combine IV + ciphertext
        const encryptedBytes = new Uint8Array(encrypted)
        const combined = new Uint8Array(iv.length + encryptedBytes.length)
        combined.set(iv, 0)
        combined.set(encryptedBytes, iv.length)

        // Convert to Base64
        let binary = ''
        combined.forEach((byte) => (binary += String.fromCharCode(byte)))
        return btoa(binary)
    } catch (error) {
        console.error('Encryption error:', error)
        return ''
    }
}
