import { logger } from './logger';

export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const;

export const handleApiError = (error: unknown): AppError => {
  logger.error('API Error:', error);

  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    if (error.name === 'ValidationError') {
      return new AppError(error.message, ErrorCodes.VALIDATION_ERROR);
    }
    if (error.message.includes('401')) {
      return new AppError('Authentication failed', ErrorCodes.AUTHENTICATION_ERROR);
    }
    if (error.message.includes('403')) {
      return new AppError('Access denied', ErrorCodes.AUTHORIZATION_ERROR);
    }
    if (error.message.includes('404')) {
      return new AppError('Resource not found', ErrorCodes.NOT_FOUND);
    }
    if (error.message.includes('network')) {
      return new AppError('Network error', ErrorCodes.NETWORK_ERROR);
    }
  }

  return new AppError(
    'An unexpected error occurred',
    ErrorCodes.UNKNOWN_ERROR,
    { originalError: error }
  );
};

export const ErrorBoundary = ({ children }: { children: React.ReactNode }) => {
  const [error, setError] = React.useState<AppError | null>(null);

  React.useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      const appError = handleApiError(event.error);
      setError(appError);
      logger.error('Unhandled error:', appError);
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (error) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6" color="error" gutterBottom>
          {error.message}
        </Typography>
        {error.code === ErrorCodes.NETWORK_ERROR && (
          <Button
            variant="contained"
            color="primary"
            onClick={() => window.location.reload()}
            sx={{ mt: 2 }}
          >
            Retry
          </Button>
        )}
      </Box>
    );
  }

  return children;
}; 