import { describe, expect, it } from 'vitest';

import { RESERVED_BLOG_SLUGS } from './blog';
import { LOCALES } from './i18n';
import {
  getFooterNavigation,
  getPrimaryNavigation,
  siteContent,
  socialLinks,
} from './site-content';

describe('site content helpers', () => {
  it('limits the header to Home, About, and Founding for each locale', () => {
    for (const locale of LOCALES) {
      expect(getPrimaryNavigation(locale).map((item) => item.href)).toEqual([
        `/${locale}/`,
        `/${locale}/about/`,
        `/${locale}/founding/`,
      ]);
      expect(getPrimaryNavigation(locale).every((item) => item.label.trim().length > 0)).toBe(true);
    }
  });

  it('keeps Terms, Privacy, and the field notes in the footer', () => {
    for (const locale of LOCALES) {
      expect(getFooterNavigation(locale).map((item) => item.href)).toEqual([
        `/${locale}/terms/`,
        `/${locale}/privacy/`,
        `/${locale}/blog/`,
      ]);
    }

    expect(getFooterNavigation('zh')[2]?.label).toBe('實戰筆記');
  });

  it('reserves every fixed page slug from blog posts', () => {
    for (const slug of ['about', 'founding', 'privacy', 'terms', 'blog', 'tag']) {
      expect(RESERVED_BLOG_SLUGS).toContain(slug);
    }
  });

  it('keeps locale content structures in parity and social links explicit', () => {
    expect(siteContent.en.blog.keywords.length).toBeGreaterThan(0);
    expect(siteContent.zh.blog.keywords.length).toBeGreaterThan(0);
    expect(Object.keys(siteContent.en.nav)).toEqual(Object.keys(siteContent.zh.nav));

    expect(new Set(socialLinks.map((link) => link.href)).size).toBe(socialLinks.length);
    expect(socialLinks.every((link) => link.href.startsWith('https://'))).toBe(true);
    expect(socialLinks.every((link) => link.label.trim().length > 0)).toBe(true);
  });
});
