export const getSessionItem = (key: string) => {
    const item = sessionStorage.getItem(key)
    try {
        return item ? JSON.parse(item) : null
    } catch {
        return item
    }
}

export const setSessionItem = (key: string, value: any, stringify = true) => {
    sessionStorage.setItem(key, stringify ? JSON.stringify(value) : value)
}
