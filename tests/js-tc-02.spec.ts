import { test, expect } from './fixtures/base';
import { CatalogPage } from '../src/pages/CatalogPage';

test('JS-TC-02: при повторном выборе открывается карточка другого товара', async ({ catalogPage }) => {
  const catalog = new CatalogPage(catalogPage);
  const firstProduct = 'Apple Juice (1000ml)';
  const secondProduct = 'Apple Pomace';

  const firstModal = await catalog.openProduct(firstProduct);
  await expect(firstModal.title()).toHaveText(firstProduct);
  await firstModal.close();
  await firstModal.expectClosed();

  const secondModal = await catalog.openProduct(secondProduct);
  await expect(secondModal.title()).toHaveText(secondProduct);
  await expect(secondModal.root).not.toContainText(firstProduct);
});
