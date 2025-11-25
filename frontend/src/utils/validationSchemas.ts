import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .required('Password is required'),
});

export const registerSchema = yup.object().shape({
  firstName: yup
    .string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters'),
  lastName: yup
    .string()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters'),
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'
    )
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

export const studentSchema = yup.object().shape({
  studentId: yup
    .string()
    .required('Student ID is required')
    .matches(/^[A-Z0-9]{8}$/, 'Student ID must be 8 characters long and contain only uppercase letters and numbers'),
  firstName: yup
    .string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters'),
  lastName: yup
    .string()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters'),
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  dateOfBirth: yup
    .date()
    .required('Date of birth is required')
    .max(new Date(), 'Date of birth cannot be in the future'),
  phoneNumber: yup
    .string()
    .matches(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number')
    .required('Phone number is required'),
  address: yup.object().shape({
    street: yup.string().required('Street is required'),
    city: yup.string().required('City is required'),
    state: yup.string().required('State is required'),
    zipCode: yup
      .string()
      .matches(/^\d{5}(-\d{4})?$/, 'Please enter a valid ZIP code')
      .required('ZIP code is required'),
  }),
});

export const courseSchema = yup.object().shape({
  name: yup
    .string()
    .required('Course name is required')
    .min(3, 'Course name must be at least 3 characters long')
    .max(100, 'Course name must not exceed 100 characters'),
  code: yup
    .string()
    .required('Course code is required')
    .matches(/^[A-Z]{2,3}\d{3}$/, 'Course code must be 2-3 letters followed by 3 numbers'),
  description: yup
    .string()
    .required('Course description is required')
    .min(10, 'Description must be at least 10 characters long')
    .max(500, 'Description must not exceed 500 characters'),
  credits: yup
    .number()
    .required('Number of credits is required')
    .min(1, 'Credits must be at least 1')
    .max(6, 'Credits cannot exceed 6'),
});

export const assignmentSchema = yup.object().shape({
  title: yup
    .string()
    .required('Assignment title is required')
    .min(3, 'Title must be at least 3 characters long')
    .max(100, 'Title must not exceed 100 characters'),
  description: yup
    .string()
    .required('Description is required')
    .min(10, 'Description must be at least 10 characters long')
    .max(1000, 'Description must not exceed 1000 characters'),
  dueDate: yup
    .date()
    .required('Due date is required')
    .min(new Date(), 'Due date must be in the future'),
  maxScore: yup
    .number()
    .required('Maximum score is required')
    .min(1, 'Maximum score must be at least 1')
    .max(100, 'Maximum score cannot exceed 100'),
  courseId: yup
    .number()
    .required('Course is required'),
});

export const eventSchema = yup.object().shape({
  title: yup
    .string()
    .required('Event title is required')
    .min(3, 'Title must be at least 3 characters long')
    .max(100, 'Title must not exceed 100 characters'),
  description: yup
    .string()
    .required('Description is required')
    .min(10, 'Description must be at least 10 characters long')
    .max(1000, 'Description must not exceed 1000 characters'),
  startTime: yup
    .date()
    .required('Start time is required')
    .min(new Date(), 'Start time must be in the future'),
  endTime: yup
    .date()
    .required('End time is required')
    .min(yup.ref('startTime'), 'End time must be after start time'),
  location: yup
    .string()
    .required('Location is required')
    .max(200, 'Location must not exceed 200 characters'),
  type: yup
    .string()
    .required('Event type is required')
    .oneOf(['CLASS', 'EXAM', 'ASSIGNMENT', 'OTHER'], 'Invalid event type'),
  courseId: yup
    .number()
    .nullable(),
}); 