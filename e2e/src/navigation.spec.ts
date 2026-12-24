import { expect, test } from './support/fixtures';

test.describe('導覽', () => {
  test('首頁先顯示載入動畫，結束後自動消失', async ({ page }) => {
    await page.goto('/');

    const loading = page.locator('invoice-loading');
    await expect(loading).toBeVisible();
    await expect(loading).toBeHidden();
  });

  test('可以用上方選單與 logo 切換頁面', async ({ page }) => {
    await page.goto('/chart');
    const header = page.getByRole('banner');

    await header.getByRole('link', { name: '候選人政見' }).click();
    await expect(page).toHaveURL('/politics');
    await header.getByRole('link', { name: '開票地圖' }).click();
    await expect(page).toHaveURL('/chart');
    await header.getByRole('link', { name: 'logo' }).click();
    await expect(page).toHaveURL('/');
  });

  test('不存在的網址會顯示 404', async ({ page }) => {
    await page.goto('/not-exist');

    await expect(page).toHaveURL('/404');
    await expect(page.getByText('抱歉，頁面並不存在')).toBeVisible();
  });

  test('首頁的候選人可以用鍵盤開啟', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('invoice-loading')).toBeHidden();
    await page.getByRole('link', { name: '查看蔡英文政見' }).press('Enter');

    await expect(page).toHaveURL('/politics?id=ddp');
  });
});

test.describe('手機版', () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test('選單可以開關並切換頁面', async ({ page }) => {
    await page.goto('/chart');
    const toggle = page.getByRole('button', { name: '選單' });
    const menu = page.getByRole('navigation');

    await toggle.click();
    await expect(menu).toBeVisible();
    await toggle.press('Enter');
    await expect(menu).toBeHidden();
    await toggle.press('Space');
    await menu.getByRole('link', { name: '候選人政見' }).click();

    await expect(page).toHaveURL('/politics');
  });

  test('地圖頁不會超出畫面寬度', async ({ page }) => {
    await page.goto('/chart');
    await expect(page.locator('svg.map path.county')).toHaveCount(22);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
