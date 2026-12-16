import { describe, expect, it } from 'vitest';

import {
  BOOKING_OFFERS,
  BOOKING_PLACEMENTS,
  BOOKING_URL,
  FIT_CALL_MINUTES,
  FOUNDING_OFFERS,
  bookingLabels,
  bookingOfferOptionLabels,
  getBookingEventName,
  getBookingHref,
  getFoundingOfferPlacement,
  offerLabels,
} from './booking';
import { LOCALES } from './i18n';

describe('booking helpers', () => {
  it('gives every placement a unique Umami event name within the 50-character limit', () => {
    const names = BOOKING_PLACEMENTS.map(getBookingEventName);

    expect(new Set(names).size).toBe(BOOKING_PLACEMENTS.length);
    expect(names.every((name) => name.startsWith('book-call-') && name.length <= 50)).toBe(true);
  });

  it('uses the canonical offer option labels for Cal.com', () => {
    expect(bookingOfferOptionLabels).toEqual({
      intentutorapcs: 'APCS 衝刺',
      intentutorepo: '學習歷程陪跑',
      genesiskills: 'AI 轉型顧問',
      lifecogamer: '能量管理教練',
      gatheread: '讀書私董會',
    });
    expect(BOOKING_OFFERS.filter((offer) => offer.startsWith('intentutor'))).toEqual([
      'intentutorapcs',
      'intentutorepo',
    ]);
  });

  it('names every offer in every locale', () => {
    for (const locale of LOCALES) {
      for (const offer of BOOKING_OFFERS) {
        expect(offerLabels[locale][offer].trim()).not.toBe('');
      }
    }
  });

  it('gives each Founding offer its own placement and keeps 學習歷程陪跑 reserved', () => {
    for (const offer of FOUNDING_OFFERS) {
      expect(BOOKING_PLACEMENTS).toContain(getFoundingOfferPlacement(offer));
    }

    expect(FOUNDING_OFFERS).not.toContain('intentutorepo');
    expect(BOOKING_PLACEMENTS).not.toContain('founding-intentutorepo');
  });

  it('links to the Cal.com fit call with placement attribution', () => {
    const url = new URL(getBookingHref('header'));

    expect(`${url.origin}${url.pathname}`).toBe(BOOKING_URL);
    expect(url.searchParams.get('utm_source')).toBe('klkuo.guru');
    expect(url.searchParams.get('utm_content')).toBe('header');
    expect(url.searchParams.has('offer')).toBe(false);
  });

  it('prefills the offer question with the exact Cal.com option label', () => {
    for (const offer of FOUNDING_OFFERS) {
      const url = new URL(getBookingHref(getFoundingOfferPlacement(offer), offer));

      expect(url.searchParams.get('offer')).toBe(bookingOfferOptionLabels[offer]);
      expect(url.searchParams.get('utm_content')).toBe(`founding-${offer}`);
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
