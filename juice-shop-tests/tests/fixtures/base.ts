import { test as base, expect } from '@playwright/test';
import { dismissOverlays, presetDismissedOverlays, waitForCatalog } from '../../src/helpers/overlays';

/**
 * Базовый fixture проекта.
 *
 * Фикстура `catalogPage` гарантирует, что ПЕРЕД каждым тестом:
 *  1. используется чистый browser context (изоляция Playwright — без общей сессии и корзины);
 *  2. приветственное окно и cookie-баннер закрыты (cookie заранее + клик-страховка);
 *  3. открыт каталог «All Products» и он отрисован;
 *  4. гость не авторизован, карточка товара закрыта.
 *
 * Использование в тестах:
 *   import { test, expect } from '../fixtures/base';
 *   test('...', async ({ catalogPage }) => { ... });
 *
 * Участник 2 (Page Object) может расширить этот файл, добавив фикстуры
 * `catalog` / `productModal` поверх `catalogPage`.
 */
type Fixtures = {
  /** Страница, уже открытая на каталоге в «чистом» начальном состоянии. */
  catalogPage: import('@playwright/test').Page;
};

export const test = base.extend<Fixtures>({
  // Каждый тест получает отдельный context; заранее «закрываем» баннеры через cookie.
  context: async ({ context }, use) => {
    await presetDismissedOverlays(context);
    await use(context);
  },

  catalogPage: async ({ page }, use) => {
    await page.goto('/');
    await dismissOverlays(page); // страховка, если баннер всё же появился
    await waitForCatalog(page);
    await use(page);
    // Очистка не нужна: context закрывается Playwright после теста,
    // данные магазина тесты не меняют.
  },
});

export { expect };
