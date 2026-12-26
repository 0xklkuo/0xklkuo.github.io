import {
  FIT_CALL_MINUTES,
  bookingLabels,
  bookingOfferOptionLabels,
  offerLabels,
  type FoundingOffer,
} from '../booking';
import type { Locale } from '../i18n';

export type StandbyOffer = {
  offer: Exclude<FoundingOffer, 'intentutorapcs'>;
  name: string;
  category: string;
  headline: string;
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
    pains: string[];
    strategy: string[];
    sessionTitle: string;
    sessionItems: string[];
    details: string[];
    nextStep: string;
    disclaimer: string;
  };
  adults: {
    tagline: string;
    title: string;
    sessionLabel: string;
    offers: StandbyOffer[];
  };
  start: {
    title: string;
    steps: string[];
    note: string;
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
        '給爆忙的專業人士與父母：讓內行人帶路，先免費走一段。APCS 衝刺免費診斷，以及 AI 轉型顧問、能量管理教練、讀書私董會的免費體驗。',
    },
    hero: {
      title: '創始玩家招募中',
      subtitle: '給爆忙的專業人士與父母：讓內行人帶路，走一條省力的近路。',
      body: '2027 年 2 月前，我不收任何費用。先花 3 分鐘看看彼此適不適合；適合的話，你用一次免費體驗，換一份誠實的回饋。',
    },
    whyMe: {
      tagline: '老爸三刀流 🥷 自我 × 家庭 × 事業',
      title: '為什麼讓我帶路？',
      points: [
        {
          title: '🚀 工程師：先替你踩坑',
          body: [
            '陽明交大醫工畢業，在健康科技產業 7 年，當過 PM、BD 和產品工程師，AI 用很兇；也做過 4 年程式課程學習教練與教案開發者。',
            '研究 APCS 時發現誰都能報名，所以我也報了，先幫學生把坑踩過一遍。從工作現場往回看，該練的練到位，用不到的就不花時間。',
          ],
        },
        {
          title: '🕹️ 斜槓老爸：先替你破局',
          body: [
            '大學畢業後的頭五年，我一週工作將近 100 小時；後來重整人生、和 AI 深度協作，把工時降到每週約 20 小時。',
            '省下的時間，還給運動、睡眠和孩子。帶你練的，是我自己每天在用的系統。',
          ],
        },
        {
          title: '☄️ 讀書會主理人：先替你排難',
          body: [
            '辦了兩年半晨間讀書會，帶過 200 多場小組討論。',
            '很多人不是不努力，而是看不到自己卡在哪。我在旁邊看你做，找出卡住的那一步，陪你走過去。',
          ],
        },
      ],
      closing: [
        '自我 × 家庭 × 事業，每一刀都是我先下場踩坑，再整理成捷徑。帶路不是替你走，而是陪你找到省力的那條：該停就停，省下的時間留給更重要的事。',
        '我不是大師，只是在你前面破風的隊友。',
      ],
      aboutAction: '我的故事',
    },
    intentutorapcs: {
      tagline: '🚀 孩子升學｜意徒 IntenT²utor',
      title: '工程師帶你升學｜' + offerLabels.zh.intentutorapcs + '：用最少時間拿到最適級分',
      audience: '給高一、高二想靠 APCS 衝資工、資安科系的學生，和他們的爸媽。',
      pains: [
        '不知道該考哪一場、選哪一本題本？',
        '練了很多題，分數還是卡在同一個地方？',
        '想開始準備，卻不知道從哪一步下手？',
      ],
      strategy: [
        'APCS 實作不是挑越難越好。選你能穩定拿到 150 分以上的最高題本，用最少的時間拿到最適合的級分。',
        '高中課業、加學習歷程已經夠忙，省下的時間，留給更有價值的事。',
      ],
      sessionTitle: '免費 30 分鐘 APCS 診斷（線上，孩子和家長一起）：',
      sessionItems: [
        '先做幾題短短的程式閱讀小測（我自己出的題），看孩子卡在哪',
        '選場次與題本',
        '選語言：識讀和實作，各用哪一種',
        '一份寫下來的三個月練習路線，和一頁 APCS 重點整理',
      ],
      details: [
        '2 月起：每週一堂一對一，線上、平日晚上，最多帶 4–5 位學生。我在旁邊看孩子寫，找出卡住的那一步；你不用每天盯進度。費用在確認適合後說明。',
        '我們練的是考完還帶得走的能力：拆解問題、自己測試、讀懂程式、說清楚解法。不保證級分、分數或錄取。',
        '3/14 那場考完，我會公開我選的題本和結果（考題內容一律不分享）。',
      ],
      nextStep:
        '先花 3 分鐘回答幾個問題，或約 ' +
        FIT_CALL_MINUTES +
        ' 分鐘聊聊；適合的話，我會寄診斷的預約連結給你。',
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
          headline: '🏗️ 產品人陪你設計｜讓 AI 在公司、團隊落地',
          description: [
            '給公司正在導入 AI 的團隊主管。工具、流程一直在換，卻不知如何應用在你們的場景。',
          ],
          session: '90 分鐘，和一位團隊主管一起，設計一個能讓 AI 落地的方案。不需要任何機密資料。',
        },
        {
          offer: 'lifecogamer',
          name: '玩人 Life Cogamer',
          category: offerLabels.zh.lifecogamer,
          headline: '🕹️ 斜槓老爸帶練升級｜陪你奪回時間 × 能量 × 專注力',
          description: ['給總是分身乏術的忙碌專業人士與父母。一對一，精準陪跑。'],
          session:
            '一次時間與行事曆盤點，找出一週裡最耗你精神的地方。不需要任何健康或穿戴裝置資料。',
          note: '本服務談的是習慣與時間安排，不提供醫療建議。',
        },
        {
          offer: 'gatheread',
          name: '聚讀 GatheR²ead',
          category: offerLabels.zh.gatheread,
          headline: '☄️ 各路強者助你破局｜一本書 × 3–5 個跨域大人，拆解卡住你的真實難題',
          description: [
            '給卡在真實難題上的忙碌專業人士與父母。3–5 個跨領域的大人，一本書，一起激盪觀點、提煉解法。',
            '（私董會：一小群人輪流帶自己的難題，其他人幫忙想。）',
          ],
          session: '一起讀一小段，每人帶一個真實難題。',
        },
      ],
    },
    start: {
      title: '怎麼開始：先看看彼此適不適合',
      steps: [
        '點「' + bookingLabels.zh.label + '」，花 3 分鐘回答幾個問題。',
        '選你習慣的方式：打字就好，我在 48 小時內寄信回覆；或約 ' +
          FIT_CALL_MINUTES +
          ' 分鐘線上聊聊。',
        '適合的話，我會寄免費體驗的預約連結給你。不適合，我也會直接說，並給你用得上的資源。',
      ],
      note: '已經在 Threads 或 Facebook 認識我？直接私訊也可以，一樣的問題，用打字回答就好。',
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
      body:
        '回答幾個問題，或約一次 ' +
        FIT_CALL_MINUTES +
        ' 分鐘的聊聊，我們一起看。對學習歷程 AI 協作專案有興趣？表單第一題選「' +
        offerLabels.zh.intentutorepo +
        '」就好。',
    },
  },
  en: {
    meta: {
      title: 'Founding players wanted',
      description:
        'For busy professionals and parents: let someone who knows the terrain lead the way, and try one session free. A free APCS diagnosis, plus free sessions for AI transformation advisory, energy management coaching, and a book mastermind.',
    },
    hero: {
      title: 'Founding players wanted',
      subtitle:
        'For busy professionals and parents: let someone who knows the terrain lead you down the shortcut.',
      body: 'Until February 2027, I charge nothing. First, take 3 minutes to see whether we’re a fit; if we are, you get one free session in exchange for honest feedback. Sessions run on Taipei time.',
    },
    whyMe: {
      tagline: 'A dad with three swords 🥷 self × family × business',
      title: 'Why let me lead the way?',
      points: [
        {
          title: '🚀 The engineer: I hit the pitfalls for you first',
          body: [
            'Biomedical Engineering graduate of National Yang Ming Chiao Tung University. A heavy AI user with 7 years in health tech as a PM, BD, and product engineer, and 4 years as a learning coach and curriculum developer for coding courses.',
            'While researching APCS, I found that anyone can register, so I registered too, to walk the pitfalls first for my students. Looking back from the workplace, we train what matters and skip what doesn’t.',
          ],
        },
        {
          title: '🕹️ The slash dad: I break through for you first',
          body: [
            'In my first five years out of college, I worked nearly 100 hours a week. Then I reset my life and worked deeply with AI, bringing my work week down to about 20 hours.',
            'I gave the time back to exercise, sleep, and my kids. What I coach you on is the system I use every day.',
          ],
        },
        {
          title: '☄️ The reading-club host: I clear the way for you first',
          body: [
            'Two and a half years of a morning reading club, and 200+ small-group discussions led.',
            'Most people aren’t short on effort; they just can’t see where they’re stuck. I watch you work, find the step that stalls you, and walk you through it.',
          ],
        },
      ],
      closing: [
        'Self × family × business: on every front, I went in first, hit the pitfalls, and turned them into shortcuts. Leading the way doesn’t mean walking it for you. It means finding the easier path together: stop once you’ve arrived, and spend the time you save on what matters more.',
        'I’m not a guru. Just a teammate riding ahead of you to break the wind.',
      ],
      aboutAction: 'My story',
    },
    intentutorapcs: {
      tagline: '🚀 For your teen | IntenT²utor (意徒)',
      title:
        'An engineer leads your teen to college | ' +
        offerLabels.en.intentutorapcs +
        ': the best-fit level in the least time',
      audience:
        'For 10th and 11th graders in Taiwan aiming for computer science or cybersecurity programs through APCS, and their parents.',
      pains: [
        'Not sure which exam date or level book to pick?',
        'Practiced plenty, but the score is stuck in the same place?',
        'Ready to start, but unsure where to begin?',
      ],
      strategy: [
        'Harder isn’t better on the APCS implementation exam. Pick the highest level book you can reliably score 150+ on, and reach the best-fit level in the least time.',
        'High school coursework plus the learning portfolio is busy enough. Spend the time you save on what matters more.',
      ],
      sessionTitle: 'Free 30-minute APCS diagnosis (online, student and parent together):',
      sessionItems: [
        'A few short code-reading tasks (written by me) to see where your teen gets stuck',
        'Pick the exam date and level book',
        'Pick a language for the reading test and for the implementation test',
        'A written three-month practice route and a one-page APCS summary',
      ],
      details: [
        'From February: one 1:1 lesson a week, online, on weekday evenings, for up to 4–5 students. I watch your teen solve problems and find the step that stalls them, so you don’t need to check progress every night. Fees are explained once we confirm a fit.',
        'We train skills that last beyond the exam: breaking problems down, testing your own code, reading code, and explaining solutions clearly. No guaranteed levels, scores, or admission.',
        'After the March 14 exam, I’ll share which level book I chose and my result (never the exam content).',
      ],
      nextStep:
        'Take 3 minutes to answer a few questions, or book a ' +
        FIT_CALL_MINUTES +
        '-minute chat. If it’s a fit, I’ll email you a link to book the diagnosis.',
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
          headline:
            '🏗️ A product person designs it with you | Make AI land in your company and team',
          description: [
            'For team leads whose companies are adopting AI. Tools and workflows keep changing, but it’s unclear how to apply them to your situation.',
          ],
          session:
            '90 minutes with one team lead, designing a plan that makes AI land in your work. No confidential data needed.',
        },
        {
          offer: 'lifecogamer',
          name: 'Life Cogamer (玩人)',
          category: offerLabels.en.lifecogamer,
          headline: '🕹️ A slash dad coaches your level-up | Win back your time, energy, and focus',
          description: [
            'For busy professionals and parents who are always stretched thin. One-to-one, closely coached.',
          ],
          session:
            'One time-and-calendar audit to find what drains you most in a week. No health or wearable data needed.',
          note: 'This service covers habits and scheduling. It does not provide medical advice.',
        },
        {
          offer: 'gatheread',
          name: 'GatheR²ead (聚讀)',
          category: offerLabels.en.gatheread,
          headline:
            '☄️ Strong minds from every field help you break through | One book × 3–5 adults, working through the problem that has you stuck',
          description: [
            'For busy professionals and parents stuck on a real problem. 3–5 adults from different fields, one book, sharing perspectives and distilling solutions together.',
            '(A mastermind: a small group takes turns bringing a hard problem while the others help think it through.)',
          ],
          session: 'Read one short passage together; each person brings one real problem.',
        },
      ],
    },
    start: {
      title: 'How to start: first, see if we’re a fit',
      steps: [
        'Click “' + bookingLabels.en.label + '” and take 3 minutes to answer a few questions.',
        'Pick what suits you: type your answers and I’ll reply by email within 48 hours, or book a ' +
          FIT_CALL_MINUTES +
          '-minute online chat.',
        'If it’s a fit, I’ll email you a link to book your free session. If not, I’ll say so plainly and point you to something useful.',
      ],
      note: 'Already know me from Threads or Facebook? A direct message works too; answer the same questions there.',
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
      body:
        'Answer a few questions or book a ' +
        FIT_CALL_MINUTES +
        '-minute chat, and we’ll figure it out together. Interested in an AI-assisted project for your teen’s learning portfolio? Pick “' +
        bookingOfferOptionLabels.intentutorepo +
        '” (' +
        offerLabels.en.intentutorepo +
        ') in the first question.',
    },
  },
};
