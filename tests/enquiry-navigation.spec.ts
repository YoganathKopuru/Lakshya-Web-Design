import { test, expect } from '@playwright/test';
test('Other is preserved in prepared enquiries and query preselection', async ({
  page,
}) => {
  await page.goto('/contact/?service=other');
  const services = page.getByRole('combobox', { name: /help with/ });
  await expect(services).toHaveValue('other');
  await expect(services.locator('option[value="other"]')).toHaveText('Other');
  await page.getByLabel('Full name *').fill('QA Person');
  await page.getByLabel('Work email *').fill('qa@example.com');
  await page.getByLabel('Company or organization *').fill('QA Company');
  await page
    .getByLabel('What are you working on? *')
    .fill('An enquiry outside the listed service categories.');
  await page.getByRole('button', { name: 'Preview my enquiry' }).click();
  await expect(page.getByLabel('Review your email draft')).toHaveValue(
    /Subject: Website enquiry \| Other[\s\S]*Service: Other/,
  );
  await expect(
    page.getByRole('link', { name: 'Open email draft' }),
  ).toHaveAttribute('href', /Service%3A%20Other/);
  await services.selectOption('ai-data');
  await expect(
    page.getByRole('link', { name: 'Open email draft' }),
  ).toHaveCount(0);
});
test('each enquiry field explains what to enter', async ({ page }) => {
  await page.goto('/contact/');
  for (const [label, help] of [
    ['Full name *', 'The name we should use when replying.'],
    ['Work email *', 'Where we can reply to your enquiry.'],
    ['Company or organization *', 'Enter the name your team uses.'],
    [
      'Phone number (optional)',
      'Include your country code if you’d welcome a call.',
    ],
    [
      'What are you working on? *',
      'Describe the current workflow, where it gets difficult, and what a better result would look like. A few sentences are enough.',
    ],
  ])
    await expect(page.getByLabel(label)).toHaveAccessibleDescription(help);
  await expect(
    page.getByRole('combobox', { name: 'What would you like help with?' }),
  ).toHaveValue('');
  await expect(page.locator('select option').first()).toHaveText(
    'Help me choose a service',
  );
  // An error joins the helper in the field's description. Submit only once
  // the page is interactive, or a slow browser submits the bare form.
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'ready', {
    timeout: 20000,
  });
  await page.getByRole('button', { name: 'Preview my enquiry' }).click();
  await expect(page.getByLabel('Full name *')).toHaveAccessibleDescription(
    'The name we should use when replying. Please enter your name.',
  );
});
test('draft edits invalidate stale email and trim whitespace', async ({
  page,
}) => {
  await page.goto('/contact/?service=software-engineering');
  await expect(page.getByRole('combobox', { name: /help with/ })).toHaveValue(
    'software-engineering',
  );
  await page.getByLabel('Full name *').fill('   ');
  await page.getByLabel('Work email *').fill('qa@example.com');
  await page.getByLabel('Company or organization *').fill('QA Company');
  await page
    .getByLabel('What are you working on? *')
    .fill('A meaningful test enquiry.');
  await page.getByRole('button', { name: 'Preview my enquiry' }).click();
  await expect(
    page.getByRole('link', { name: 'Open email draft' }),
  ).toHaveCount(0);
  await expect(
    page.getByText('Please enter your name.', { exact: true }),
  ).toBeVisible();
  await page.getByLabel('Full name *').fill(' QA Person ');
  await page.getByRole('button', { name: 'Preview my enquiry' }).click();
  await expect(page.getByLabel('Review your email draft')).toHaveValue(
    /Name: QA Person/,
  );
  await page
    .getByLabel('What are you working on? *')
    .fill('An updated enquiry message.');
  await expect(
    page.getByRole('link', { name: 'Open email draft' }),
  ).toHaveCount(0);
  await page.getByRole('button', { name: 'Preview my enquiry' }).click();
  await expect(page.getByLabel('Review your email draft')).toHaveValue(
    /An updated enquiry message/,
  );
  await page
    .getByRole('combobox', { name: /help with/ })
    .selectOption('ai-data');
  await expect(
    page.getByRole('link', { name: 'Open email draft' }),
  ).toHaveCount(0);
});
test('Escape restores focus to the expertise trigger', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  if (isMobile)
    await page.getByRole('button', { name: 'Open navigation' }).click();
  const trigger = page.getByRole('button', { name: 'Expertise', exact: true });
  await trigger.click();
  await page.locator('#expertise-menu a').last().focus();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});
test('service diagrams autoplay without controls and respect reduced motion', async ({
  page,
}) => {
  await page.goto('/services/software-engineering/');
  const panel = page.locator('section[data-step]');
  await panel.scrollIntoViewIfNeeded();
  await expect(panel.getByRole('button')).toHaveCount(0);
  await expect(panel).toHaveAttribute('data-playing', 'true');
  const initial = await panel.getAttribute('data-step');
  await expect
    .poll(() => panel.getAttribute('data-step'), { timeout: 6000 })
    .not.toBe(initial);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(panel).toHaveAttribute('data-playing', 'false');
});

test('contact pairs the office map with a direct directions link', async ({
  page,
}) => {
  await page.route('https://maps.google.com/**', (route) =>
    route.fulfill({ body: 'Map' }),
  );
  await page.goto('/contact/');
  const office = page.getByRole('region', { name: 'Find us in Madhapur.' });
  const map = office.locator('iframe[title]');
  // The map is only requested as the visitor approaches it.
  await expect(map).toHaveCount(0);
  await office.scrollIntoViewIfNeeded();
  await expect(office.getByText(/Plot #37 & 38/)).toBeVisible();
  await expect(map).toHaveAttribute('src', /17\.4416029%2C78\.3825443/);
  await expect(office.locator('[data-loaded]')).toHaveCount(1);
  await expect(office.locator('[aria-busy="false"]')).toHaveCount(1);
  await expect(
    office.getByRole('link', { name: 'Get directions' }),
  ).toHaveAttribute('href', 'https://maps.app.goo.gl/HRKtQG2ZDugDw7hb6');
});
