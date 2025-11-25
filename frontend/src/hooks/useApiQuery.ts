import { useQuery, UseQueryOptions, UseQueryResult } from 'react-query';
import { apiClient } from '../utils/api';
import { useAppSelector } from '../store';
import { logger } from '../utils/logger';

interface UseApiQueryOptions<T> extends Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'> {
  onError?: (error: unknown) => void;
  showError?: boolean;
}

export function useApiQuery<T>(
  key: string | string[],
  url: string,
  options?: UseApiQueryOptions<T>
): UseQueryResult<T> {
  const token = useAppSelector((state) => state.auth.token);
  const { showError = true, onError, ...queryOptions } = options || {};

  return useQuery<T>(
    key,
    async () => {
      try {
        logger.debug('API Query', { url, key });
        return await apiClient.get<T>(url);
      } catch (error) {
        logger.error('API Query Error', { url, key, error });
        if (showError) {
          // Error will be handled by the error middleware
          throw error;
        }
        onError?.(error);
        throw error;
      }
    },
    {
      ...queryOptions,
      enabled: !!token && queryOptions?.enabled !== false,
      retry: (failureCount, error) => {
        if (failureCount < 3) {
          return true;
        }
        return false;
      },
      onError: (error) => {
        logger.error('Query Error', { key, error });
        onError?.(error);
      },
    }
  );
}

export function useApiMutation<T, V = unknown>(
  url: string,
  method: 'post' | 'put' | 'delete' = 'post',
  options?: UseApiQueryOptions<T>
) {
  const token = useAppSelector((state) => state.auth.token);
  const { showError = true, onError, ...mutationOptions } = options || {};

  return useQuery<T, unknown, V>(
    [url, method],
    async () => {
      try {
        logger.debug('API Mutation', { url, method });
        switch (method) {
          case 'post':
            return await apiClient.post<T>(url);
          case 'put':
            return await apiClient.put<T>(url);
          case 'delete':
            return await apiClient.delete<T>(url);
          default:
            throw new Error(`Unsupported method: ${method}`);
        }
      } catch (error) {
        logger.error('API Mutation Error', { url, method, error });
        if (showError) {
          // Error will be handled by the error middleware
          throw error;
        }
        onError?.(error);
        throw error;
      }
    },
    {
      ...mutationOptions,
      enabled: !!token && mutationOptions?.enabled !== false,
      retry: false,
      onError: (error) => {
        logger.error('Mutation Error', { url, method, error });
        onError?.(error);
      },
    }
  );
} 