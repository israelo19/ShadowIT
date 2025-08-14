import useSWR from 'swr'
import { appsAPI } from '@/lib/api'

interface UseAppsOptions {
  q?: string
  status?: string
  page?: number
  limit?: number
}

export function useApps(options: UseAppsOptions = {}) {
  const { data, error, mutate } = useSWR(
    ['apps', options],
    () => appsAPI.getApps(options).then(res => res.data),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
    }
  )

  return {
    apps: data?.items || [],
    total: data?.total || 0,
    isLoading: !error && !data,
    isError: error,
    mutate,
  }
}
