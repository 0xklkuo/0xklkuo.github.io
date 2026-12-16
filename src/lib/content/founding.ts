import { FIT_CALL_MINUTES, offerLabels, type FoundingOffer } from '../booking';
import type { Locale } from '../i18n';

export type StandbyOffer = {
  offer: Exclude<FoundingOffer, 'intentutorapcs'>;
  name: string;
  category: string;
  description: string[];
  session: string;
  note?: string;
};

export type WhyMePoint = {
  title: string;
  body: string[];
};

export type FoundingContent = {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    title: string;
    subtitle: string;
    body: string;
  };
  whyMe: {
    tagline: string;
    title: string;
    points: WhyMePoint[];
    closing: string[];
    aboutAction: string;
  };
  intentutorapcs: {
    tagline: string;
    title: string;
    audience: string;
    strategy: string[];
    sessionTitle: string;
    sessionItems: string[];
    details: string[];
    disclaimer: string;
  };
  adults: {
    tagline: string;
    title: string;
    sessionLabel: string;
    offers: StandbyOffer[];
  };
  exchange: {
    title: string;
    items: string[];
  };
  closing: {
    title: string;
    body: string;
  };
};

export const APCS_DISCLAIMER_ZH = '本服務為獨立教學，與教育部及臺師大 APCS 主辦單位無涉。';

export const foundingContent: Record<Locale, FoundingContent> = {
  zh: {
    meta: {
      title: '創始玩家招募中',
      description:
        '給爆忙的專業人士與父母：先免費玩一次，再決定要不要一起玩。APCS 衝刺免費診斷，以及 AI 轉型顧問、能量管理教練、讀書私董會的免費體驗。',
    },
    hero: {
      title: '創始玩家招募中',
      subtitle: '給爆忙的專業人士與父母：先免費玩一次，再決定要不要一起玩。',
      body: '2027 年 2 月前，我不收任何費用。你用一次免費體驗，換一份誠實的回饋。',
    },
    whyMe: {
      tagline: '老爸三刀流 🥷 自我 × 家庭 × 事業',
      title: '為什麼找我？',
      points: [
        {
          title: '🛠️ 跨域實戰：自己做，也教人',
          body: [
            '陽明交大醫工畢業，在健康科技產業 7 年，當過 PM、BD 和 SWE。',
            '做過 4 年程式課程學習教練與教案開發者，帶過 200 多場讀書會小組討論。',
          ],
        },
        {
          title: '🏗️ 你拿到的，是我自己每天在用的系統',
          body: [
            '大學畢業後的頭五年，我一週工作將近 100 小時；後來重整人生、和 AI 深度協作，把工時降到每週約 20 小時。',
          ],
        },
      ],
      closing: [
        '現在把自己踩過的坑，做成給同樣忙的人的解方。',
        '我不是大師，只是還在場上和你並肩作戰的隊友。',
      ],
      aboutAction: '我的故事',
    },
    intentutorapcs: {
      tagline: '🚀 孩子升學',
      title: `意徒 IntenT²utor：${offerLabels.zh.intentutorapcs}`,
      audience: '給高一、高二想靠 APCS 衝資工、資安科系的學生，和他們的爸媽。',
      strategy: [
        'APCS 實作不是挑越難越好。選你能穩定拿到 150 分以上的最高題本，用最少的時間拿到最適合的級分。',
        '高中課業、加學習歷程已經夠忙，省下的時間，留給更有價值的事。',
      ],
      sessionTitle: '免費 30 分鐘 APCS 診斷（線上，孩子和家長一起）：',
      sessionItems: [
        '選場次與題本',
        '選語言：C++ 或 Python',
        '一題短短的程式閱讀小測',
        '一份寫下來的三個月練習路線',
      ],
      details: [
        '2 月起：每週一堂一對一課程，線上為主。費用在聊聊時說明。',
        '我們練的是考完還帶得走的能力：拆解問題、自己測試、讀懂程式、說清楚解法。不保證級分、分數或錄取。',
        '我也報了 3/14 的 APCS，會公開我選的題本和結果（考題內容一律不分享）。',
      ],
      disclaimer: APCS_DISCLAIMER_ZH,
    },
    adults: {
      tagline: '☄️ 大人進化',
      title: '也可以先試一次',
      sessionLabel: '免費體驗：',
      offers: [
        {
          offer: 'genesiskills',
          name: '始技 GenesiS²kills',
          category: offerLabels.zh.genesiskills,
          description: [
            '給公司正在導入 AI 的團隊主管。工具、流程一直在換，等著你拍板的決定卻越堆越多。',
          ],
          session: '90 分鐘，和一位團隊主管一起，把一個真實決策想清楚。不需要任何機密資料。',
        },
        {
          offer: 'lifecogamer',
          name: '玩人 Life Cogamer',
          category: offerLabels.zh.lifecogamer,
          description: ['給時間、精力、專注力總是不夠用的忙碌專業人士與父母。一對一。'],
          session:
            '一次時間與行事曆盤點，找出一週裡最耗你精神的地方。不需要任何健康或穿戴裝置資料。',
          note: '本服務談的是習慣與時間安排，不提供醫療建議。',
        },
        {
          offer: 'gatheread',
          name: '聚讀 GatheR²ead',
          category: offerLabels.zh.gatheread,
          description: [
            '給卡在真實難題上的忙碌專業人士與父母。3–5 個跨領域的大人，一本書，一起激盪觀點、提煉解法。',
            '（私董會：一小群人輪流帶自己的難題，其他人幫忙想。）',
          ],
          session: '一起讀一小段，每人帶一個真實難題。',
        },
      ],
    },
    exchange: {
      title: '免費體驗怎麼換',
      items: [
        '體驗後給我一段誠實的回饋，好的、不好的都可以。',
        '事先同意我引用這段回饋，具名或匿名由你選，標示「創始免費體驗」；你隨時可以要求撤回。',
        '學生一律匿名，由家長同意。',
        '不錄影、不錄音。',
      ],
    },
    closing: {
      title: '不確定哪一個適合你？',
      body: `先約一次 ${FIT_CALL_MINUTES} 分鐘的聊聊，我們一起看。`,
    },
  },
  en: {
    meta: {
      title: 'Founding players wanted',
      description:
        'For busy professionals and parents: play once for free, then decide whether to keep playing together. A free APCS diagnosis, plus free sessions for AI transformation advisory, energy management coaching, and a book mastermind.',
    },
    hero: {
      title: 'Founding players wanted',
      subtitle:
        'For busy professionals and parents: play once for free, then decide whether to keep playing together.',
      body: 'Until February 2027, I charge nothing. You get one free session; I get your honest feedback. Sessions run on Taipei time.',
    },
    whyMe: {
      tagline: 'A dad with three swords 🥷 self × family × business',
      title: 'Why me?',
      points: [
        {
          title: '🛠️ Hands-on across fields: I do it, and I teach it',
          body: [
            'Biomedical Engineering graduate of National Yang Ming Chiao Tung University. 7 years in health tech as a PM, BD, and SWE.',
            '4 years as a learning coach and curriculum developer for coding courses, and 200+ small-group reading-club discussions led.',
          ],
        },
        {
          title: '🏗️ What you get is the system I use every day',
          body: [
            'In my first five years out of college, I worked nearly 100 hours a week. Then I reset my life and worked deeply with AI, bringing my work week down to about 20 hours.',
          ],
        },
      ],
      closing: [
        'Now I turn the pitfalls I’ve hit into solutions for people just as busy.',
        'I’m not a guru. Just a teammate who’s still in the game, playing alongside you.',
      ],
      aboutAction: 'My story',
    },
    intentutorapcs: {
      tagline: '🚀 For your teen',
      title: `IntenT²utor (意徒): ${offerLabels.en.intentutorapcs}`,
      audience:
        'For 10th and 11th graders in Taiwan aiming for computer science or cybersecurity programs through APCS, and their parents.',
      strategy: [
        'Harder isn’t better on the APCS implementation exam. Pick the highest level book you can reliably score 150+ on, and reach the best-fit level in the least time.',
        'High school coursework plus the learning portfolio is busy enough. Spend the time you save on what matters more.',
      ],
      sessionTitle: 'Free 30-minute APCS diagnosis (online, student and parent together):',
      sessionItems: [
        'Pick the exam date and level book',
        'Pick a language: C++ or Python',
        'A short code-reading quiz',
        'A written three-month practice route',
      ],
      details: [
        'From February: one 1:1 lesson a week, mostly online. Fees are explained on the call.',
        'We train skills that last beyond the exam: breaking problems down, testing your own code, reading code, and explaining solutions clearly. No guaranteed levels, scores, or admission.',
        'I’ve registered for the March 14 APCS too, and I’ll share which level book I chose and my result (never the exam content).',
      ],
      disclaimer:
        'This is independent tutoring, not affiliated with the Ministry of Education or the APCS organizers at National Taiwan Normal University.',
    },
    adults: {
      tagline: '☄️ For you',
      title: 'Try one session first, too',
      sessionLabel: 'Free session:',
      offers: [
        {
          offer: 'genesiskills',
          name: 'GenesiS²kills (始技)',
          category: offerLabels.en.genesiskills,
          description: [
            'For team leads whose companies are adopting AI. Tools and workflows keep changing, and the decisions waiting on you keep piling up.',
          ],
          session:
            '90 minutes with one team lead, thinking one real decision through. No confidential data needed.',
        },
        {
          offer: 'lifecogamer',
          name: 'Life Cogamer (玩人)',
          category: offerLabels.en.lifecogamer,
          description: [
            'For busy professionals and parents always short on time, energy, and focus. One-to-one.',
          ],
          session:
            'One time-and-calendar audit to find what drains you most in a week. No health or wearable data needed.',
          note: 'This service covers habits and scheduling. It does not provide medical advice.',
        },
        {
          offer: 'gatheread',
          name: 'GatheR²ead (聚讀)',
          category: offerLabels.en.gatheread,
          description: [
            'For busy professionals and parents stuck on a real problem. 3–5 adults from different fields, one book, sharing perspectives and distilling solutions together.',
            '(A mastermind: a small group takes turns bringing a hard problem while the others help think it through.)',
          ],
          session: 'Read one short passage together; each person brings one real problem.',
        },
      ],
    },
    exchange: {
      title: 'How the free session works',
      items: [
        'After the session, give me honest feedback, good or bad.',
        'Agree in advance that I may quote it, named or anonymous as you choose, labeled “Founding free session.” You can ask me to withdraw it at any time.',
        'Students are always anonymous, with a parent’s consent.',
        'No video or audio recording.',
      ],
    },
    closing: {
      title: 'Not sure which one fits?',
      body: `Book a ${FIT_CALL_MINUTES}-minute chat first, and we’ll figure it out together.`,
    },
  },
};
