/**
 * Integrações externas. Lidas de variáveis EXPO_PUBLIC_* (ver .env.example).
 * Sem elas, o app funciona inteiro em modo local/demonstração.
 */
export const integrations = {
  googleClientIdIos: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? '',
  googleClientIdAndroid: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ?? '',
  googleClientIdWeb: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? '',
  backendUrl: process.env.EXPO_PUBLIC_BACKEND_URL ?? '',
  backendAnonKey: process.env.EXPO_PUBLIC_BACKEND_ANON_KEY ?? '',
};

export const isGoogleConfigured = Boolean(integrations.googleClientIdIos || integrations.googleClientIdAndroid);
export const isBackendConfigured = Boolean(integrations.backendUrl && integrations.backendAnonKey);
