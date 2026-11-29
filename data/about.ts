import type { LocalizedText } from "@/types/content";

/** 首页文案：一本安静的个人手账。所有作品、片单与近况都来自本人确认的信息。 */

type L = LocalizedText;

export const aboutCopy = {
  skip: { zh: "跳到正文", en: "Skip to content" },
  nav: {
    games: { zh: "游戏", en: "Games" },
    anime: { zh: "动画", en: "Anime" },
    works: { zh: "作品", en: "Works" },
    notes: { zh: "手记", en: "Notes" },
    contact: { zh: "联系", en: "Contact" }
  },
  hero: {
    role: { zh: "在职 · 消防工程 · 备考研究生", en: "Working in fire-protection engineering · preparing for grad school" },
    intro: {
      zh: "白天做消防工程，晚上复习考研。剩下的时间，认真地玩游戏、看动画，也和 AI 一起把工作里的麻烦做成小工具。",
      en: "Fire-protection engineering by day, grad-school revision by night. In the time left over, I play games and watch anime with care, and build small tools with AI to fix what bothers me at work."
    },
    trait: {
      zh: "我习惯把喜欢的东西想清楚：为什么喜欢，它和我是什么关系。这个网站就是这样一份记录。",
      en: "I like to think the things I love through: why I love them, and what they say about me. This site is that record."
    },
    contents: { zh: "目录", en: "Contents" },
    egg: { zh: "彩蛋：想慢慢认识我？走一遍迷雾地图", en: "Easter egg: get to know me slowly on the fog map" }
  },
  now: {
    label: { zh: "近况", en: "Now" },
    items: [
      { k: { zh: "在做", en: "Doing" }, v: { zh: "工作 + 备考研究生", en: "Work + grad-school prep" } },
      { k: { zh: "在看", en: "Watching" }, v: { zh: "《药屋少女的呢喃》", en: "The Apothecary Diaries" } },
      { k: { zh: "在玩", en: "Playing" }, v: { zh: "CS2 · 逃离塔科夫", en: "CS2 · Escape from Tarkov" } }
    ],
    synced: { zh: "Steam 数据同步于", en: "Steam data synced" }
  },
  sections: {
    games: {
      no: { zh: "壹", en: "I" },
      title: { zh: "我怎么玩", en: "How I play" },
      margin: { zh: "数据来自 Steam，感想是我自己写的。", en: "Data from Steam; the notes are my own." }
    },
    anime: {
      no: { zh: "贰", en: "II" },
      title: { zh: "我在看的", en: "What I watch" },
      margin: { zh: "2021 年至今的大部分热门番，我也都看过。这里只列留下印象的。", en: "I've seen most of the big shows since 2021. These are the ones that stayed." }
    },
    works: {
      no: { zh: "叁", en: "III" },
      title: { zh: "我做过的东西", en: "Things I've made" },
      margin: { zh: "我不是科班程序员。这些都是和 AI 协作完成的。", en: "I'm not a trained programmer. All of these were built together with AI." }
    },
    notes: {
      no: { zh: "肆", en: "IV" },
      title: { zh: "手记", en: "Notes" },
      margin: { zh: "备考期间，更新会慢一些。", en: "Updates are slower while I study." }
    },
    contact: {
      no: { zh: "伍", en: "V" },
      title: { zh: "来打个招呼", en: "Say hello" },
      margin: { zh: "一起玩，或者正式联系，都欢迎。", en: "To play together, or to get in touch properly. Both welcome." }
    }
  },
  games: {
    insight: { zh: "时间给了对抗，记忆留给单机。", en: "My hours went to versus. My memories stayed with solo." },
    insightBody: {
      zh: "Steam 时长前十里，{share}% 花在四款对抗射击上；可我写下感想的六款游戏，全是单机。对抗是习惯，一局一次心跳；单机是远行，回来时会带着东西。前者占了我的时间，后者决定了我会记住什么。",
      en: "{share}% of my top-ten Steam hours went to four shooters, yet every one of the six games I've written about is single-player. Versus is a habit, one heartbeat per round; solo is a journey you come back from carrying something. One takes my time; the other decides what I remember."
    },
    hoursLabel: { zh: "时间去了哪里", en: "Where the hours went" },
    memoryLabel: { zh: "记忆留在哪里", en: "Where the memories stayed" },
    total: { zh: "Steam 总时长（至少）", en: "Total Steam hours (at least)" },
    threadsTitle: { zh: "从我的感想里，能读出四条线索", en: "Four threads run through my notes" },
    savesTitle: { zh: "六个存档，六段原话", en: "Six saves, six notes in my own words" },
    savesHint: { zh: "点一张封面，读我写下的感想。", en: "Pick a cover to read what I wrote." },
    hours: { zh: "小时", en: "h" },
    readNote: { zh: "延伸阅读：为什么我依然喜欢单机游戏", en: "Further reading: Why I still love single-player games" }
  },
  anime: {
    observationLabel: { zh: "一个发现", en: "An observation" },
    observation: {
      zh: "Re:0、夏日重现、无职转生——我记住的故事里，很多都关于「重来一次」。这大概和我在游戏里喜欢存档、喜欢「这条路是自己走出来的」是同一件事。",
      en: "Re:Zero, Summer Time Rendering, Mushoku Tensei: many of the stories I remember are about getting another try. It's probably the same thing that makes me love save files and paths I carve myself."
    }
  },
  works: {
    role: { zh: "我做的部分", en: "My part" },
    roleBody: {
      zh: "发现问题、定义规则和边界、拆需求、验收和反复修改。代码主要由 AI 写。",
      en: "Spotting the problem, defining rules and boundaries, breaking down requirements, testing and iterating. AI wrote most of the code."
    },
    private: { zh: "内部使用 · 代码未公开", en: "Internal use · code not public" },
    personal: { zh: "个人工具 · 代码未公开", en: "Personal tool · code not public" },
    source: { zh: "查看源码", en: "View source" }
  },
  notes: {
    read: { zh: "阅读", en: "Read" }
  },
  contact: {
    play: { zh: "一起玩", en: "Play together" },
    playBody: { zh: "最近常玩 CS2 和塔科夫，单机也随时可以聊。带一句开场白来：", en: "Mostly CS2 and Tarkov lately, and always happy to talk single-player. Bring an opening line:" },
    formal: { zh: "正式联系", en: "Get in touch" },
    formalBody: { zh: "求学、工作或合作相关，请发邮件。", en: "For study, work or collaboration, please email." },
    copy: { zh: "复制", en: "Copy" },
    copied: { zh: "已复制", en: "Copied" },
    copyFailed: { zh: "复制失败，请手动选择", en: "Copy failed, select manually" },
    subject: { zh: "从你的主页来：", en: "From your homepage: " }
  },
  footer: {
    older: { zh: "旧版频道", en: "Older channels" },
    map: { zh: "迷雾地图", en: "Fog map" }
  }
} satisfies Record<string, unknown>;

/* ---------- 动画年表 ---------- */

export type AnimeItem = { title: L; note?: L; tag?: L };
export type AnimeEra = { id: string; label: L; items: AnimeItem[] };

export const animeEras: AnimeEra[] = [
  {
    id: "now",
    label: { zh: "现在", en: "Now" },
    items: [{ title: { zh: "药屋少女的呢喃", en: "The Apothecary Diaries" }, tag: { zh: "在看", en: "Watching" } }]
  },
  {
    id: "stayed",
    label: { zh: "留下感触的", en: "Ones that stayed" },
    items: [
      { title: { zh: "夏日重现", en: "Summer Time Rendering" }, note: { zh: "精品。", en: "A gem." } },
      { title: { zh: "Re：从零开始的异世界生活", en: "Re:Zero" } },
      { title: { zh: "无职转生", en: "Mushoku Tensei" } },
      { title: { zh: "灵能百分百", en: "Mob Psycho 100" }, note: { zh: "好看。", en: "Great." } },
      { title: { zh: "碧蓝之海", en: "Grand Blue" }, note: { zh: "好看。", en: "Great." } },
      { title: { zh: "罗小黑战记", en: "The Legend of Hei" } },
      { title: { zh: "异世界舅舅", en: "Uncle from Another World" }, note: { zh: "也可以。", en: "Not bad." } },
      { title: { zh: "降世神通", en: "Avatar: The Last Airbender" }, note: { zh: "老动画。", en: "An old one." } },
      { title: { zh: "火影忍者", en: "Naruto" }, note: { zh: "老动画。", en: "An old one." } }
    ]
  },
  {
    id: "manga",
    label: { zh: "追过的漫画", en: "Manga I followed" },
    items: [
      { title: { zh: "间谍过家家", en: "SPY×FAMILY" } },
      { title: { zh: "一人之下", en: "The Outcast" } }
    ]
  },
  {
    id: "early",
    label: { zh: "入坑的时候", en: "Where it started" },
    items: [
      { title: { zh: "我的青春恋爱物语果然有问题", en: "My Teen Romantic Comedy SNAFU" }, note: { zh: "很早之前看的。最近买了原著小说，读到第一卷。", en: "Watched it long ago. Recently bought the light novels; I'm on volume one." } },
      { title: { zh: "妖精的尾巴", en: "Fairy Tail" } },
      { title: { zh: "魔法禁书目录", en: "A Certain Magical Index" } },
      { title: { zh: "某科学的超电磁炮", en: "A Certain Scientific Railgun" } },
      { title: { zh: "狐妖小红娘", en: "Fox Spirit Matchmaker" }, note: { zh: "一开始很喜欢，后来质量下滑，就没再追了。", en: "Loved it at first; stopped when the quality dropped." } }
    ]
  }
];

/* ---------- 作品 ---------- */

export type Work = {
  id: string;
  name: L;
  year: string;
  problem: L;
  points: L[];
  stack: string;
  visibility: "private" | "personal" | "public";
  url?: string;
};

export const works: Work[] = [
  {
    id: "duty",
    name: { zh: "消防系统值班日报平台", en: "Fire-system duty log platform" },
    year: "2026 · V4",
    problem: {
      zh: "工厂消防值班每天要记录系统运行状态、处理异常、交接班，还要在早会上汇报。我想让这些事在一个地方完成。",
      en: "Fire-system duty at a factory means logging system status, handling incidents, handing over shifts and reporting at the morning meeting every day. I wanted all of it in one place."
    },
    points: [
      { zh: "日报填写、运行状态监视、异常处置、交接班、历史趋势和早会投屏共用一份数据", en: "Logging, status monitoring, incidents, handover, trends and a meeting-screen mode on one data source" },
      { zh: "多人同时编辑时自动合并，冲突字段逐项选择；断网时保留本机草稿", en: "Concurrent edits merge automatically with field-level conflict choice; drafts survive going offline" },
      { zh: "历史日报只读、修改需授权并留审计记录，每日自动备份", en: "History is read-only, edits need authorisation and are audited; daily automatic backups" }
    ],
    stack: "Python 标准库 · SQLite · 原生 ES Modules",
    visibility: "private"
  },
  {
    id: "ledger",
    name: { zh: "消防缺失闭环台账", en: "Fire-deficiency closure ledger" },
    year: "2026",
    problem: {
      zh: "厂建阶段消防工程的缺失项要在业主、包商和工程师之间来回流转，很容易漏项、断档。",
      en: "During plant construction, fire-protection deficiencies bounce between owner, contractors and engineers, and items easily slip through."
    },
    points: [
      { zh: "从登记、包商整改、工程师复查到关闭销项，形成闭环", en: "A closed loop from logging, contractor rectification and engineer review to sign-off" },
      { zh: "保守识别导入 Excel / CSV / PPT，支持人工修正和照片预览", en: "Conservative import from Excel, CSV and PPT, with manual correction and photo preview" },
      { zh: "离线桌面程序，只在本机运行，不依赖云端服务", en: "Offline desktop app that runs locally with no cloud dependency" }
    ],
    stack: "Python · SQLite · WebView2 · PyInstaller",
    visibility: "public",
    url: "https://github.com/backwardk/fire-deficiency-closure-ledger"
  },
  {
    id: "quickshelf",
    name: { zh: "QuickShelf 视频收藏启动台", en: "QuickShelf video launcher" },
    year: "2026",
    problem: {
      zh: "想把散落在电脑各处的视频收藏起来、分好类，再一键交给自己常用的播放器。",
      en: "I wanted to collect the videos scattered around my PC, sort them, and send them to my usual player in one click."
    },
    points: [
      { zh: "自动识别 PotPlayer、VLC、mpv 等常用播放器，一键把选中的视频排成干净的播放队列", en: "Detects PotPlayer, VLC, mpv and others; turns a selection into a clean play queue" },
      { zh: "标签即合集，按「第 1 集、第 2 集」自然排序，还能检查疑似缺集", en: "Tags double as collections, sorted naturally by episode, with missing-episode checks" },
      { zh: "封面自动避开黑帧；一万个视频时界面依然流畅", en: "Thumbnails skip black frames; stays smooth with ten thousand videos" }
    ],
    stack: "C# · .NET 8 · WPF",
    visibility: "personal"
  }
];
