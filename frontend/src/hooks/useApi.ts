import React, { useCallback, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { handleApiError, AppError } from '../utils/errorHandling';
import { logger } from '../utils/logger';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const appError = handleApiError(error);
    logger.error('API request failed:', appError);
    return Promise.reject(appError);
  }
);

interface UseApiOptions<T> {
  endpoint: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  config?: AxiosRequestConfig;
  onSuccess?: (data: T) => void;
  onError?: (error: AppError) => void;
  enabled?: boolean;
  gcTime?: number; // Updated from cacheTime (deprecated in React Query v5)
  staleTime?: number;
}

export function useApi<T = any>({
  endpoint,
  method = 'GET',
  config = {},
  onSuccess,
  onError,
  enabled = true,
  gcTime = 5 * 60 * 1000, // 5 minutes
  staleTime = 60 * 1000, // 1 minute
}: UseApiOptions<T>) {
  const queryClient = useQueryClient();
  const abortControllerRef = useRef<AbortController | null>(null);

  const queryFn = useCallback(
    async ({ signal }: { signal?: AbortSignal } = {}) => {
      try {
        const response = await api.request<T>({
          url: endpoint,
          method,
          ...config,
          signal: signal || abortControllerRef.current?.signal,
        });
        return response.data;
      } catch (error) {
        const appError = handleApiError(error);
        onError?.(appError);
        throw appError;
      }
    },
    [endpoint, method, config, onError]
  );

  const query = useQuery<T, AppError>({
    queryKey: [endpoint, method, config],
    queryFn,
    enabled,
    gcTime, // Updated from cacheTime
    staleTime,
    retry: (failureCount, error) => {
      // Don't retry on 401/403 errors
      if (error.code === 'AUTHENTICATION_ERROR' || error.code === 'AUTHORIZATION_ERROR') {
        return false;
      }
      return failureCount < 3;
    },
  });

  // Use useEffect for onSuccess callback since it's deprecated in React Query v5
  React.useEffect(() => {
    if (query.data && onSuccess) {
      onSuccess(query.data);
    }
  }, [query.data, onSuccess]);

  const mutation = useMutation<T, AppError, any>({
    mutationFn: async (variables) => {
      const response = await api.request<T>({
        url: endpoint,
        method,
        ...config,
        data: variables,
      });
      return response.data;
    },
    onSuccess: (data) => {
      // Invalidate and refetch relevant queries
      queryClient.invalidateQueries({ queryKey: [endpoint] });
      onSuccess?.(data);
    },
    onError: (error) => {
      onError?.(error);
    },
  });

  // Cleanup function to abort pending requests
  const cleanup = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  // Setup abort controller for new requests
  React.useEffect(() => {
    abortControllerRef.current = new AbortController();
    return cleanup;
  }, [cleanup]);

  return {
    ...query,
    mutation,
    isLoading: query.isLoading || mutation.isPending, // Updated from mutation.isLoading
    isError: query.isError || mutation.isError,
    error: query.error || mutation.error,
    data: query.data,
    refetch: query.refetch,
    mutate: mutation.mutate,
    mutateAsync: mutation.mutateAsync,
  };
}

// Custom hook for real-time updates using WebSocket
export function useWebSocket<T = any>(event: string, onMessage: (data: T) => void) {
  const socketRef = useRef<WebSocket | null>(null);

  React.useEffect(() => {
    const wsUrl = process.env.REACT_APP_SOCKET_URL;
    if (!wsUrl) {
      logger.error('WebSocket URL not configured');
      return;
    }

    const socket = new WebSocket(wsUrl);
    socketRef.current = socket;

    socket.onopen = () => {
      logger.info('WebSocket connected');
      socket.send(JSON.stringify({ type: 'subscribe', event }));
    };

    socket.onmessage = (messageEvent) => {
      try {
        const data = JSON.parse(messageEvent.data);
        if (data.type === event) {
          onMessage(data.payload as T);
        }
      } catch (error) {
        logger.error('WebSocket message parsing error:', error);
      }
    };

    socket.onerror = (error) => {
      logger.error('WebSocket error:', error);
    };

    socket.onclose = () => {
      logger.info('WebSocket disconnected');
    };

    return () => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ type: 'unsubscribe', event }));
        socket.close();
      }
    };
  }, [event, onMessage]);

  const sendMessage = useCallback((data: any) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type: event, payload: data }));
    }
  }, [event]);

  return { sendMessage };
}