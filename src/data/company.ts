/**
 * Company facts from the management-approved profile deck (Lakshya company
 * profile, September 2026). Every page reads them from here, so an address,
 * a figure or a client can only ever say one thing across the site.
 */
export const overview =
  'Lakshya is a global technology, consulting and workforce solutions partner enabling organizations to build scalable digital, data and AI capabilities.';

export const positioning =
  'Powering Data, AI, Digital Engineering & Technology Talent for Next-Generation Healthcare';

export const capabilities = [
  'AI/ML',
  'Data Engineering',
  'Analytics',
  'Cloud',
  'Automation',
  'Digital Engineering',
  'Technology Workforce',
];

export const coreStrengths = [
  'AI & ML',
  'Data Engineering',
  'Analytics',
  'Digital Engineering',
  'Cloud',
  'Automation',
  'Cybersecurity',
  'Technology Workforce',
];

export const offices = [
  {
    country: 'India',
    label: 'India (HQ)',
    place: 'Hyderabad, India (HQ)',
    address:
      '3rd Floor, Plot No.14, Rohini Layout Road, Madhapur, Hyderabad, Telangana 500081',
  },
  {
    country: 'UAE',
    label: 'UAE',
    place: 'Dubai Silicon Oasis, UAE',
    address: 'Dubai Silicon Oasis, DDP, Building A1, Dubai',
  },
  {
    country: 'UK',
    label: 'UK',
    place: 'Uxbridge, England, UK',
    address:
      'Office 317 Boundary House, Cricket Field Road, Uxbridge, England, UB8 1QG',
  },
  {
    country: 'USA',
    label: 'USA',
    place: 'Livonia, Michigan, USA',
    address: '39111 Six Mile Rd, Ste 165, Livonia, MI 48152',
  },
  {
    country: 'Singapore',
    label: 'Singapore',
    place: 'Vision Exchange, Singapore',
    address: '2 Venture Drive, #19-21, Vision Exchange, Singapore 608526',
  },
];

/** Joins a short list; the separator stays with the item before it. */
export const inline = (items: string[], mark = '·') =>
  items.join(`\u00a0${mark} `);

export const countries = inline(offices.map(({ country }) => country));

export const emails = {
  business: 'contact@lakshya-soft.com',
  partners: 'partner@lakshya-soft.com',
  careers: 'hr@lakshya-soft.com',
};

export const certifications = [
  ['27001', 'ISO 27001:2022'],
  ['9001', 'ISO 9001:2015'],
  ['45001', 'ISO 45001:2018'],
  ['tc260', 'ISO/TC-260'],
];

/** Headline figures: the hero console, the profile and the metrics band. */
export const figures = {
  countries: String(offices.length),
  professionals: '350+',
  certifications: String(certifications.length),
};

export const topClients = [
  ['microsoft', 'Microsoft'],
  ['procurement', 'Procurement Partners'],
  ['ap-government', 'Andhra Pradesh State Government'],
  ['reliance', 'Reliance Industries Limited'],
  ['amd', 'AMD'],
  ['atos', 'Atos'],
  ['arx', 'ARX Smart Minds'],
  ['italferr', 'Italferr'],
  ['epragati', 'ePragati'],
];
