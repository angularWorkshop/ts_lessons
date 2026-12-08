export type Theme = 'light' | 'dark';

export type AppConfig = {
  apiUrl: string;
  theme: Theme;
  retryCount: number;
};

// TODO: the annotation widens every value to its type in AppConfig ('dark' becomes Theme).
// Keep the exact values and still check the object against AppConfig.
export const appConfig: AppConfig = {
  apiUrl: 'https://api.edutec.work',
  theme: 'dark',
  retryCount: 3,
};

export function getApiBaseUrl(): string {
  return appConfig.apiUrl;
}
