import { Locator, Page, expect } from '@playwright/test';

export class ChartPage {
  readonly title: Locator;
  readonly rates: Locator;
  readonly areaRows: Locator;
  readonly countySelect: Locator;
  readonly townSelect: Locator;
  readonly overviewButton: Locator;
  readonly backButton: Locator;
  readonly tooltip: Locator;
  readonly counties: Locator;
  readonly towns: Locator;
  readonly villages: Locator;
  readonly #mapLayer: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('.chart-info-title');
    this.rates = page.locator('.bar-with-avatar .percentage');
    this.areaRows = page.locator('.chart-info-list-scroll .zone');
    this.countySelect = page.getByRole('combobox', { name: '縣/市' });
    this.townSelect = page.getByRole('combobox', { name: '鄉/鎮' });
    this.overviewButton = page.getByRole('button', { name: '回全國' });
    this.backButton = page.locator('.map-back');
    this.tooltip = page.locator('.map-info');
    this.counties = page.locator('svg.map path.county');
    this.towns = page.locator('svg.map path.town');
    this.villages = page.locator('svg.map path.village');
    this.#mapLayer = page.locator('svg.map > g');
  }

  async goto() {
    await this.page.goto('/chart');
    await expect(this.counties).toHaveCount(22);
  }

  area(id: string) {
    return this.page.locator(`svg.map path[data-id="${id}"]`);
  }

  async selectCounty(name: string) {
    await this.#select(this.countySelect, name);
  }

  async selectTown(name: string) {
    await this.#select(this.townSelect, name);
  }

  async goBack() {
    // 地圖在靜止的游標下放大時，提示框會停在左上角蓋住返回鍵，先把游標移出地圖
    await this.title.hover();
    await this.backButton.click();
  }

  /** 等縮放動畫結束，回傳地圖的縮放倍率 */
  async settledScale() {
    let previous = -1;
    await expect
      .poll(
        async () => {
          const current = await this.#scale();
          const isSettled = current === previous;
          previous = current;
          return isSettled;
        },
        { intervals: [300] },
      )
      .toBe(true);
    return previous;
  }

  async #select(select: Locator, name: string) {
    await select.click();
    await this.page.getByRole('option', { name, exact: true }).click();
  }

  async #scale() {
    const transform = await this.#mapLayer.getAttribute('transform');
    return Number(transform?.match(/scale\(([\d.]+)/)?.[1] ?? 1);
  }
}
