import { expect, type Locator, type Page } from '@playwright/test';
import { ProductModal } from './ProductModal';

/** Page Object for the All Products catalog. */
export class CatalogPage {
  private readonly root: Locator;
  private readonly tiles: Locator;

  constructor(private readonly page: Page) {
    this.root = page.getByRole('main');
    this.tiles = this.root.getByRole('article');
  }

  /** Finds exactly one product tile by its complete visible name. */
  productTile(name: string): Locator {
    return this.tiles.filter({ has: this.page.getByText(name, { exact: true }) });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.root.getByText('All Products', { exact: true })).toBeVisible();
    await expect(this.tiles.first()).toBeVisible();
  }

  async openProduct(name: string): Promise<ProductModal> {
    const tile = this.productTile(name);
    await expect(tile, `Expected one product tile named "${name}"`).toHaveCount(1);
    await tile
      .getByRole('button', {
        name: 'Click for more information about the product',
        exact: true,
      })
      .click();

    const modal = new ProductModal(this.page);
    await modal.expectOpen();
    return modal;
  }
}
