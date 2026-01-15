/**
 * Application environment configuration
 */

interface EnvConfig {
  apiUrl: string;
  appName: string;
  appVersion: string;
  isDevelopment: boolean;
  isProduction: boolean;
  enableLogging: boolean;
}

const getEnvConfig = (): EnvConfig => {
  const isDevelopment = process.env.NODE_ENV === 'development';
  const isProduction = process.env.NODE_ENV === 'production';

  return {
    apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    appName: process.env.NEXT_PUBLIC_APP_NAME || 'Admin Dashboard',
    appVersion: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
    isDevelopment,
    isProduction,
    enableLogging: isDevelopment || process.env.NEXT_PUBLIC_ENABLE_LOGGING === 'true',
  };
};

export const env = getEnvConfig();

/**
 * Logger utility for development/debugging
 */
export const logger = {
  log: (...args: any[]) => {
    if (env.enableLogging) {
      console.log(...args);
    }
  },
  error: (...args: any[]) => {
    if (env.enableLogging) {
      console.error(...args);
    }
  },
  warn: (...args: any[]) => {
    if (env.enableLogging) {
      console.warn(...args);
    }
  },
  info: (...args: any[]) => {
    if (env.enableLogging) {
      console.info(...args);
    }
  },
};
