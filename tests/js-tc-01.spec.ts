import { test, expect } from './fixtures/base';
import { CatalogPage } from '../src/pages/CatalogPage';

test('JS-TC-01: открытие карточки выбранного товара и возврат в каталог', async ({ catalogPage }) => {
  const catalog = new CatalogPage(catalogPage);
  const productName = 'Apple Juice (1000ml)';
  const tile = catalog.productTile(productName);

  await expect(tile).toBeVisible();
  const modal = await catalog.openProduct(productName);
  await expect(modal.title()).toHaveText(productName);

  await modal.close();
  await expect(tile).toBeVisible();
});
