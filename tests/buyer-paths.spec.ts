import { test, expect } from '@playwright/test';

const slugs = [
  'ai-data',
  'software-engineering',
  'enterprise-platforms',
  'cloud-devops',
  'semiconductor-vlsi',
  'embedded-iot',
  'quality-managed-services',
  'talent-solutions',
];

test('each service page asks its own first question and names where it leads', async ({
  page,
}) => {
  test.slow();
  const questions: string[] = [];
  const destinations: string[] = [];
  for (const slug of slugs) {
    await page.goto(`/services/${slug}/`);
    const question = page.locator('.detail-layout h2').first();
    await expect(question).toHaveText(/\?$/);
    questions.push((await question.innerText()).replace(/\s+/g, ' '));
    const links = page.locator('.related-links a');
    await expect(links).toHaveCount(3);
    const hrefs = await links.evaluateAll((items) =>
      items.map((item) => item.getAttribute('href') ?? ''),
    );
    // Three different places, none of them this page.
    expect(new Set(hrefs).size).toBe(3);
    expect(hrefs).not.toContain(`/services/${slug}/`);
    destinations.push(hrefs[0]);
  }
  expect(new Set(questions).size).toBe(slugs.length);
  expect(new Set(destinations).size).toBe(slugs.length);
});

test('industry cards name the page each link opens', async ({ page }) => {
  await page.goto('/industries/');
  const links = page.locator('.industry-grid .text-link');
  await expect(links).toHaveText([
    'Explore enterprise platforms',
    'Explore software engineering',
    'Explore software engineering',
    'Explore enterprise platforms',
  ]);
  await links.first().click();
  await expect(page).toHaveURL(/\/services\/enterprise-platforms\/$/);
});

test('the manufacturing story marks what is illustrative and claims no figures', async ({
  page,
}) => {
  await page.goto('/work/');
  const story = page.locator('#manufacturing');
  await expect(story.getByRole('heading', { level: 2 })).toHaveText(
    'Connecting the manufacturing floor to the business.',
  );
  await expect(story).toContainText('Illustrative workflow');
  await expect(story.getByText('Illustrative', { exact: true })).toHaveCount(2);
  await expect(story).toContainText('It is not a client screen');
  await expect(story).toContainText('no performance figures are published');
  expect(await story.innerText()).not.toMatch(/\d\s?%/);
  await expect(
    story.getByRole('link', { name: 'Explore enterprise platforms' }),
  ).toHaveAttribute('href', '/services/enterprise-platforms/');

  const handoff = story.locator('[data-handoff]');
  await expect(handoff.getByRole('listitem')).toHaveCount(3);
  await handoff.scrollIntoViewIfNeeded();
  const record = handoff.getByRole('button', { name: 'Run is recorded' });
  await record.click();
  await expect(record).toHaveAttribute('aria-pressed', 'true');
  await expect(handoff.getByRole('listitem').nth(1)).toHaveAttribute(
    'data-state',
    'now',
  );

  // Without motion the whole route is shown, with nothing to step through.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(handoff.getByRole('button')).toHaveCount(0);
  await expect(handoff.locator('[data-state="done"]')).toHaveCount(3);
});
