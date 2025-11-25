import React from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { useFormValidation } from '../utils/validation';
import { logger } from '../utils/logger';
import { DocumentComponent } from '../utils/documentation';
import { usePerformanceMonitoring, useCodeQualityMonitoring } from '../utils/codeQuality';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'date' | 'select';
  required?: boolean;
  options?: { value: string; label: string }[];
  min?: number;
  max?: number;
  multiline?: boolean;
  rows?: number;
}

interface FormProps {
  fields: FormField[];
  initialValues: Record<string, any>;
  onSubmit: (data: Record<string, any>) => Promise<void>;
  submitLabel?: string;
  validationSchema: any;
}

@DocumentComponent({
  name: 'Form',
  description: 'A reusable form component with validation and error handling',
  props: [
    {
      name: 'fields',
      type: 'FormField[]',
      required: true,
      description: 'Form field configurations',
    },
    {
      name: 'initialValues',
      type: 'Record<string, any>',
      required: true,
      description: 'Initial form values',
    },
    {
      name: 'onSubmit',
      type: '(data: Record<string, any>) => Promise<void>',
      required: true,
      description: 'Form submission handler',
    },
    {
      name: 'submitLabel',
      type: 'string',
      required: false,
      description: 'Submit button label',
      defaultValue: 'Submit',
    },
    {
      name: 'validationSchema',
      type: 'z.ZodSchema',
      required: true,
      description: 'Form validation schema',
    },
  ],
  examples: [
    {
      title: 'Basic Usage',
      code: `
<Form
  fields={[
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      required: true,
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      required: true,
    },
  ]}
  initialValues={{ email: '', password: '' }}
  validationSchema={userSchema}
  onSubmit={handleSubmit}
/>`,
      description: 'Basic form implementation with email and password fields',
    },
  ],
  notes: [
    'Uses Zod for schema validation',
    'Supports real-time validation',
    'Handles loading states',
    'Provides error feedback',
  ],
})
export const Form: React.FC<FormProps> = ({
  fields,
  initialValues,
  onSubmit,
  submitLabel = 'Submit',
  validationSchema,
}) => {
  // Performance and quality monitoring
  usePerformanceMonitoring('Form');
  useCodeQualityMonitoring('Form', {
    complexity: 0.85,
    maintainability: 0.9,
    testCoverage: 0.95,
    documentation: 0.95,
  });

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setErrors,
  } = useFormValidation(validationSchema, initialValues);

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await handleSubmit(async (data) => {
        await onSubmit(data);
      });
    } catch (error) {
      logger.error('Form submission error', { error });
      if (error instanceof Error) {
        setErrors({ submit: error.message });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field: FormField) => {
    const error = touched[field.name] && errors[field.name];
    const value = values[field.name] || '';

    switch (field.type) {
      case 'select':
        return (
          <FormControl
            fullWidth
            error={!!error}
            required={field.required}
            margin="normal"
          >
            <InputLabel>{field.label}</InputLabel>
            <Select
              value={value}
              label={field.label}
              onChange={(e) => handleChange(field.name, e.target.value)}
              onBlur={() => handleBlur(field.name)}
            >
              {field.options?.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
            {error && <FormHelperText>{error}</FormHelperText>}
          </FormControl>
        );

      default:
        return (
          <TextField
            fullWidth
            label={field.label}
            type={field.type}
            value={value}
            onChange={(e) => handleChange(field.name, e.target.value)}
            onBlur={() => handleBlur(field.name)}
            error={!!error}
            helperText={error}
            required={field.required}
            margin="normal"
            multiline={field.multiline}
            rows={field.rows}
            inputProps={{
              min: field.min,
              max: field.max,
            }}
          />
        );
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleFormSubmit}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        maxWidth: 600,
        mx: 'auto',
        p: 3,
      }}
    >
      {fields.map((field) => (
        <Box key={field.name}>{renderField(field)}</Box>
      ))}

      {errors.submit && (
        <Typography color="error" variant="body2" sx={{ mt: 1 }}>
          {errors.submit}
        </Typography>
      )}

      <Button
        type="submit"
        variant="contained"
        color="primary"
        disabled={isSubmitting}
        sx={{ mt: 2 }}
      >
        {isSubmitting ? (
          <CircularProgress size={24} color="inherit" />
        ) : (
          submitLabel
        )}
      </Button>
    </Box>
  );
}; 