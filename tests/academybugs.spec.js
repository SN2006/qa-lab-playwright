const { test, expect } = require('@playwright/test');

test.describe('AcademyBugs: каталог і кошик', () => {
  test('TC-01 Перехід до DNK Yellow Shoes з каталогу', async ({ page }) => {
    await page.goto('/find-bugs/');

    // Назва в каталозі показана великими літерами.
    await page.getByRole('link', { name: /^DNK YELLOW SHOES$/i }).click();

    await expect(page).toHaveURL(/\/store\/dnk-yellow-shoes\/?$/);
    await expect(page.getByRole('heading', { level: 1, name: 'DNK Yellow Shoes', exact: true }))
      .toBeVisible();
  });

  test('TC-02 Додавання Blue Tshirt до кошика', async ({ page }) => {
    // Кожен тест отримує окремий контекст, тому кошик не спільний між тестами.
    await page.goto('/store/blue-tshirt/');
    await expect(page.getByRole('heading', { level: 1, name: 'Blue Tshirt', exact: true }))
      .toBeVisible();

    await page.getByRole('button', { name: 'ADD TO CART', exact: true }).click();

    await expect(page).toHaveURL(/\/my-cart\/?$/);
    // URL може змінитися раніше, ніж завантажиться таблиця кошика.
    // У has локатор шукається всередині кожного рядка, без батьківської таблиці.
    const row = page.getByRole('row').filter({
      has: page.getByRole('link', { name: 'Blue Tshirt', exact: true }),
    });
    await expect(row).toHaveCount(1);
    await expect(row.getByRole('link', { name: 'Blue Tshirt', exact: true })).toBeVisible();
    await expect(row.getByRole('spinbutton')).toHaveValue('1');
  });
});
