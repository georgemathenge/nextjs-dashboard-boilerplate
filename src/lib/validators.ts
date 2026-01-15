/**
 * Form validation utilities
 */

export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Validate email format
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * - At least 8 characters
 * - Contains uppercase letter
 * - Contains lowercase letter
 * - Contains number
 * - Contains special character
 */
export const validatePassword = (password: string): boolean => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

/**
 * Validate password confirmation
 */
export const validatePasswordMatch = (password: string, confirm: string): boolean => {
  return password === confirm && password.length > 0;
};

/**
 * Validate required field
 */
export const validateRequired = (value: string | null | undefined): boolean => {
  return !!value && value.trim().length > 0;
};

/**
 * Validate minimum length
 */
export const validateMinLength = (value: string, minLength: number): boolean => {
  return !!(value && value.length >= minLength);
};

/**
 * Validate maximum length
 */
export const validateMaxLength = (value: string, maxLength: number): boolean => {
  return !value || value.length <= maxLength;
};

/**
 * Validate number range
 */
export const validateRange = (
  value: number,
  min: number,
  max: number
): boolean => {
  return value >= min && value <= max;
};

/**
 * Validate URL format
 */
export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validate file size (in bytes)
 */
export const validateFileSize = (file: File, maxSizeInMB: number): boolean => {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  return file.size <= maxSizeInBytes;
};

/**
 * Validate file type
 */
export const validateFileType = (file: File, allowedTypes: string[]): boolean => {
  return allowedTypes.includes(file.type);
};

/**
 * Sign in form validator
 */
export const validateSignInForm = (
  email: string,
  password: string
): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!validateRequired(email)) {
    errors.push({ field: 'email', message: 'Email is required' });
  } else if (!validateEmail(email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email' });
  }

  if (!validateRequired(password)) {
    errors.push({ field: 'password', message: 'Password is required' });
  }

  return errors;
};

/**
 * Sign up form validator
 */
export const validateSignUpForm = (
  email: string,
  password: string,
  confirmPassword: string,
  name: string
): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!validateRequired(name)) {
    errors.push({ field: 'name', message: 'Name is required' });
  }

  if (!validateRequired(email)) {
    errors.push({ field: 'email', message: 'Email is required' });
  } else if (!validateEmail(email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email' });
  }

  if (!validateRequired(password)) {
    errors.push({ field: 'password', message: 'Password is required' });
  } else if (!validatePassword(password)) {
    errors.push({
      field: 'password',
      message: 'Password must be at least 8 characters with uppercase, lowercase, number and special character',
    });
  }

  if (!validateRequired(confirmPassword)) {
    errors.push({ field: 'confirmPassword', message: 'Please confirm your password' });
  } else if (!validatePasswordMatch(password, confirmPassword)) {
    errors.push({ field: 'confirmPassword', message: 'Passwords do not match' });
  }

  return errors;
};
