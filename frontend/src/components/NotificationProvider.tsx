import React from 'react';
import { SnackbarProvider, VariantType, useSnackbar } from 'notistack';
import { IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface NotificationProviderProps {
  children: React.ReactNode;
}

const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  return (
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      action={(snackbarKey) => (
        <IconButton
          size="small"
          aria-label="close"
          color="inherit"
          onClick={() => {
            // @ts-ignore
            snackbarKey.closeSnackbar(snackbarKey);
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      )}
    >
      {children}
    </SnackbarProvider>
  );
};

export const useNotification = () => {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();

  const showNotification = (
    message: string,
    variant: VariantType = 'default',
    duration = 5000
  ) => {
    enqueueSnackbar(message, {
      variant,
      autoHideDuration: duration,
      preventDuplicate: true,
    });
  };

  const showSuccess = (message: string, duration?: number) => {
    showNotification(message, 'success', duration);
  };

  const showError = (message: string, duration?: number) => {
    showNotification(message, 'error', duration);
  };

  const showWarning = (message: string, duration?: number) => {
    showNotification(message, 'warning', duration);
  };

  const showInfo = (message: string, duration?: number) => {
    showNotification(message, 'info', duration);
  };

  return {
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    closeSnackbar,
  };
};

export default NotificationProvider; 