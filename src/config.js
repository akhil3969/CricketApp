// All keys are read from environment variables (see .env.example).
// Never hard-code keys in source files: they would end up on GitHub.

export const CRICAPI_BASE_URL = 'https://api.cricapi.com/v1';
export const CRICAPI_KEY = process.env.REACT_APP_CRICAPI_KEY || '';
export const NEWS_API_KEY = process.env.REACT_APP_NEWS_API_KEY || '';
