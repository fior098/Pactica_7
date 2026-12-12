import { test, expect } from './fixtures/base';
import { CatalogPage } from '../src/pages/CatalogPage';
import { ProductModal } from '../src/pages/ProductModal';

// Контракт POM для JS-TC-01 и JS-TC-02. Бизнес-тесты реализуют участники 3 и 4.
test.describe('Page Objects: контракт участника 2', () => {
  for (const [index, name] of ['Apple Juice (1000ml)', 'Apple Pomace'].entries()) {
    test(`POM-0${index + 1}: открытие, заголовок и закрытие - ${name}`, async ({ catalogPage }) => {
      const catalog = new CatalogPage(catalogPage);
      await catalog.expectLoaded();
      await new ProductModal(catalogPage).expectClosed();
      await expect(catalog.productTile(name)).toHaveCount(1);
      await expect(catalog.productTile(name)).toBeVisible();

      const modal = await catalog.openProduct(name);
      await modal.expectOpen();
      await expect(modal.title()).toHaveText(name);
      expect(await modal.getTitle()).toBe(name);

      await modal.close();
      await modal.expectClosed();
      await catalog.expectLoaded();
      await expect(catalog.productTile(name)).toBeVisible();
    });
  }

  test('POM-03: поиск плитки не совпадает с частью названия', async ({ catalogPage }) => {
    const catalog = new CatalogPage(catalogPage);
    await catalog.expectLoaded();
    await expect(catalog.productTile('Apple Juice (1000ml)')).toHaveCount(1);
    await expect(catalog.productTile('Apple Pomace')).toHaveCount(1);
    await expect(catalog.productTile('Apple')).toHaveCount(0);
    await expect(catalog.productTile('Apple Juice')).toHaveCount(0);
  });

  test('POM-04: объекты работают при повторном открытии разных товаров', async ({ catalogPage }) => {
    const catalog = new CatalogPage(catalogPage);
    const modal = new ProductModal(catalogPage);
    const firstName = 'Apple Juice (1000ml)';
    const secondName = 'Apple Pomace';

    await catalog.openProduct(firstName);
    expect(await modal.getTitle()).toBe(firstName);
    await modal.close();
    await catalog.expectLoaded();

    await catalog.openProduct(secondName);
    await expect(modal.title()).toHaveText(secondName);
    expect(await modal.getTitle()).toBe(secondName);
    await expect(modal.root).not.toContainText(firstName);
    await modal.close();
    await modal.expectClosed();
    await catalog.expectLoaded();
  });
});
