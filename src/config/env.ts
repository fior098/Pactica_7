import 'dotenv/config';
/**
 * Единая точка чтения настроек окружения.
 * Значения можно переопределить переменными окружения (или файлом .env).
 */
export const BASE_URL: string = (process.env.BASE_URL ?? 'http://localhost:3000').replace(/\/+$/, '');

export const HEALTHCHECK_TIMEOUT_MS: number = Number(process.env.HEALTHCHECK_TIMEOUT_MS ?? 30_000);

/** Целевая версия Juice Shop, на которой сверялись данные плана (см. README). */
export const EXPECTED_JUICE_SHOP_VERSION = '20.5.0';

/** Имена cookie, которые Juice Shop использует для запоминания закрытых баннеров. */
export const COOKIES = {
  welcomeBanner: 'welcomebanner_status',
  cookieConsent: 'cookieconsent_status',
} as const;
