import { expect, test } from '@playwright/test';

test.describe('portfolio smoke checks', () => {
  test('homepage renders each main section', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#home')).toBeVisible();
    await expect(page.locator('#about-me')).toBeVisible();
    await expect(page.locator('#skills')).toBeVisible();
    await expect(page.locator('#experience')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();
  });

  test('homepage navigation opens the main routes', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Blog', exact: true }).click();
    await expect(page).toHaveURL(/\/blog$/);
    await expect(
      page.getByRole('heading', { name: 'Welcome to my blog!' }),
    ).toBeVisible();

    await page.getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(
      page.getByRole('heading', { name: 'My Projects' }),
    ).toBeVisible();
  });

  test('blog overview renders posts and opens a blog page', async ({
    page,
  }) => {
    await page.goto('/blog');

    await expect(
      page.getByRole('heading', { name: 'Welcome to my blog!' }),
    ).toBeVisible();
    await expect(page.getByPlaceholder('Search posts...')).toBeVisible();

    const postLink = page
      .locator('article')
      .filter({ hasText: 'Setting Up a Nuxt 3 Starter Project' })
      .getByRole('link');
    await expect(postLink).toBeVisible();
    await postLink.click();

    await expect(page).toHaveURL(/\/blog\/11-nuxt-setup-2025$/);
    await expect(
      page
        .locator('h1')
        .filter({ hasText: 'Setting Up a Nuxt 3 Starter Project' })
        .last(),
    ).toBeVisible();
  });

  test('theme toggle changes the page theme', async ({ page }) => {
    await page.goto('/');

    const toggle = page.getByRole('button', { name: /light|dark/i });
    await expect(toggle).toBeVisible();

    const initialTheme = await page.locator('html').getAttribute('class');
    await toggle.click();
    await expect(page.locator('html')).not.toHaveAttribute(
      'class',
      initialTheme ?? '',
    );
  });
});
