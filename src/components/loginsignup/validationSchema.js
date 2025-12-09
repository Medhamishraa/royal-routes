// validationSchemas.js
import * as Yup from 'yup';

export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const signupSchema = Yup.object().shape({
  name: Yup.string()
    .matches(/^[A-Za-z\s]+$/, '**Name cannot contain numbers or special characters')
    .required('**Name is required'),
  email: Yup.string()
    .email('**Invalid email format')
    .required('**Email is required'),
  password: Yup.string()
    .min(6, '**Password must be at least 6 characters')
    .required('**Password is required'),
});
