import { z } from 'zod';
import { AppError, ErrorCodes } from './errorHandling';

// Common validation patterns
export const patterns = {
  email: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  phone: /^\+?[\d\s-]{10,}$/,
  url: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
};

// Common error messages
export const errorMessages = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  password: 'Password must be at least 8 characters long and contain uppercase, lowercase, number and special character',
  minLength: (field: string, length: number) => `${field} must be at least ${length} characters long`,
  maxLength: (field: string, length: number) => `${field} must not exceed ${length} characters`,
  invalidFormat: (field: string) => `Please enter a valid ${field}`,
  passwordMismatch: 'Passwords do not match',
  invalidDate: 'Please enter a valid date',
  futureDate: 'Date must be in the future',
  pastDate: 'Date must be in the past',
  numberRange: (field: string, min: number, max: number) => 
    `${field} must be between ${min} and ${max}`,
};

// Common validation schemas
export const emailSchema = z.string().email('Invalid email address');
export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

// Base schemas
export const baseSchemas = {
  email: z.string().email(errorMessages.email),
  password: z.string().regex(patterns.password, errorMessages.password),
  phone: z.string().regex(patterns.phone, errorMessages.invalidFormat('phone number')),
  url: z.string().regex(patterns.url, errorMessages.invalidFormat('URL')),
  date: z.string().datetime(errorMessages.invalidDate),
};

// User validation schemas
export const userSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  name: z.string().min(2, 'Name must be at least 2 characters'),
  role: z.enum(['student', 'teacher', 'admin']),
});

// Course validation schemas
export const courseSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  code: z.string().regex(/^[A-Z]{2,3}\d{3}$/, 'Invalid course code format (e.g., CS101)'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  credits: z.number().min(1).max(6),
});

// Event validation schemas
export const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  date: z.string().datetime(),
  location: z.string().min(3, 'Location must be at least 3 characters'),
  type: z.enum(['workshop', 'seminar', 'meeting', 'other']),
});

// Assignment validation schemas
export const assignmentSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  dueDate: z.string().datetime(),
  totalPoints: z.number().min(1).max(100),
  type: z.enum(['homework', 'quiz', 'project', 'exam']),
});

// Validation helper function
export const validateData = <T>(schema: z.ZodSchema<T>, data: unknown): T => {
  try {
    return schema.parse(data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new AppError(
        'Validation failed',
        ErrorCodes.VALIDATION_ERROR,
        { errors: error.errors }
      );
    }
    throw error;
  }
};

// Form validation hook
export const useFormValidation = <T extends Record<string, any>>(
  schema: z.ZodSchema<T>,
  initialValues: T
) => {
  const [values, setValues] = React.useState<T>(initialValues);
  const [errors, setErrors] = React.useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = React.useState<Partial<Record<keyof T, boolean>>>({});

  const validateField = React.useCallback(
    (name: keyof T, value: any) => {
      try {
        schema.parse({ ...values, [name]: value });
        setErrors((prev) => ({ ...prev, [name]: undefined }));
        return true;
      } catch (error) {
        if (error instanceof z.ZodError) {
          const fieldError = error.errors.find((err) => err.path[0] === name);
          if (fieldError) {
            setErrors((prev) => ({ ...prev, [name]: fieldError.message }));
            return false;
          }
        }
        return true;
      }
    },
    [schema, values]
  );

  const handleChange = React.useCallback(
    (name: keyof T, value: any) => {
      setValues((prev) => ({ ...prev, [name]: value }));
      if (touched[name]) {
        validateField(name, value);
      }
    },
    [touched, validateField]
  );

  const handleBlur = React.useCallback(
    (name: keyof T) => {
      setTouched((prev) => ({ ...prev, [name]: true }));
      validateField(name, values[name]);
    },
    [validateField, values]
  );

  const handleSubmit = React.useCallback(
    async (onSubmit: (data: T) => Promise<void>) => {
      try {
        const validatedData = validateData(schema, values);
        await onSubmit(validatedData);
        setErrors({});
      } catch (error) {
        if (error instanceof AppError) {
          setErrors(
            error.details?.errors?.reduce(
              (acc, err) => ({ ...acc, [err.path[0]]: err.message }),
              {}
            ) || {}
          );
        }
        throw error;
      }
    },
    [schema, values]
  );

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setErrors,
  };
}; 