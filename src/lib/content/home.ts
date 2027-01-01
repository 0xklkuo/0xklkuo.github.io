import type { Locale } from '../i18n';
import { APCS_DISCLAIMER_ZH, foundingContent } from './founding';

export type HomeContent = {
  meta: {
    description: string;
  };
  hero: {
    tagline: string;
    title: string;
  };
  founding: {
    title: string;
    lines: string[];
    note: string;
    disclaimer: string;
    action: string;
  };
  about: {
    title: string;
    lines: string[];
    action: string;
    imageAlt: string;
  };
};

export const homeContent: Record<Locale, HomeContent> = {
  zh: {
    meta: {
      description:
        '為爆忙專業父母打造的破局解方。孩子升學：APCS 衝刺；大人進化：AI 轉型顧問 × 能量管理教練 × 讀書私董會。',
    },
    hero: {
      tagline: '無限玩家',
      title: '為爆忙專業父母打造的破局解方',
    },
    founding: {
      title: '創始玩家招募中',
      lines: [
        '🚀 孩子升學：APCS 衝刺 × 學習歷程陪跑。狂刷題，還是練不上去？免費 50 分鐘 APCS 診斷，看孩子卡在哪，寫下三個月練習路徑。',
        '☄️ 大人進化：AI 轉型顧問 × 能量管理教練 × 讀書私董會，各有一次免費體驗。',
      ],
      note: '2027 年 2 月前，不收任何費用。先回答幾個問題，看看彼此適不適合。',
      disclaimer: APCS_DISCLAIMER_ZH,
      action: '看創始方案',
    },
    about: {
      title: '關於我',
      lines: [
        '工程師老爸三刀流：自我 × 家庭 × 事業。',
        '大學畢業後的頭五年，我一週工作將近 100 小時；後來重整人生、和 AI 深度協作，把工時降到每週約 20 小時。',
        '現在把自己踩過的坑，做成給同樣忙的人的解方。',
      ],
      action: '我的故事',
      imageAlt: 'KL KUO 個人主視覺',
    },
  },
  en: {
    meta: {
      description:
        'Breakthrough plays for busy professionals and parents. For your teen: APCS prep. For you: AI transformation advisory, energy management coaching, and a book mastermind.',
    },
    hero: {
      tagline: 'Infinite Gamer',
      title: 'Breakthrough plays for busy professionals and parents',
    },
    founding: {
      title: 'Founding players wanted',
      lines: [
        '🚀 For your teen: APCS prep × learning portfolio coaching. Grinding problems but not improving? A free 50-minute APCS diagnosis to see where your teen gets stuck, plus a written three-month practice route.',
        '☄️ For you: AI transformation advisory × energy management coaching × book mastermind, each with one free session.',
      ],
      note: 'No fees of any kind before February 2027. First, answer a few questions to see whether we’re a fit.',
      disclaimer: foundingContent.en.intentutorapcs.disclaimer,
      action: 'See the founding offers',
    },
    about: {
      title: 'About me',
      lines: [
        'An engineer dad with three swords: self × family × business.',
        'In my first five years out of college, I worked nearly 100 hours a week. Then I reset my life and worked deeply with AI, bringing my work week down to about 20 hours.',
        'Now I turn the pitfalls I’ve hit into solutions for people just as busy.',
      ],
      action: 'My story',
      imageAlt: 'KL KUO profile graphic',
    },
  },
};
