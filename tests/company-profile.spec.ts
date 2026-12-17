import { expect, test, type Page } from '@playwright/test';

/**
 * The management-approved company profile deck (September 2026), page by
 * page: each fact has to be readable on the page that carries it. The facts
 * are written out here rather than imported, so an accidental edit to the
 * site's data fails the suite.
 */
const deck: Array<[deckPage: string, route: string, facts: string[]]> = [
  [
    '2 Company overview',
    '/company/',
    [
      'Lakshya is a global technology, consulting and workforce solutions partner enabling organizations to build scalable digital, data and AI capabilities.',
      'India · UAE · UK · USA · Singapore',
      '350+',
      'Professionals',
      'ISO certifications',
      'Hyderabad, India (HQ)',
      'Dubai Silicon Oasis, UAE',
      'Uxbridge, England, UK',
      'Livonia, Michigan, USA',
      'Vision Exchange, Singapore',
      'AI & ML',
      'Data Engineering',
      'Analytics',
      'Digital Engineering',
      'Cloud',
      'Automation',
      'Cybersecurity',
      'Technology Workforce',
    ],
  ],
  [
    '3 Why Lakshya, 8 Workforce highlights, 9 USP',
    '/why-lakshya/',
    [
      'Combining technology capability with scalable talent delivery to support healthcare transformation.',
      'Data Pipelines',
      'Predictive Analytics',
      'Deep Learning',
      'Intelligent Automation',
      'API & Integration',
      'QA & Testing',
      'Specialized Hiring',
      'Flexible Workforce',
      'Industry best practices ensuring consistency and reliability',
      'Dedicated ownership with seamless coordination and governance',
      'Insight-led hiring aligned to evolving business needs',
      'RMS & ATS platforms enabling speed and transparency',
      'Expert recruiters and domain-led evaluation approach',
      'Tailored solutions focused on long-term workforce success',
      'Comprehensive support across technology services, staffing and digital capabilities.',
      'Access to skilled and experienced professionals across diverse technology domains.',
      'Ability to quickly scale resources based on evolving business requirements.',
      'Streamlined sourcing, screening and onboarding processes for quick fulfilment.',
      'Structured technical and behavioural screening to ensure the right fit for every requirement.',
      'Contract Staffing, Contract-to-Hire, Permanent Hiring, Managed Teams and Project-Based solutions.',
      'Experience supporting clients across IT, Semiconductors, Automotive, Oil & Gas, Healthcare and other sectors.',
      'Standardized processes and governance supported by industry-recognized certifications.',
      'Dedicated engagement and ongoing support focused on long-term client relationships.',
      'Presence across multiple geographies enabling access to a wider talent ecosystem.',
    ],
  ],
  [
    '4 Capability portfolio',
    '/services/',
    [
      'Weighted toward AI/ML, data engineering and digital delivery — talent is one part of a broader technology partnership.',
      'by delivery focus',
      '30% Data, AI & Analytics',
      '20% Digital Engineering',
      '20% Cloud, DevOps & Security',
      '10% Capability Engineering',
      '20% Technology Workforce Solutions',
      'Cloud Engineering · DevOps · Automation · Cybersecurity · DevSecOps',
      'CoE Setup · Skill Development · Competency Development · Technology Capability Building',
      'Resource Augmentation · Contract Staffing · Permanent Hiring · Dedicated Teams',
    ],
  ],
  [
    '1 Cover, 5 Healthcare, 7 Focus sectors',
    '/industries/',
    [
      'Powering Data, AI, Digital Engineering & Technology Talent for Next-Generation Healthcare',
      'AI/ML · Data Engineering · Analytics · Cloud · Automation · Digital Engineering · Technology Workforce',
      'ETL / ELT',
      'Data Warehousing',
      'Data Science',
      'API & Microservices',
      'Process Digitization',
      'Decision Support',
      'Technology capabilities applicable to healthcare operations and digital transformation.',
      'Chip design, embedded systems, VLSI & fabrication talent',
      'Healthcare technology, data & analytics, AI/ML, digital health & specialized talent',
      'Upstream, downstream, drilling & subsurface',
      'Banking, financial services & insurance talent & tech',
      'Digital platforms, smart governance & public sector technology solutions',
      'Also serving Automotive, Railways, Healthcare and Engineering clients globally.',
    ],
  ],
  [
    '6 Engineering talent',
    '/services/ai-data/',
    [
      'Business Analysts 12',
      'Data Engineers 28',
      'Data Analyst 15',
      'AI/ML Engineers 30',
      'GenAI Engineers 15',
      'AI/ML (NLP, Deep Learning) 40',
      'Data Analysis Trends 20',
      'Reporting/Dashboard 15',
      'Data Monetization – ELT 15',
      'Risk/Financial Models 10',
    ],
  ],
  [
    '14 Clients & testimonials',
    '/work/',
    [
      'I’m very happy with the services rendered by Lakshya and hope to continue the same in future.',
      'Srinivasa Murthy Project Director, Financial Product (French Company)',
      'T. Velan Project Director, Embedded & VLSI (AMD)',
      'I really want to congratulate Lakshya team for their remarkable performance.',
      'Srikanth Director of ePragati (E-Governance Project)',
    ],
  ],
  [
    '16 Global offices',
    '/contact/',
    [
      'partner@lakshya-soft.com',
      'www.lakshya-soft.com',
      '3rd Floor, Plot No.14, Rohini Layout Road, Madhapur, Hyderabad, Telangana 500081',
      'Dubai Silicon Oasis, DDP, Building A1, Dubai',
      'Office 317 Boundary House, Cricket Field Road, Uxbridge, England, UB8 1QG',
      '39111 Six Mile Rd, Ste 165, Livonia, MI 48152',
      '2 Venture Drive, #19-21, Vision Exchange, Singapore 608526',
    ],
  ],
];

const squash = (text: string) =>
  text.replace(/[’‘]/g, "'").replace(/\s+/g, ' ').toLowerCase();
const read = (page: Page) =>
  page
    .locator('main')
    .evaluate((main: HTMLElement) => main.innerText)
    .then(squash);

for (const [deckPage, route, facts] of deck)
  test(`profile deck page ${deckPage} is on ${route}`, async ({ page }) => {
    await page.route('https://maps.google.com/**', (route) =>
      route.fulfill({ body: 'Map' }),
    );
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    const text = await read(page);
    expect(facts.filter((fact) => !text.includes(squash(fact)))).toEqual([]);
  });

test('headline figures say the same thing everywhere', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const text = await read(page);
  for (const stale of ['projects worldwide', '99%', 'client satisfaction'])
    expect(text).not.toContain(stale);
  await expect(page.locator('[data-console]')).toContainText('Professionals');
  await expect(page.locator('[data-metric="350+"]')).toContainText(
    'Professionals',
  );
  await expect(page.getByRole('contentinfo')).toContainText(
    'Rohini Layout Road',
  );
});

test('each use case opens from its homepage link', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const cases = page.getByRole('navigation', { name: 'Project case studies' });
  await expect(cases.getByRole('link')).toHaveCount(4);
  await cases.getByRole('link', { name: /Reliance/ }).click();
  await expect(page).toHaveURL(/\/work\/#reliance-ai-data$/);
  const story = page.locator('#reliance-ai-data');
  await expect(story).toHaveAttribute('open', '');
  await expect(story.locator('summary')).toBeInViewport();
  await expect(
    story.getByText('Flexible workforce model enabling resource ramp-up'),
  ).toBeVisible();
});

test('partner, membership, certification and client logos all load', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [route, names] of [
    [
      '/company/#certifications',
      [
        'London & Partners',
        'Microsoft Cloud Solution Provider',
        'techUK',
        'NASSCOM member',
        'London Chamber of Commerce and Industry',
        'Dun & Bradstreet D-U-N-S Registered',
        'ISO 27001:2022',
        'ISO 9001:2015',
        'ISO 45001:2018',
        'ISO/TC-260',
      ],
    ],
    [
      '/work/#clients',
      [
        'Microsoft',
        'Procurement Partners',
        'Andhra Pradesh State Government',
        'Reliance Industries Limited',
        'AMD',
        'Atos',
        'ARX Smart Minds',
        'Italferr',
        'ePragati',
      ],
    ],
  ] as const) {
    await page.goto(route);
    for (const name of names) {
      const logo = page.getByRole('img', { name, exact: true });
      await logo.scrollIntoViewIfNeeded();
      await expect(logo).toHaveJSProperty('complete', true);
      expect(
        await logo.evaluate((image: HTMLImageElement) => image.naturalWidth),
      ).toBeGreaterThan(0);
    }
  }
});
