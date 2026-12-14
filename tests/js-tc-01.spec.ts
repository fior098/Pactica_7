import { test, expect } from './fixtures/base';
import { CatalogPage } from '../src/pages/CatalogPage';

test('JS-TC-01: заголовок карточки совпадает с названием выбранного товара', async ({ catalogPage }) => {
  const catalog = new CatalogPage(catalogPage);
  const productName = 'Apple Juice (1000ml)';

  const modal = await catalog.openProduct(productName);
  await expect(modal.title()).toHaveText(productName);
});
