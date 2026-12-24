// The range shown on the home and shop pages. Only the bottle is on sale.
import { product, showComingNext } from './config';
import bottle from './products/bottle.webp';
import pouch from './products/pouch.webp';
import club from './products/club.webp';
import tin from './products/tin.webp';
import first from './products/first.webp';
import giftbox from './products/giftbox.webp';

export interface Item {
  name: string;
  size: string;
  text: string;
  image: ImageMetadata;
  alt: string;
  href?: string; // no page of its own when empty
  price?: number; // no price means it is not on sale yet
}

const onSale: Item[] = [
  {
    name: 'The Bottle',
    size: '750 ml, dark glass',
    text: 'The one to keep by the hob, and to refill.',
    image: bottle,
    alt: 'A dark green 750 ml bottle of Diapontia with an ivory label showing an olive tree and the islands',
    href: '/shop/bottle/',
    price: product.price,
  },
];

const comingNext: Item[] = [
  {
    name: 'The Grove Club',
    size: 'A bottle, then refills',
    text: 'Oil that turns up before you run out.',
    image: club,
    alt: 'A Diapontia bottle standing beside a refill pouch',
    href: '/club/',
  },
  {
    name: 'The Refill Pouch',
    size: '750 ml, fills the bottle once',
    text: 'Light to post, and nothing to break.',
    image: pouch,
    alt: 'An ivory and green refill pouch with a black cap',
  },
  {
    name: 'The Family Tin',
    size: '3 litres',
    text: 'For kitchens that cook with it every day.',
    image: tin,
    alt: 'A three litre Diapontia tin with a carry handle',
  },
  {
    name: 'First Harvest',
    size: '500 ml, black glass',
    text: 'The first olives of the season, bottled on their own.',
    image: first,
    alt: 'A black 500 ml bottle with a dark green label',
  },
  {
    name: 'Gift the Club',
    size: 'A season or a year of oil',
    text: 'The first bottle arrives in this box.',
    image: giftbox,
    alt: 'A tall dark green gift box with the olive tree in ivory',
  },
];

export const range: Item[] = [...onSale, ...(showComingNext ? comingNext : [])];
