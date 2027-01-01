import { getLocalizedPath, type Locale } from './i18n';

export type SocialIconName = 'brand-x' | 'brand-github' | 'brand-threads' | 'brand-linkedin';

export type SocialLink = {
  href: string;
  label: string;
  icon: SocialIconName;
};

type Link = {
  href: string;
  label: string;
};

type LocaleContent = {
  description: string;
  nav: {
    home: string;
    about: string;
    founding: string;
    blog: string;
    privacy: string;
    terms: string;
    toggleThemeToDark: string;
    toggleThemeToLight: string;
  };
  blog: {
    eyebrow: string;
    title: string;
    description: string;
    keywords: string[];
    emptyTitle: string;
    emptyBody: string;
    readPost: string;
    authorLabel: string;
    publishedLabel: string;
    updatedLabel: string;
    minutesRead: string;
    tagPageEyebrow: string;
    tagPageTitlePrefix: string;
    tagPageDescriptionPrefix: string;
    relatedTitle: string;
    backToIndex: string;
  };
  footer: {
    rights: string;
  };
};

export const socialLinks: SocialLink[] = [
  { href: 'https://x.com/0xklkuo', label: 'X', icon: 'brand-x' },
  { href: 'https://github.com/0xklkuo', label: 'GitHub', icon: 'brand-github' },
  { href: 'https://threads.net/@0xklkuo', label: 'Threads', icon: 'brand-threads' },
  { href: 'https://linkedin.com/in/0xklkuo', label: 'LinkedIn', icon: 'brand-linkedin' },
];

export const siteContent: Record<Locale, LocaleContent> = {
  en: {
    description:
      'An engineer dad with three swords: self × family × business. Always trying to play life as an infinite game, often stuck in finite ones. Breakthrough plays for busy professionals and parents. Founding players wanted.',
    nav: {
      home: 'Home',
      about: 'About',
      founding: 'Founding',
      blog: 'Field Notes',
      privacy: 'Privacy',
      terms: 'Terms',
      toggleThemeToDark: 'Switch to dark mode',
      toggleThemeToLight: 'Switch to light mode',
    },
    blog: {
      eyebrow: 'Field notes',
      title: 'Field Notes',
      description:
        'Notes on clarity, systems, technology, and the infinite game—for people done with generic productivity advice.',
      keywords: ['field notes', 'clarity', 'systems', 'mastery', 'infinite game'],
      emptyTitle: 'More field notes are coming.',
      emptyBody:
        'I’m restoring the archive and writing new essays for readers who want practical systems, not recycled hacks.',
      readPost: 'Read note',
      authorLabel: 'Author',
      publishedLabel: 'Published',
      updatedLabel: 'Updated',
      minutesRead: 'min read',
      tagPageEyebrow: 'Tag',
      tagPageTitlePrefix: 'Tag',
      tagPageDescriptionPrefix: 'Posts filed under',
      relatedTitle: 'Keep playing',
      backToIndex: 'Back to field notes',
    },
    footer: {
      rights: `© ${new Date().getFullYear()} KL KUO. All rights reserved.`,
    },
  },
  zh: {
    description:
      '工程師老爸三刀流：自我 × 家庭 × 事業。總想把人生玩成無限遊戲，卻常困在有限賽局。為爆忙專業父母打造的破局解方，創始玩家招募中。',
    nav: {
      home: '首頁',
      about: '關於',
      founding: '創始玩家',
      blog: '實戰筆記',
      privacy: '隱私政策',
      terms: '使用條款',
      toggleThemeToDark: '切換為深色模式',
      toggleThemeToLight: '切換為淺色模式',
    },
    blog: {
      eyebrow: '實戰筆記',
      title: '實戰筆記',
      description: '寫給受夠泛用生產力建議的人：關於清晰、系統、科技，以及怎麼把人生玩成長局。',
      keywords: ['實戰筆記', '清晰', '系統', '掌握', '無限賽局'],
      emptyTitle: '更多實戰筆記正在路上。',
      emptyBody: '我會持續補回舊文，也寫新的文章，給那些想要實用系統，而不是舊瓶裝新酒建議的人。',
      readPost: '閱讀這則筆記',
      authorLabel: '作者',
      publishedLabel: '發布',
      updatedLabel: '更新',
      minutesRead: '分鐘閱讀',
      tagPageEyebrow: '標籤',
      tagPageTitlePrefix: '標籤',
      tagPageDescriptionPrefix: '收錄於',
      relatedTitle: '繼續玩下去',
      backToIndex: '返回實戰筆記',
    },
    footer: {
      rights: `© ${new Date().getFullYear()} KL KUO。保留所有權利。`,
    },
  },
};

export function getPrimaryNavigation(locale: Locale): Link[] {
  const labels = siteContent[locale].nav;

  return [
    { href: getLocalizedPath(locale), label: labels.home },
    { href: getLocalizedPath(locale, 'about'), label: labels.about },
    { href: getLocalizedPath(locale, 'founding'), label: labels.founding },
  ];
}

export function getFooterNavigation(locale: Locale): Link[] {
  const labels = siteContent[locale].nav;

  return [
    { href: getLocalizedPath(locale, 'terms'), label: labels.terms },
    { href: getLocalizedPath(locale, 'privacy'), label: labels.privacy },
    { href: getLocalizedPath(locale, 'blog'), label: labels.blog },
  ];
}
