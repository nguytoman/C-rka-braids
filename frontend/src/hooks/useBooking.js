import { useMutation } from '@tanstack/react-query'
import api from '../utils/api'

export function useBooking() {
  return useMutation({
    mutationFn: (data) => api.post('/bookings', data).then((r) => r.data),
  })
}
