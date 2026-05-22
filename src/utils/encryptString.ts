import CryptoJS from 'crypto-js'

export const encryptString = (data: string, secretKey: string): string => {
    const encrypted = CryptoJS.AES.encrypt(data, secretKey).toString()
    return encrypted
}
