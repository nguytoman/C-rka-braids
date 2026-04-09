import { useQuery } from '@tanstack/react-query'
import api from '../utils/api'

export function useServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn: () => api.get('/services').then((r) => r.data),
  })
}
