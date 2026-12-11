import { request } from '@playwright/test';
import { BASE_URL, EXPECTED_JUICE_SHOP_VERSION, HEALTHCHECK_TIMEOUT_MS } from './src/config/env';

/**
 * Выполняется один раз перед всем прогоном: убеждаемся, что локальный
 * Juice Shop запущен, и понятно объясняем, что делать, если нет.
 */
export default async function globalSetup(): Promise<void> {
  const api = await request.newContext();
  const deadline = Date.now() + HEALTHCHECK_TIMEOUT_MS;
  let lastError = '';

  while (Date.now() < deadline) {
    try {
      const res = await api.get(`${BASE_URL}/rest/admin/application-version`, { timeout: 5_000 });
      if (res.ok()) {
        const { version } = (await res.json()) as { version?: string };
        console.log(`[setup] Juice Shop доступен: ${BASE_URL}, версия ${version ?? 'неизвестна'}`);
        if (version && version !== EXPECTED_JUICE_SHOP_VERSION) {
          console.warn(
            `[setup] ВНИМАНИЕ: ожидалась версия ${EXPECTED_JUICE_SHOP_VERSION}, на стенде ${version}. ` +
              'Сверьте названия товаров и локаторы.',
          );
        }
        await api.dispose();
        return;
      }
      lastError = `HTTP ${res.status()}`;
    } catch (e) {
      lastError = e instanceof Error ? e.message : String(e);
    }
    await new Promise((r) => setTimeout(r, 1_000));
  }

  await api.dispose();
  throw new Error(
    `Juice Shop недоступен по адресу ${BASE_URL} (${lastError}).\n` +
      'Запустите его локально (см. README, раздел «Запуск Juice Shop») и повторите.',
  );
}
