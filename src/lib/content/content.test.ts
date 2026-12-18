import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { FIT_CALL_MINUTES, FOUNDING_OFFERS, bookingLabels, offerLabels } from '../booking';
import { LOCALES } from '../i18n';
import { siteContent } from '../site-content';
import { APCS_DISCLAIMER_ZH, foundingContent } from './founding';
import { homeContent } from './home';

// Q87: no prices on any public page before February 2027.
const PRICE_PATTERN =
  /NT\$|\$\s?\d|\d[\d,]*\s*元|元\s*\/|per (hour|lesson|session)|每(小時|堂)\s*\d/i;

const publicPageFiles = [
  'src/pages/zh/about.mdx',
  'src/pages/en/about.mdx',
  'src/pages/zh/terms.md',
  'src/pages/en/terms.md',
  'src/pages/zh/privacy.md',
  'src/pages/en/privacy.md',
];

// Short or old offer names that must always carry their full suffix.
const STALE_OFFER_NAME_PATTERN =
  /能量管理(?!教練)|AI 轉型(?!顧問)|[Ee]nergy management(?! coaching)|AI transformation(?! advisory)|APCS Prep/;

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') {
    return [value];
  }

  if (Array.isArray(value)) {
    return value.flatMap(collectStrings);
  }

  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }

  return [];
}

describe('public copy guardrails', () => {
  it('never shows a price on Home, Founding, About, Terms, or Privacy', () => {
    const copy = [...collectStrings(homeContent), ...collectStrings(foundingContent)];

    expect(copy.filter((text) => PRICE_PATTERN.test(text))).toEqual([]);

    for (const file of publicPageFiles) {
      expect(readFileSync(file, 'utf8')).not.toMatch(PRICE_PATTERN);
    }
  });

  it('keeps the APCS non-affiliation notice and the no-guarantee line on Founding', () => {
    expect(foundingContent.zh.intentutorapcs.disclaimer).toBe(APCS_DISCLAIMER_ZH);
    expect(foundingContent.zh.intentutorapcs.details.join('')).toContain('不保證級分、分數或錄取');
    expect(foundingContent.en.intentutorapcs.details.join('')).toMatch(/No guaranteed levels/);
    expect(foundingContent.en.intentutorapcs.disclaimer).toMatch(/not affiliated/);
  });

  it('uses the canonical offer names everywhere', () => {
    const copy = [...collectStrings(homeContent), ...collectStrings(foundingContent)];

    expect(copy.filter((text) => STALE_OFFER_NAME_PATTERN.test(text))).toEqual([]);

    for (const file of publicPageFiles) {
      expect(readFileSync(file, 'utf8')).not.toMatch(STALE_OFFER_NAME_PATTERN);
    }

    for (const locale of LOCALES) {
      expect(foundingContent[locale].intentutorapcs.title).toContain(
        offerLabels[locale].intentutorapcs,
      );

      for (const offer of foundingContent[locale].adults.offers) {
        expect(offer.category).toBe(offerLabels[locale][offer.offer]);
      }
    }
  });

  it('keeps the Life Cogamer non-medical notice in every locale', () => {
    for (const locale of LOCALES) {
      const lifeCogamer = foundingContent[locale].adults.offers.find(
        (offer) => offer.offer === 'lifecogamer',
      );

      expect(lifeCogamer?.note).toBeTruthy();
    }

    expect(foundingContent.zh.adults.offers.find((o) => o.offer === 'lifecogamer')?.note).toContain(
      '不提供醫療建議',
    );
  });

  it('lists the three standby offers in the same order in every locale', () => {
    const standbyOffers = FOUNDING_OFFERS.filter((offer) => offer !== 'intentutorapcs');

    for (const locale of LOCALES) {
      expect([...foundingContent[locale].adults.offers.map((offer) => offer.offer)].sort()).toEqual(
        [...standbyOffers].sort(),
      );
    }

    expect(foundingContent.en.adults.offers.map((offer) => offer.offer)).toEqual(
      foundingContent.zh.adults.offers.map((offer) => offer.offer),
    );
  });

  it('keeps zh and en copy structurally in parity', () => {
    const shape = (locale: (typeof LOCALES)[number]) => ({
      homeFoundingLines: homeContent[locale].founding.lines.length,
      homeAboutLines: homeContent[locale].about.lines.length,
      apcsPains: foundingContent[locale].intentutorapcs.pains.length,
      apcsStrategy: foundingContent[locale].intentutorapcs.strategy.length,
      apcsSessionItems: foundingContent[locale].intentutorapcs.sessionItems.length,
      apcsDetails: foundingContent[locale].intentutorapcs.details.length,
      startSteps: foundingContent[locale].start.steps.length,
      exchangeItems: foundingContent[locale].exchange.items.length,
      whyMePoints: foundingContent[locale].whyMe.points.map((point) => point.body.length),
      whyMeClosing: foundingContent[locale].whyMe.closing.length,
    });

    expect(shape('en')).toEqual(shape('zh'));
  });

  it('states the fit-call length from the booking config', () => {
    for (const locale of LOCALES) {
      expect(foundingContent[locale].closing.body).toContain(String(FIT_CALL_MINUTES));
      expect(foundingContent[locale].intentutorapcs.nextStep).toContain(String(FIT_CALL_MINUTES));
      expect(foundingContent[locale].start.steps.join('')).toContain(String(FIT_CALL_MINUTES));
    }
  });

  // Fit check before every free session (2026-12-19): the page says so, by form, chat, or message.
  it('explains the fit check before any free session in every locale', () => {
    for (const locale of LOCALES) {
      const steps = foundingContent[locale].start.steps.join('');

      expect(steps).toContain(bookingLabels[locale].label);
      expect(foundingContent[locale].start.note).toMatch(/Threads/);
    }

    expect(foundingContent.zh.hero.body).toContain('適不適合');
    expect(foundingContent.zh.intentutorapcs.nextStep).toContain('3 分鐘');
    expect(foundingContent.zh.start.steps.join('')).toContain('48 小時');
  });

  it('keeps the Home work-hours claim consistent with the About page', () => {
    const aboutZh = readFileSync('src/pages/zh/about.mdx', 'utf8');

    expect(aboutZh).toContain('將近 100 小時');
    expect(homeContent.zh.about.lines.join('')).toContain('將近 100 小時');
    expect(collectStrings(foundingContent.zh.whyMe).join('')).toContain('將近 100 小時');
    expect(collectStrings(foundingContent.zh.whyMe).join('')).toContain('每週約 20 小時');
  });

  // Offer headlines follow the legacy pattern: who leads | what you get (decision Q143).
  it('keeps each offer headline on its legacy hook', () => {
    expect(foundingContent.zh.intentutorapcs.title).toContain('工程師帶你升學');

    const hooks: Record<string, string> = {
      gatheread: '各路強者助你破局',
      lifecogamer: '斜槓老爸帶練升級',
      genesiskills: '產品人陪你設計',
    };

    for (const offer of foundingContent.zh.adults.offers) {
      expect(offer.headline).toContain(hooks[offer.offer]);
    }

    for (const offer of foundingContent.en.adults.offers) {
      expect(offer.headline.trim()).not.toBe('');
    }
  });

  // KL's wording (Q144): why he registered, never a bare "I registered for 3/14".
  it('explains why KL registered for APCS', () => {
    const zh = collectStrings(foundingContent.zh).join('');

    expect(zh).toContain('研究 APCS 時發現誰都能報名，所以我也報了，先幫學生把坑踩過一遍');
    expect(zh).not.toMatch(/我自己也報了|我也報了 3\/14/);
  });

  // Why-me makes claims about KL: no guarantees, superlatives, or leave details (gate G3).
  it('keeps the Founding why-me section free of guarantees, superlatives, and leave details', () => {
    const banned =
      /保證|名師|唯一|第一|最好|育嬰|留職|guarantee|\bbest\b|\bonly\b|number one|parental leave/i;

    for (const locale of LOCALES) {
      expect(
        collectStrings(foundingContent[locale].whyMe).filter((text) => banned.test(text)),
      ).toEqual([]);
    }
  });

  it('localizes the site description', () => {
    expect(siteContent.zh.description).toContain('老爸三刀流');
    expect(siteContent.en.description).not.toMatch(/[\u4e00-\u9fff]/);
  });
});
