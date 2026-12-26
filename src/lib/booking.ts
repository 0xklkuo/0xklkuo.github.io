import type { Locale } from './i18n';

// Fit check before every free session (decisions Q135 and Q142, 2026-12-19):
// 1. Entry: every site button opens one Formbricks link survey (the fit check).
// 2. Fit check: the survey branches on the offer question (APCS questions or the shared ones),
//    then asks "reply by email" (ending message) or "talk" (an embedded Cal.com fit-call scheduler).
// 3. Invitation: free-session events are hidden in Cal.com and shared only after KL confirms a fit.
//    The site never links to a free session.
//
// Paste the survey's public link from Formbricks (Share → copy link).
// The placeholder guard test fails until it is real, so nothing ships half-set.
export const FIT_CHECK_FORM_URL = 'https://app.formbricks.com/s/cmxtlk3qm08d301wenl713nq8';

// The call option inside the fit check. Older posts link here directly.
export const FIT_CALL_URL = 'https://cal.com/klkuo/fit-call';
export const FIT_CALL_MINUTES = 20;

// Must match the offer question's code in Formbricks and its option labels exactly,
// or Formbricks ignores the prefill and the visitor picks the offer themselves.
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
  en: { label: 'Let’s chat', newTabHint: '(opens the fit-check form in a new tab)' },
  zh: { label: '聊聊看', newTabHint: '（在新分頁開啟適配表單）' },
};

// Event names keep the original book-call- prefix so Umami history stays comparable.
export function getBookingEventName(placement: BookingPlacement): string {
  return `book-call-${placement}`;
}

export function getFoundingOfferPlacement(offer: FoundingOffer): BookingPlacement {
  return `founding-${offer}`;
}

export function getBookingHref(placement: BookingPlacement, offer?: BookingOffer): string {
  const url = new URL(FIT_CHECK_FORM_URL);

  if (offer) {
    url.searchParams.set(BOOKING_OFFER_QUESTION_ID, bookingOfferOptionLabels[offer]);
    // Formbricks skips a question already answered through the link.
    url.searchParams.set('skipPrefilled', 'true');
  }

  url.searchParams.set('utm_source', 'klkuo.guru');
  url.searchParams.set('utm_content', placement);

  return url.toString();
}
