import { useFormik } from 'formik';
import * as yup from 'yup';
import { useCallback } from 'react';
import { handleApiError } from '../utils/errorHandler';

interface UseFormProps<T extends Record<string, any>> {
  initialValues: T;
  validationSchema: yup.ObjectSchema<T>;
  onSubmit: (values: T) => Promise<void>;
  onSuccess?: () => void;
}

export const useForm = <T extends Record<string, any>>({
  initialValues,
  validationSchema,
  onSubmit,
  onSuccess,
}: UseFormProps<T>) => {
  const handleSubmit = useCallback(
    async (values: T) => {
      try {
        await onSubmit(values);
        onSuccess?.();
      } catch (error) {
        handleApiError(error);
      }
    },
    [onSubmit, onSuccess]
  );

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleSubmit,
    validateOnChange: true,
    validateOnBlur: true,
  });

  const resetForm = useCallback(() => {
    formik.resetForm();
  }, [formik]);

  return {
    formik,
    resetForm,
    isSubmitting: formik.isSubmitting,
    isValid: formik.isValid,
    errors: formik.errors,
    touched: formik.touched,
    values: formik.values,
    handleChange: formik.handleChange,
    handleBlur: formik.handleBlur,
    handleSubmit: formik.handleSubmit,
    setFieldValue: formik.setFieldValue,
    setFieldTouched: formik.setFieldTouched,
  };
}; 