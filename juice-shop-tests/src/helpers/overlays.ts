import type { BrowserContext, Page } from '@playwright/test';
import { BASE_URL, COOKIES } from '../config/env';

/**
 * Шаг 1 (профилактика): заранее ставим cookie, по которым Juice Shop
 * считает, что приветственное окно и cookie-баннер уже закрыты.
 * Вызывается ДО первой навигации, поэтому баннеры обычно вообще не появляются.
 */
export async function presetDismissedOverlays(context: BrowserContext): Promise<void> {
  const { hostname } = new URL(BASE_URL);
  await context.addCookies([
    { name: COOKIES.welcomeBanner, value: 'dismiss', domain: hostname, path: '/' },
    { name: COOKIES.cookieConsent, value: 'dismiss', domain: hostname, path: '/' },
  ]);
}

/**
 * Шаг 2 (страховка): если баннеры всё же показались (другая версия, очищенные
 * cookie и т.п.) — закрываем их кликом. Ничего не падает, если баннеров нет.
 */
export async function dismissOverlays(page: Page): Promise<void> {
  // Приветственное окно «Welcome to OWASP Juice Shop»
  const welcomeClose = page.getByRole('button', { name: 'Close Welcome Banner' });
  // Cookie-баннер (cookieconsent)
  const cookieDismiss = page.getByRole('button', { name: /dismiss cookie message/i });

  for (const locator of [welcomeClose, cookieDismiss]) {
    try {
      await locator.click({ timeout: 2_000 });
    } catch {
      // баннера нет — это нормальная ситуация
    }
  }
}

/**
 * Дожидаемся, что каталог действительно отрисован: заголовок «All Products»
 * и хотя бы одна карточка товара.
 */
export async function waitForCatalog(page: Page): Promise<void> {
  await page.getByText('All Products', { exact: true }).waitFor({ state: 'visible' });
  await page.locator('mat-card.mat-mdc-card, mat-card').first().waitFor({ state: 'visible' });
}
