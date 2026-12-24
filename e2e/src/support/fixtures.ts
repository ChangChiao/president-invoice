import { test as base, expect } from '@playwright/test';

/** 每個測試結束時，確認頁面沒有出現任何錯誤 */
export const test = base.extend<{ failOnPageError: void }>({
  failOnPageError: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      await use();
      expect(errors, '頁面不應該出現錯誤').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
