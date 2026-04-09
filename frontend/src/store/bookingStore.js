import { create } from 'zustand'

export const useBookingStore = create((set) => ({
  selectedService: null,
  setSelectedService: (service) => set({ selectedService: service }),
}))
