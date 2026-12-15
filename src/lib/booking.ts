import type { Locale } from './i18n';

export const BOOKING_URL = 'https://cal.com/klkuo/fit-call';
export const FIT_CALL_MINUTES = 20;

// Must match the Cal.com booking question identifier and its option labels exactly,
// or Cal.com silently ignores the prefill.
export const BOOKING_OFFER_QUESTION_ID = 'offer';

export const BOOKING_OFFERS = ['apcs', 'genesiskills', 'lifecogamer', 'gatheread'] as const;
export type BookingOffer = (typeof BOOKING_OFFERS)[number];

export const bookingOfferOptionLabels: Record<BookingOffer, string> = {
  apcs: 'APCS 衝刺',
  genesiskills: 'AI 轉型顧問',
  lifecogamer: '能量管理',
  gatheread: '讀書私董會',
};

export const BOOKING_PLACEMENTS = [
  'header',
  'home-hero',
  'about',
  'founding-top',
  'founding-apcs',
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

export function getFoundingOfferPlacement(offer: BookingOffer): BookingPlacement {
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
