import { describe, expect, it } from 'vitest';

import {
  BOOKING_OFFERS,
  BOOKING_PLACEMENTS,
  BOOKING_URL,
  FIT_CALL_MINUTES,
  bookingLabels,
  bookingOfferOptionLabels,
  getBookingEventName,
  getBookingHref,
  getFoundingOfferPlacement,
} from './booking';
import { LOCALES } from './i18n';

describe('booking helpers', () => {
  it('gives every placement a unique Umami event name within the 50-character limit', () => {
    const names = BOOKING_PLACEMENTS.map(getBookingEventName);

    expect(new Set(names).size).toBe(BOOKING_PLACEMENTS.length);
    expect(names.every((name) => name.startsWith('book-call-') && name.length <= 50)).toBe(true);
  });

  it('maps every offer to its own Founding placement', () => {
    for (const offer of BOOKING_OFFERS) {
      expect(BOOKING_PLACEMENTS).toContain(getFoundingOfferPlacement(offer));
    }
  });

  it('links to the Cal.com fit call with placement attribution', () => {
    const url = new URL(getBookingHref('header'));

    expect(`${url.origin}${url.pathname}`).toBe(BOOKING_URL);
    expect(url.searchParams.get('utm_source')).toBe('klkuo.guru');
    expect(url.searchParams.get('utm_content')).toBe('header');
    expect(url.searchParams.has('offer')).toBe(false);
  });

  it('prefills the offer question with the exact Cal.com option label', () => {
    for (const offer of BOOKING_OFFERS) {
      const url = new URL(getBookingHref(getFoundingOfferPlacement(offer), offer));

      expect(url.searchParams.get('offer')).toBe(bookingOfferOptionLabels[offer]);
    }
  });

  it('keeps the fit call at 20 minutes and labels the button in every locale', () => {
    expect(FIT_CALL_MINUTES).toBe(20);

    for (const locale of LOCALES) {
      expect(bookingLabels[locale].label.trim()).not.toBe('');
      expect(bookingLabels[locale].newTabHint.trim()).not.toBe('');
    }

    expect(bookingLabels.zh.label).toBe('預約聊聊');
  });
});
