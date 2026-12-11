import { test, expect } from './fixtures/base';

/**
 * Проверка САМОГО окружения (участник 1). Это не тест-кейсы JS-TC-01…04:
 * здесь проверяем только, что подготовка начального состояния работает.
 * JS-TC-01 / JS-TC-02 реализуют участники 3 и 4.
 */
test.describe('Окружение: начальное состояние (fixture)', () => {
  test('SETUP-01: каталог открыт, баннеры закрыты, карточка товара не открыта', async ({ catalogPage }) => {
    await expect(catalogPage.getByText('All Products', { exact: true })).toBeVisible();
    await expect(catalogPage.getByRole('button', { name: 'Close Welcome Banner' })).toHaveCount(0);
    await expect(catalogPage.getByRole('button', { name: /dismiss cookie message/i })).toHaveCount(0);
    await expect(catalogPage.getByRole('dialog')).toHaveCount(0);
  });

  test('SETUP-02: в каталоге есть товары из плана (Apple Juice и Apple Pomace)', async ({ catalogPage }) => {
    await expect(catalogPage.getByText('Apple Juice (1000ml)', { exact: true })).toBeVisible();
    await expect(catalogPage.getByText('Apple Pomace', { exact: true })).toBeVisible();
  });

  test('SETUP-03: состояние не «протекает» между тестами (чистый context, гость)', async ({ catalogPage }) => {
    const token = await catalogPage.evaluate(() => window.localStorage.getItem('token'));
    expect(token).toBeNull();
  });
});
