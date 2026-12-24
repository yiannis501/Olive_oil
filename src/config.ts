// Everything Yiannis may need to change lives in this one file.
// Replace each value marked TODO before the site goes live.

export const shop = {
  name: 'Diapontia',
  tagline: 'Extra virgin olive oil from our family grove in Corfu',
  email: 'hello@diapontia.co.uk', // TODO: a mailbox you check every day
  instagram: 'https://www.instagram.com/diapontia', // TODO: confirm the handle

  // Shown on every page footer. A UK Ltd must show these on its website.
  company: {
    legalName: 'Diapontia Ltd', // TODO: exact name from Companies House
    number: '00000000', // TODO: company number
    registeredOffice: 'Registered office address, Town, Postcode', // TODO
  },

  // Christmas order window. Set `open` to true and update the dates next year.
  christmas: {
    open: false,
    dispatch: '15 to 17 December',
    lastOrder: '14 December',
  },
  normalDispatch: 'within 3 working days',
};

export const product = {
  name: 'Diapontia Extra Virgin Olive Oil',
  size: '750 ml',
  price: 35,
  batch: 100, // bottles in this batch
  soldOut: false, // set to true when the last bottle is ordered
};

// Stripe Payment Links. Create them in the Stripe dashboard
// (Payment Links, New) and paste the https://buy.stripe.com/... URLs here.
// See SETUP.md for the exact settings. Until a link is pasted, its button
// opens the "orders open soon" page.
export const buy = {
  one: { label: '1 bottle', price: 35, url: 'https://buy.stripe.com/TODO_one_bottle' },
  two: { label: '2 bottles', price: 70, url: 'https://buy.stripe.com/TODO_two_bottles' },
};

export const buyHref = (link: { url: string }) => (link.url.includes('TODO') ? '/opening-soon/' : link.url);

// Must match the shipping rates set on the Stripe Payment Links.
export const postage = [
  { what: '1 bottle, Royal Mail Tracked 48', price: 5.95 },
  { what: '2 bottles, Royal Mail Tracked 48', price: 7.95 },
];

// Products that are planned but not on sale. Set to false to hide them, and
// the Grove Club page, everywhere.
export const showComingNext = true;

// Optional: a Tally or Google form for the waitlist. While it is empty, the
// waitlist buttons open an email instead.
export const waitlistUrl = '';
export const waitlistHref = (about: string) =>
  waitlistUrl || `mailto:${shop.email}?subject=${encodeURIComponent(`Tell me about ${about}`)}`;

// The line that runs across the top of every page.
export const ticker = [
  { text: `First UK batch: ${product.batch} bottles`, href: '/shop/bottle/' },
  { text: `UK delivery from £${postage[0].price.toFixed(2)}`, href: '/delivery/' },
  { text: 'From our family grove in Corfu', href: '/story/' },
  ...(showComingNext ? [{ text: 'Coming next: the Grove Club', href: '/club/' }] : []),
];
