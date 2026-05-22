import { create } from 'zustand'

interface AuthUser {
    accessToken: string
    refreshToken: string
    // Add other properties as needed
}

interface LoginStore {
    authUser: AuthUser | null
    setAuthUserDtls: (user: AuthUser) => void
}

export const useLoginStore = create<LoginStore>((set) => ({
    authUser: null,
    setAuthUserDtls: (user) => set({ authUser: user }),
}))
