import { AxiosError, AxiosResponse } from 'axios';
import { enqueueSnackbar } from 'notistack';

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
  code?: string;
}

export interface ErrorLog {
  timestamp: string;
  error: Error | ApiError;
  context?: Record<string, any>;
  stack?: string;
}

class ErrorMiddleware {
  private static instance: ErrorMiddleware;
  private errorLogs: ErrorLog[] = [];
  private readonly MAX_RETRIES = 3;
  private readonly RETRY_DELAY = 1000; // 1 second

  private constructor() {}

  public static getInstance(): ErrorMiddleware {
    if (!ErrorMiddleware.instance) {
      ErrorMiddleware.instance = new ErrorMiddleware();
    }
    return ErrorMiddleware.instance;
  }

  public handleError(error: unknown, context?: Record<string, any>): void {
    const errorLog: ErrorLog = {
      timestamp: new Date().toISOString(),
      error: this.normalizeError(error),
      context,
      stack: error instanceof Error ? error.stack : undefined,
    };

    this.logError(errorLog);
    this.showErrorNotification(errorLog.error);
  }

  public async retryOperation<T>(
    operation: () => Promise<T>,
    retries = this.MAX_RETRIES
  ): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      if (retries > 0 && this.isRetryableError(error)) {
        await this.delay(this.RETRY_DELAY);
        return this.retryOperation(operation, retries - 1);
      }
      throw error;
    }
  }

  private normalizeError(error: unknown): Error | ApiError {
    if (error instanceof AxiosError) {
      const apiError = error.response?.data as ApiError;
      return {
        message: apiError?.message || error.message,
        status: error.response?.status || 500,
        errors: apiError?.errors,
        code: apiError?.code,
      };
    }

    if (error instanceof Error) {
      return error;
    }

    return {
      message: 'An unexpected error occurred',
      status: 500,
    };
  }

  private logError(errorLog: ErrorLog): void {
    this.errorLogs.push(errorLog);
    console.error('Error Log:', errorLog);

    // In production, you would send this to your logging service
    if (process.env.NODE_ENV === 'production') {
      // Example: sendToLoggingService(errorLog);
    }
  }

  private showErrorNotification(error: Error | ApiError): void {
    if ('errors' in error && error.errors) {
      // Handle validation errors
      Object.entries(error.errors).forEach(([field, messages]) => {
        enqueueSnackbar(`${field}: ${messages.join(', ')}`, {
          variant: 'error',
          autoHideDuration: 5000,
        });
      });
    } else {
      // Handle general errors
      enqueueSnackbar(error.message || 'An error occurred', {
        variant: 'error',
        autoHideDuration: 5000,
      });
    }
  }

  private isRetryableError(error: unknown): boolean {
    if (error instanceof AxiosError) {
      const status = error.response?.status;
      // Retry on network errors or 5xx server errors
      return !status || (status >= 500 && status < 600);
    }
    return false;
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  public getErrorLogs(): ErrorLog[] {
    return [...this.errorLogs];
  }

  public clearErrorLogs(): void {
    this.errorLogs = [];
  }
}

export const errorMiddleware = ErrorMiddleware.getInstance(); 