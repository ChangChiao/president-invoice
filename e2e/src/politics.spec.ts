import { expect, test } from './support/fixtures';

const candidates = [
  { id: 'kmt', name: '韓國瑜' },
  { id: 'ddp', name: '蔡英文' },
  { id: 'pfp', name: '宋楚瑜' },
];

test.describe('候選人政見', () => {
  for (const { id, name } of candidates) {
    test(`從首頁點${name}會開啟對應的政見`, async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('invoice-loading')).toBeHidden();
      await page.getByRole('link', { name: `查看${name}政見` }).click();

      await expect(page).toHaveURL(`/politics?id=${id}`);
      await expect(page.getByRole('tab', { name })).toHaveAttribute(
        'aria-selected',
        'true',
      );
      await expect(page.getByRole('tabpanel')).toContainText(`${name}政見`);
    });
  }

  test('可以切換分頁', async ({ page }) => {
    await page.goto('/politics');
    const panel = page.getByRole('tabpanel');
    await expect(panel).toContainText('韓國瑜政見');

    await page.getByRole('tab', { name: '宋楚瑜' }).click();

    await expect(panel).toContainText('宋楚瑜政見');
    await expect(panel.locator('.politic-list-item')).toHaveCount(3);
  });

  test('網址的候選人無法辨識時顯示第一個分頁', async ({ page }) => {
    await page.goto('/politics?id=unknown');

    await expect(page.getByRole('tabpanel')).toContainText('韓國瑜政見');
  });
});
