// src/config/env.ts
interface Env {
  apiUrl: string;
  stripeKey: string;
  videoBaseUrl: string;
  version: string;
  isDev: boolean;
  isProd: boolean;
}

const getEnv = (): Env => {
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
  const stripeKey = process.env.REACT_APP_STRIPE_KEY || '';
  const videoBaseUrl = process.env.REACT_APP_VIDEO_BASE_URL || 'https://meet.jit.si';
  const version = process.env.REACT_APP_VERSION || '1.0.0';
  const env = process.env.REACT_APP_ENV || 'development';

  return {
    apiUrl,
    stripeKey,
    videoBaseUrl,
    version,
    isDev: env === 'development',
    isProd: env === 'production',
  };
};

export const env = getEnv();