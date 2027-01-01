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
  line: string;
};

export type WhyMePoint = {
  title: string;
  body: string[];
};

export type FoundingContent = {
  meta: { title: string; description: string };
  hero: { title: string; subtitle: string; hook: string; body: string };
  intentutorapcs: {
    tagline: string;
    title: string;
    pains: string[];
    strategy: string[];
    sessionTitle: string;
    sessionItems: string[];
    details: string[];
    nextStep: string;
    disclaimer: string;
  };
  aiQuestion: { title: string; intro: string[]; skills: string[]; closing: string };
  whyMe: {
    title: string;
    intro: string[];
    points: WhyMePoint[];
    closing: string[];
    aboutAction: string;
  };
  portfolio: { title: string; body: string[] };
  adults: { title: string; offers: StandbyOffer[]; note: string };
  start: { title: string; steps: string[]; note: string };
  exchange: { title: string; items: string[] };
  closing: { title: string; body: string };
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
      subtitle: '給高一、高二想衝資工、資安的學生和爸媽。',
      hook: '狂刷題，還是練不上去？讓軟體工程師陪孩子讀懂、拆解、除錯、講清楚。',
      body: '2027 年 2 月前，我不收任何費用。先花 2 分鐘看看彼此適不適合。',
    },
    intentutorapcs: {
      tagline: '🚀 意徒 IntenT²utor',
      title: '工程師帶你升學｜' + offerLabels.zh.intentutorapcs + '：用最少時間拿到最適級分',
      pains: [
        '不知道該考哪一場、選哪一本題本？',
        '練了很多題，分數還是卡在同一個地方？',
        '想開始準備，卻不知道從哪一步下手？',
      ],
      strategy: [
        'APCS 實作不是挑越難越好。選你能穩定拿到 150 分以上的最高題本 ✅',
        '高中課業加學習歷程已經夠忙，省下的時間，留給更有價值的事。',
      ],
      sessionTitle: '免費 50 分鐘 APCS 診斷（線上，孩子和家長一起）：',
      sessionItems: [
        '先做幾題短短的程式閱讀小測（我自己出的題），看孩子卡在哪',
        '選場次與題本',
        '選語言：識讀和實作，各用哪一種',
        '一份寫下來的三個月練習路徑，和一頁 APCS 重點整理',
      ],
      details: [
        '2 月起：每週一堂一對一，線上、平日晚上，最多帶 4–5 位學生。我在旁邊看孩子寫，找出卡住的那一步；你不用每天盯進度。費用在確認適合後說明。',
        '我們練的是考完還帶得走的能力：讀懂程式、拆解問題、自己除錯、講清楚解法。不保證級分、分數或錄取。',
      ],
      nextStep:
        '先花 2 分鐘回答幾個問題，或約 ' +
        FIT_CALL_MINUTES +
        ' 分鐘聊聊；適合的話，我會寄診斷的預約連結給你。',
      disclaimer: APCS_DISCLAIMER_ZH,
    },
    aiQuestion: {
      title: 'AI 會寫程式了，為什麼還要練？',
      intro: [
        '我觀察：寫程式越來越快，但做得出來，跟做出能長期營運、維護的軟體，是兩回事。',
        '難的是判斷怎麼做，軟體才走得遠、活得久。APCS 練的，就是這個判斷的底層功夫：',
      ],
      skills: [
        '讀懂程式 → 看得出別人（和 AI）寫了什麼',
        '有效測試 → 定義範圍、找出根源、反覆迭代',
        '拆解問題 → 能分階段做、按步驟驗收',
        '說清楚解法 → 講得出為什麼這樣選',
      ],
      closing: '考場上，程式還是要自己寫。自己寫過，才練得出判斷的品味與直覺。',
    },
    whyMe: {
      title: '為什麼是我陪孩子？',
      intro: [
        '2018 年起投入健康科技相關產業，累積 7+ 年，做過商務開發、專案經理、軟體工程師。',
        '扎技術深度，也練成事的廣度。（尤其在 AI 時代，做對、推動人、讓成果落地才是關鍵。）',
      ],
      points: [
        {
          title: '🔬 深：看得懂，也驗得過',
          body: [
            '我用 AI 寫程式，但成果自己負責：先講清楚要什麼、寫測試、分段驗收。',
            '自己練功做過小型程式語言和搜尋引擎，一邊做、一邊把原理搞懂。',
          ],
        },
        {
          title: '🔍 廣：聽得懂、又擅長追問',
          body: [
            '辦了兩年半晨間讀書會，帶過 200 多場小組討論。',
            '先聽、多問，讓對方把想法講出來，卡點常常就自己通了。',
          ],
        },
        {
          title: '💡 廣：教得會、也能講清楚',
          body: [
            '在 ALPHA Camp 帶過 500 多位全端課程學員。',
            '寫過一篇 Event Loop 說明文，發布時登上 Google 精選摘要；也拿過第 12 屆 iThome 鐵人賽獎項。',
          ],
        },
        {
          title: '🗺️ 廣：擅規劃、又能落地',
          body: [
            '做過商務開發和專案經理：先問清楚目標，再規劃可執行的里程碑。診斷完給你的，是一份寫下來的三個月練習路徑。',
          ],
        },
      ],
      closing: [
        '研究 APCS 時發現誰都能報名，所以我也報了，先幫學生把坑踩過一遍。3/14 考完，我會公開我選的題本和結果（考題內容一律不分享）。',
        '我不是大師，只是在你前面破風的隊友。',
      ],
      aboutAction: '我的故事',
    },
    portfolio: {
      title: offerLabels.zh.intentutorepo,
      body: [
        '想做自己的學習歷程專題？孩子自己動手，我陪他規劃目標範圍、分批實作與驗證、弄清楚為什麼這樣做。',
        '可以用 AI，但要看得懂、說得出來。我不代做。',
      ],
    },
    adults: {
      title: '大人也可以先試一次',
      offers: [
        {
          offer: 'genesiskills',
          line:
            '🏗️ ' +
            offerLabels.zh.genesiskills +
            '｜給小公司與團隊主管，一起設計讓 AI 落地的方案。',
        },
        {
          offer: 'lifecogamer',
          line:
            '🕹️ ' + offerLabels.zh.lifecogamer + '｜給分身乏術的你，盤點時間、精力、專注力用在哪。',
        },
        {
          offer: 'gatheread',
          line: '☄️ ' + offerLabels.zh.gatheread + '｜3–5 個大人、一本書，拆解卡住你的真實難題。',
        },
      ],
      note: '（能量管理教練不提供醫療建議。）',
    },
    start: {
      title: '怎麼開始：先看看彼此適不適合',
      steps: [
        '點「' + bookingLabels.zh.label + '」，花 2 分鐘回答幾個問題。',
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
        'For 10th and 11th graders aiming for computer science or cybersecurity, and their parents.',
      hook: 'Grinding problems but not improving? A software engineer helps your teen read code, break problems down, debug, and explain it.',
      body: 'Until February 2027, I charge nothing. First, take 2 minutes to see whether we’re a fit. Sessions run on Taipei time.',
    },
    intentutorapcs: {
      tagline: '🚀 IntenT²utor (意徒)',
      title:
        'An engineer leads your teen to college | ' +
        offerLabels.en.intentutorapcs +
        ': the best-fit level in the least time',
      pains: [
        'Not sure which exam date or level book to pick?',
        'Practiced plenty, but the score is stuck in the same place?',
        'Ready to start, but unsure where to begin?',
      ],
      strategy: [
        'Harder isn’t better on the APCS implementation exam. Pick the highest level book you can reliably score 150+ on ✅',
        'High school coursework plus the learning portfolio is busy enough. Spend the time you save on what matters more.',
      ],
      sessionTitle: 'Free 50-minute APCS diagnosis (online, student and parent together):',
      sessionItems: [
        'A few short code-reading tasks (written by me) to see where your teen gets stuck',
        'Pick the exam date and level book',
        'Pick a language for the reading test and for the implementation test',
        'A written three-month practice route and a one-page APCS summary',
      ],
      details: [
        'From February: one 1:1 lesson a week, online, on weekday evenings, for up to 4–5 students. I watch your teen solve problems and find the step that stalls them, so you don’t need to check progress every night. Fees are explained once we confirm a fit.',
        'We train skills that last beyond the exam: reading code, breaking problems down, debugging your own work, and explaining solutions clearly. No guaranteed levels, scores, or admission.',
      ],
      nextStep:
        'Take 2 minutes to answer a few questions, or book a ' +
        FIT_CALL_MINUTES +
        '-minute chat. If it’s a fit, I’ll email you a link to book the diagnosis.',
      disclaimer:
        'This is independent tutoring, not affiliated with the Ministry of Education or the APCS organizers at National Taiwan Normal University.',
    },
    aiQuestion: {
      title: 'AI can write code now. Why still practice?',
      intro: [
        'What I see: writing code keeps getting faster. Getting something to run is one thing. Building software you can run and maintain for years is another.',
        'The hard part is judging how to build it so it lasts. APCS trains the groundwork for that judgment:',
      ],
      skills: [
        'Reading code → see what others (and AI) wrote',
        'Testing well → set the scope, find the root cause, iterate',
        'Breaking problems down → build in stages, check step by step',
        'Explaining a solution → say why you chose it',
      ],
      closing:
        'In the exam, you still write the code yourself. Writing it is how you build taste and instinct.',
    },
    whyMe: {
      title: 'Why me, for your teen?',
      intro: [
        'In health-tech-related work since 2018, 7+ years, in business development, project management, and software engineering.',
        'Deep in the technology, broad enough to get things done. (In the AI era, getting it right, moving people, and shipping the result matter most.)',
      ],
      points: [
        {
          title: '🔬 Depth: read it, and verify it',
          body: [
            'I code with AI, and I own the result: say clearly what’s needed, write tests, check in stages.',
            'For practice, I built a small programming language and a search engine, learning the principles as I went.',
          ],
        },
        {
          title: '🔍 Breadth: listen, then ask',
          body: [
            'Two and a half years of a morning reading club, and 200+ small-group discussions led.',
            'I listen first and ask more. When people say their thinking out loud, the knot often loosens by itself.',
          ],
        },
        {
          title: '💡 Breadth: teach and explain',
          body: [
            'Coached 500+ full-stack students at ALPHA Camp.',
            'Wrote an Event Loop explainer that earned a Google featured snippet at publication, and won an award in the 12th iThome Ironman contest.',
          ],
        },
        {
          title: '🗺️ Breadth: plan and deliver',
          body: [
            'I’ve done business development and project management: ask about the goal first, then set milestones you can act on. After the diagnosis, you get a written three-month practice route.',
          ],
        },
      ],
      closing: [
        'While researching APCS, I found that anyone can register, so I registered too, to walk the pitfalls first for my students. After the March 14 exam, I’ll share which level book I chose and my result (never the exam content).',
        'I’m not a guru. Just a teammate riding ahead of you to break the wind.',
      ],
      aboutAction: 'My story',
    },
    portfolio: {
      title: offerLabels.en.intentutorepo,
      body: [
        'Want to build your own learning portfolio project? Your teen does the work. I help them set the scope, build and verify in batches, and understand why.',
        'AI is fine, as long as they can read it and explain it. I don’t do it for them.',
      ],
    },
    adults: {
      title: 'For parents: try one session first, too',
      offers: [
        {
          offer: 'genesiskills',
          line:
            '🏗️ ' +
            offerLabels.en.genesiskills +
            ' | For leaders of small companies and teams: design a plan that makes AI land.',
        },
        {
          offer: 'lifecogamer',
          line:
            '🕹️ ' +
            offerLabels.en.lifecogamer +
            ' | For the stretched-thin: see where your time, energy, and focus go.',
        },
        {
          offer: 'gatheread',
          line:
            '☄️ ' +
            offerLabels.en.gatheread +
            ' | 3–5 adults and one book, working through the problem that has you stuck.',
        },
      ],
      note: '(Energy management coaching does not provide medical advice.)',
    },
    start: {
      title: 'How to start: first, see if we’re a fit',
      steps: [
        'Click “' + bookingLabels.en.label + '” and take 2 minutes to answer a few questions.',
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
