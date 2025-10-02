import { create } from 'zustand'
import { persist } from 'zustand/middleware'


export interface PersonalData {
mode: 'simple'|'advanced'
sex: 'male'|'female'|'other'
age: number
heightCm: number
weightKg: number
}


export interface AppState {
personal?: PersonalData
lifestyle?: any
female?: any
bloodwork?: any
set: (k: Partial<AppState>) => void
reset: () => void
}


export const useAppStore = create<AppState>()(persist((set) => ({
personal: undefined,
set: (k) => set(k),
reset: () => set({ personal: undefined, lifestyle: undefined, female: undefined, bloodwork: undefined })
}), { name: 'longevita-store' }))