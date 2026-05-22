import CryptoJS from 'crypto-js'

export const decryptString = (
    encryptedString: string,
    secretKey: string
): string => {
    const bytes = CryptoJS.AES.decrypt(encryptedString, secretKey)
    const decrypted = bytes.toString(CryptoJS.enc.Utf8)
    return decrypted
}
