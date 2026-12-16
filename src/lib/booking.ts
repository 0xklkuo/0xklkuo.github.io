import type { Locale } from './i18n';

export const BOOKING_URL = 'https://cal.com/klkuo/fit-call';
export const FIT_CALL_MINUTES = 20;

// Must match the Cal.com booking question identifier and its option labels exactly,
// or Cal.com silently ignores the prefill.
export const BOOKING_OFFER_QUESTION_ID = 'offer';

export const BOOKING_OFFERS = [
  'intentutorapcs',
  'intentutorepo',
  'genesiskills',
  'lifecogamer',
  'gatheread',
] as const;
export type BookingOffer = (typeof BOOKING_OFFERS)[number];

// Offers with their own block and booking button on the Founding page.
// intentutorepo (學習歷程陪跑) is reserved: add it here, to BOOKING_PLACEMENTS,
// and to the Founding copy when the offer opens.
export const FOUNDING_OFFERS = [
  'intentutorapcs',
  'genesiskills',
  'lifecogamer',
  'gatheread',
] as const satisfies readonly BookingOffer[];
export type FoundingOffer = (typeof FOUNDING_OFFERS)[number];

// The canonical zh offer names, shared by the Cal.com options and the site copy.
export const bookingOfferOptionLabels: Record<BookingOffer, string> = {
  intentutorapcs: 'APCS 衝刺',
  intentutorepo: '學習歷程陪跑',
  genesiskills: 'AI 轉型顧問',
  lifecogamer: '能量管理教練',
  gatheread: '讀書私董會',
};

export const offerLabels: Record<Locale, Record<BookingOffer, string>> = {
  zh: bookingOfferOptionLabels,
  en: {
    intentutorapcs: 'APCS prep',
    intentutorepo: 'Learning portfolio coaching',
    genesiskills: 'AI transformation advisory',
    lifecogamer: 'Energy management coaching',
    gatheread: 'Book mastermind',
  },
};

export const BOOKING_PLACEMENTS = [
  'header',
  'home-hero',
  'about',
  'founding-top',
  'founding-intentutorapcs',
  'founding-genesiskills',
  'founding-lifecogamer',
  'founding-gatheread',
  'founding-bottom',
] as const;
export type BookingPlacement = (typeof BOOKING_PLACEMENTS)[number];

export const bookingLabels: Record<Locale, { label: string; newTabHint: string }> = {
  en: { label: 'Book a chat', newTabHint: '(opens Cal.com in a new tab)' },
  zh: { label: '預約聊聊', newTabHint: '（在新分頁開啟 Cal.com）' },
};

export function getBookingEventName(placement: BookingPlacement): string {
  return `book-call-${placement}`;
}

export function getFoundingOfferPlacement(offer: FoundingOffer): BookingPlacement {
  return `founding-${offer}`;
}

export function getBookingHref(placement: BookingPlacement, offer?: BookingOffer): string {
  const url = new URL(BOOKING_URL);

  if (offer) {
    url.searchParams.set(BOOKING_OFFER_QUESTION_ID, bookingOfferOptionLabels[offer]);
  }

  url.searchParams.set('utm_source', 'klkuo.guru');
  url.searchParams.set('utm_content', placement);

  return url.toString();
}
