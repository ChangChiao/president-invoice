import { ChartPage } from './support/chart-page';
import { expect, test } from './support/fixtures';

const NANTOU_ID = '10008';

test.describe('開票地圖', () => {
  let chart: ChartPage;

  test.beforeEach(async ({ page }) => {
    chart = new ChartPage(page);
    await chart.goto();
  });

  test('一開始顯示全台結果', async () => {
    await expect(chart.title).toHaveText('全台');
    await expect(chart.rates).toHaveText(['51.8 %', '44 %', '4.2 %']);
    await expect(chart.areaRows).toHaveCount(22);
    await expect(chart.overviewButton).toBeDisabled();
    await expect(chart.backButton).toBeHidden();
  });

  test('選擇縣市後放大地圖並顯示鄉鎮', async () => {
    await chart.selectCounty('彰化縣');

    await expect(chart.title).toHaveText('彰化縣');
    await expect(chart.rates).toHaveText(['57.4 %', '38.1 %', '4.4 %']);
    await expect(chart.areaRows).toHaveCount(26);
    await expect(chart.towns).toHaveCount(26);
    expect(await chart.settledScale()).toBeGreaterThan(2);
  });

  test('雲林縣能對應到鄉鎮資料', async () => {
    await chart.selectCounty('雲林縣');

    await expect(chart.title).toHaveText('雲林縣');
    await expect(chart.rates).toHaveText(['62.5 %', '33.8 %', '3.7 %']);
    await expect(chart.areaRows).toHaveCount(20);
  });

  test('選擇鄉鎮後再放大並顯示村里', async () => {
    await chart.selectCounty('彰化縣');
    const countyScale = await chart.settledScale();
    await chart.selectTown('員林市');

    await expect(chart.title).toHaveText('員林市');
    await expect(chart.areaRows).toHaveCount(41);
    await expect(chart.villages).toHaveCount(41);
    expect(await chart.settledScale()).toBeGreaterThan(countyScale);
  });

  test('點擊地圖會同步更新選單與結果', async () => {
    await chart.area(NANTOU_ID).click();

    await expect(chart.title).toHaveText('南投縣');
    await expect(chart.countySelect).toHaveText('南投縣');
    await expect(chart.towns).toHaveCount(13);
    expect(await chart.settledScale()).toBeGreaterThan(2);
  });

  test('返回鍵會逐層回到全台', async () => {
    await chart.selectCounty('彰化縣');
    await chart.settledScale();
    await chart.selectTown('員林市');
    await expect(chart.title).toHaveText('員林市');
    await chart.settledScale();

    await chart.goBack();
    await expect(chart.title).toHaveText('彰化縣');
    await expect(chart.villages).toHaveCount(0);
    await chart.settledScale();

    await chart.goBack();
    await expect(chart.title).toHaveText('全台');
    await expect(chart.towns).toHaveCount(0);
    await expect(chart.backButton).toBeHidden();
    expect(await chart.settledScale()).toBe(1);
  });

  test('按「回全國」會重設選單與地圖', async () => {
    await chart.selectCounty('彰化縣');
    await chart.settledScale();

    await chart.overviewButton.click();

    await expect(chart.title).toHaveText('全台');
    await expect(chart.towns).toHaveCount(0);
    await expect(chart.overviewButton).toBeDisabled();
    expect(await chart.settledScale()).toBe(1);
  });

  test('滑過地圖顯示該區得票率，移開後隱藏', async () => {
    await chart.area(NANTOU_ID).hover();
    await expect(chart.tooltip).toBeVisible();
    await expect(chart.tooltip).toContainText('南投縣');
    await expect(chart.tooltip).toContainText(/蔡英文：\s*[\d.]+%/);

    await chart.title.hover();
    await expect(chart.tooltip).toBeHidden();
  });
});
