import { expect, type Locator, type Page } from '@playwright/test';

/** Page Object for the product dialog. */
export class ProductModal {
  readonly root: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('dialog');
  }

  title(): Locator {
    return this.root.getByRole('heading', { level: 1 });
  }

  async getTitle(): Promise<string> {
    await this.expectOpen();
    return (await this.title().innerText()).trim();
  }

  async close(): Promise<void> {
    await this.root.getByRole('button', { name: 'Close Dialog', exact: true }).click();
    await this.expectClosed();
  }

  async expectOpen(): Promise<void> {
    await expect(this.root).toBeVisible();
    await expect(this.title()).toBeVisible();
  }

  async expectClosed(): Promise<void> {
    await expect(this.root).toHaveCount(0);
  }
}
