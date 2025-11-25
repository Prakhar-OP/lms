import { AxiosError } from 'axios';
import { enqueueSnackbar } from 'notistack';

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

export const handleApiError = (error: unknown) => {
  if (error instanceof AxiosError) {
    const apiError = error.response?.data as ApiError;
    
    if (apiError?.errors) {
      // Handle validation errors
      Object.entries(apiError.errors).forEach(([field, messages]) => {
        enqueueSnackbar(`${field}: ${messages.join(', ')}`, { 
          variant: 'error',
          autoHideDuration: 5000
        });
      });
    } else {
      // Handle general API errors
      enqueueSnackbar(apiError?.message || 'An error occurred', { 
        variant: 'error',
        autoHideDuration: 5000
      });
    }
  } else {
    // Handle unexpected errors
    enqueueSnackbar('An unexpected error occurred', { 
      variant: 'error',
      autoHideDuration: 5000
    });
  }
};

export const isApiError = (error: unknown): error is ApiError => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    'status' in error
  );
}; 