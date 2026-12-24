// The photos the site needs. Save each one in src/photos/ with the file name
// on the left (for example src/photos/mum-in-the-grove.jpg). The site picks it
// up on the next build and makes the smaller sizes. See PHOTOS.md.
//
// `standIn` names a free stock photo used until the real one exists. Only
// photos of the place, the fruit and the press have one: a photo of the
// family or the family's own trees is never faked.
import type { ImageMetadata } from 'astro';

interface Slot { alt: string; brief: string; standIn?: { file: string; alt: string } }

export const photos = {
  'coast': {
    alt: 'The view from the grove over the sea',
    brief: 'The view from the grove over the sea, early or late in the day. Landscape.',
    standIn: { file: 'stand-in-coast', alt: 'Evening light on the green headland and twin bays of Porto Timoni, north-west Corfu' },
  },
  'cape': {
    alt: 'The north-west tip of Corfu from the air',
    brief: 'The coast near the grove from high up.',
    standIn: { file: 'stand-in-cape', alt: 'The white clay cliffs of Cape Drastis seen from the air, with turquoise sea on both sides' },
  },
  'olives': {
    alt: 'Olives on one of our trees',
    brief: 'Olives on the branch with the sun behind them. Landscape.',
    standIn: { file: 'stand-in-olives', alt: 'Olives on the branch with low sun behind them' },
  },
  'press': {
    alt: 'Fresh oil running from the press',
    brief: 'Fresh oil running from the spout at the press.',
    standIn: { file: 'stand-in-press', alt: 'Fresh olive oil running from a steel spout' },
  },
  'branch': {
    alt: 'A branch from the grove',
    brief: 'One branch with olives, close up. Upright.',
    standIn: { file: 'stand-in-branch', alt: 'An olive branch with green fruit' },
  },
  'mum-in-the-grove': {
    alt: 'My mother walking between the old olive trees in our grove in Corfu',
    brief: 'Mum among the trees, landscape, the whole tree around her, soft morning or late-afternoon light.',
  },
  'grove-and-islands': {
    alt: 'The grove looking out over the Ionian Sea to the Diapontian islands',
    brief: 'Wide view: the trees in front, the sea and the islands on the horizon.',
  },
  'mum-hands': {
    alt: 'My mother’s hands holding freshly picked olives',
    brief: 'Close-up of hands with olives or on the bark of a tree. Upright.',
  },
  'old-trunk': {
    alt: 'The twisted trunk of one of the oldest trees in the grove',
    brief: 'The oldest trunk you have, close, filling the frame. Upright.',
  },
  'harvest-nets': {
    alt: 'Nets spread under the trees at harvest',
    brief: 'Harvest day: nets on the ground, people working, olives falling.',
  },
  'family-archive': {
    alt: 'An old family photograph taken in the grove',
    brief: 'An old print of the family in the grove, scanned or photographed flat.',
  },
  'at-the-table': {
    alt: 'Our oil poured over bread at the family table',
    brief: 'The family table: bread, oil, a meal. Hands and food, not posed.',
  },
} satisfies Record<string, Slot>;

const files = import.meta.glob<{ default: ImageMetadata }>('./photos/*.{jpg,jpeg,png,webp}', { eager: true });
const find = (name: string) =>
  Object.entries(files).find(([path]) => path.replace(/^.*\/|\.\w+$/g, '') === name)?.[1].default;

export function photo(name: keyof typeof photos) {
  const slot: Slot = photos[name];
  const own = find(name);
  if (own) return { image: own, alt: slot.alt, brief: slot.brief, standIn: false };
  const stock = slot.standIn && find(slot.standIn.file);
  if (stock) return { image: stock, alt: slot.standIn!.alt, brief: slot.brief, standIn: true };
  return { image: undefined, alt: slot.alt, brief: slot.brief, standIn: false };
}
