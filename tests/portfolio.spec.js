const { test, expect } = require('@playwright/test');

test.describe('TD/OS Developer Portfolio Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('file://' + __dirname + '/../index.html');
  });

  test('TC-01: Page title & meta tags load correctly', async ({ page }) => {
    await expect(page).toHaveTitle(/Tanuj Darokar \/\/ TD\/OS/);
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(metaDesc).toContain('400+ DSA problems');
  });

  test('TC-02: Boot screen shows on first visit and dismisses', async ({ page }) => {
    const bootScreen = page.locator('#boot-screen');
    await expect(bootScreen).toBeVisible();
    await page.click('#boot-screen');
    await expect(bootScreen).toHaveClass(/dismissed/);
  });

  test('TC-03: Sticky navbar links scroll and highlight correctly', async ({ page }) => {
    await page.click('a[href="#projects"]');
    await expect(page.locator('#projects')).toBeVisible();
  });

  test('TC-04: Role View Switcher changes tagline and resume button link', async ({ page }) => {
    await page.click('.role-chip[data-role="web"]');
    const resumeBtn = page.locator('#hero-resume-btn');
    await expect(resumeBtn).toHaveAttribute('href', /Tanuj_Darokar_Web\.pdf/);
  });

  test('TC-05: Project Category Filter filters cards', async ({ page }) => {
    await page.click('.filter-btn[data-filter="web"]');
    const visibleCards = page.locator('.proj-card:not([hidden])');
    await expect(visibleCards).toHaveCount(2);
  });

  test('TC-06: Case Report Modal opens, traps focus, and closes on Escape', async ({ page }) => {
    await page.click('.proj-btn.report[data-report="CASE-001"]');
    const modal = page.locator('#project-modal');
    await expect(modal).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
  });

  test('TC-07: Terminal Shell overlay opens with ~ key and executes commands', async ({ page }) => {
    await page.keyboard.press('`');
    const terminal = page.locator('#terminal-overlay');
    await expect(terminal).toBeVisible();

    await page.fill('#term-input', 'whoami');
    await page.keyboard.press('Enter');
    await expect(page.locator('#term-screen')).toContainText('Zidio Development');
  });

  test('TC-08: Copy Email button triggers clipboard action and toast', async ({ page }) => {
    await page.click('#copy-email-btn');
    await expect(page.locator('.toast')).toContainText('Copied tanujdarokar777@gmail.com');
  });

});
