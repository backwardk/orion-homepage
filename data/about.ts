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
    role: { zh: "在职 · 备考研究生", en: "Working full-time · preparing for grad school" },
    intro: {
      zh: "白天上班，晚上复习考研。剩下的时间，认真地玩游戏、看动画，也和 AI 一起把生活和工作里的麻烦做成小工具。",
      en: "Work by day, grad-school revision by night. In the time left over, I play games and watch anime with care, and build small tools with AI to fix what bothers me at work and at home."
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
      { k: { zh: "在玩", en: "Playing" }, v: { zh: "活侠传 · CS2 · 逃离塔科夫", en: "Legend of Mortal · CS2 · Tarkov" } }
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
      margin: { zh: "看的类型很杂，2021 年至今的大部分热门番也都看过。书架上只摆了一部分。", en: "I watch widely and have seen most of the big shows since 2021. Only some are on the shelf." }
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
    latest: {
      zh: "最近又回到了《活侠传》：148 小时，已经超过文明 6，成为我玩得最久的单机游戏。我在等的那个江湖，也许它离得最近。",
      en: "Lately I've gone back to Legend of Mortal: 148 hours, now past Civilization VI as my most-played single-player game. Of everything, it may be closest to the jianghu I'm waiting for."
    },
    threadsTitle: { zh: "从我的感想里，能读出四条线索", en: "Four threads run through my notes" },
    savesTitle: { zh: "六个存档，六段原话", en: "Six saves, six notes in my own words" },
    savesHint: { zh: "点一张封面，读我写下的感想。", en: "Pick a cover to read what I wrote." },
    hours: { zh: "小时", en: "h" },
    readNote: { zh: "延伸阅读：为什么我依然喜欢单机游戏", en: "Further reading: Why I still love single-player games" }
  },
  anime: {
    pick: { zh: "点一本书脊，看它的书目。", en: "Pick a spine to see its entry." },
    original: { zh: "原名", en: "Original title" }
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
    playBody: { zh: "最近常玩活侠传、CS2 和塔科夫，单机也随时可以聊。带一句开场白来：", en: "Mostly Legend of Mortal, CS2 and Tarkov lately, and always happy to talk single-player. Bring an opening line:" },
    formal: { zh: "正式联系", en: "Get in touch" },
    formalBody: { zh: "求学、新的工作方向或合作，都欢迎发邮件。", en: "For study, new career directions or collaboration, please email." },
    qq: { zh: "QQ 邮箱", en: "QQ Mail" },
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

/* ---------- 动画书架 ---------- */

/** 书架上的一本：只记录客观书目信息（原名、年份、原作、形式），不写评语。 */
export type AnimeItem = {
  title: L;
  original: string;
  year: string;
  creator: L;
  medium: L;
  current?: boolean;
};
export type AnimeShelf = { id: string; label: L; hint: L; items: AnimeItem[] };

const tv: L = { zh: "动画", en: "Anime" };
const manga: L = { zh: "漫画", en: "Manga" };
const web: L = { zh: "网络动画", en: "Web animation" };
const western: L = { zh: "美国动画", en: "American animation" };

export const animeShelves: AnimeShelf[] = [
  {
    id: "desk",
    label: { zh: "案头", en: "On the desk" },
    hint: { zh: "正在看", en: "Watching now" },
    items: [
      { title: { zh: "药屋少女的呢喃", en: "The Apothecary Diaries" }, original: "薬屋のひとりごと", year: "2023", creator: { zh: "原作 日向夏", en: "Original by Natsu Hyūga" }, medium: tv, current: true }
    ]
  },
  {
    id: "shelf",
    label: { zh: "书架", en: "The shelf" },
    hint: { zh: "看过，留下了印象", en: "Watched, and they stayed" },
    items: [
      { title: { zh: "夏日重现", en: "Summer Time Rendering" }, original: "サマータイムレンダ", year: "2022", creator: { zh: "原作 田中靖规", en: "Original by Yasuki Tanaka" }, medium: tv },
      { title: { zh: "Re：从零开始的异世界生活", en: "Re:Zero" }, original: "Re:ゼロから始める異世界生活", year: "2016", creator: { zh: "原作 长月达平", en: "Original by Tappei Nagatsuki" }, medium: tv },
      { title: { zh: "无职转生", en: "Mushoku Tensei" }, original: "無職転生", year: "2021", creator: { zh: "原作 理不尽な孙の手", en: "Original by Rifujin na Magonote" }, medium: tv },
      { title: { zh: "灵能百分百", en: "Mob Psycho 100" }, original: "モブサイコ100", year: "2016", creator: { zh: "原作 ONE", en: "Original by ONE" }, medium: tv },
      { title: { zh: "碧蓝之海", en: "Grand Blue" }, original: "ぐらんぶる", year: "2018", creator: { zh: "原作 井上坚二 / 吉冈公威", en: "Original by Kenji Inoue & Kimitake Yoshioka" }, medium: tv },
      { title: { zh: "异世界舅舅", en: "Uncle from Another World" }, original: "異世界おじさん", year: "2022", creator: { zh: "原作 殆ど死んでいる", en: "Original by Hotondoshindeiru" }, medium: tv },
      { title: { zh: "罗小黑战记", en: "The Legend of Hei" }, original: "罗小黑战记", year: "2011", creator: { zh: "导演 MTJJ", en: "Directed by MTJJ" }, medium: web },
      { title: { zh: "降世神通", en: "Avatar: The Last Airbender" }, original: "Avatar: The Last Airbender", year: "2005", creator: { zh: "Nickelodeon", en: "Nickelodeon" }, medium: western },
      { title: { zh: "火影忍者", en: "Naruto" }, original: "NARUTO -ナルト-", year: "2002", creator: { zh: "原作 岸本齐史", en: "Original by Masashi Kishimoto" }, medium: tv }
    ]
  },
  {
    id: "serial",
    label: { zh: "连载", en: "Serials" },
    hint: { zh: "追过的漫画", en: "Manga I followed" },
    items: [
      { title: { zh: "间谍过家家", en: "SPY×FAMILY" }, original: "SPY×FAMILY", year: "2019", creator: { zh: "作者 远藤达哉", en: "By Tatsuya Endo" }, medium: manga },
      { title: { zh: "一人之下", en: "The Outcast" }, original: "一人之下", year: "2015", creator: { zh: "作者 米二", en: "By Mi Er" }, medium: manga }
    ]
  },
  {
    id: "origin",
    label: { zh: "来处", en: "Where it began" },
    hint: { zh: "最早的那几部", en: "The first few" },
    items: [
      { title: { zh: "我的青春恋爱物语果然有问题", en: "My Teen Romantic Comedy SNAFU" }, original: "やはり俺の青春ラブコメはまちがっている。", year: "2013", creator: { zh: "原作 渡航", en: "Original by Wataru Watari" }, medium: tv },
      { title: { zh: "妖精的尾巴", en: "Fairy Tail" }, original: "FAIRY TAIL", year: "2009", creator: { zh: "原作 真岛浩", en: "Original by Hiro Mashima" }, medium: tv },
      { title: { zh: "魔法禁书目录", en: "A Certain Magical Index" }, original: "とある魔術の禁書目録", year: "2008", creator: { zh: "原作 镰池和马", en: "Original by Kazuma Kamachi" }, medium: tv },
      { title: { zh: "某科学的超电磁炮", en: "A Certain Scientific Railgun" }, original: "とある科学の超電磁砲", year: "2009", creator: { zh: "原作 镰池和马 / 冬川基", en: "Original by Kazuma Kamachi & Motoi Fuyukawa" }, medium: tv },
      { title: { zh: "狐妖小红娘", en: "Fox Spirit Matchmaker" }, original: "狐妖小红娘", year: "2015", creator: { zh: "原作 庹小新", en: "Original by Tuo Xiaoxin" }, medium: web }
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
    name: { zh: "值班日报与交接班平台", en: "Duty log & handover platform" },
    year: "2026 · V4",
    problem: {
      zh: "一线值班团队每天要记录设备运行状态、处理异常、交接班，还要在早会上汇报。我想让这些事在一个地方完成。",
      en: "A frontline duty team logs equipment status, handles incidents, hands over shifts and reports at the morning meeting every day. I wanted all of it in one place."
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
    name: { zh: "工程缺陷闭环台账", en: "Deficiency closure ledger" },
    year: "2026",
    problem: {
      zh: "工程项目里的缺陷项要在业主、承包商和工程师之间来回流转，很容易漏项、断档。",
      en: "On construction projects, deficiencies bounce between owner, contractors and engineers, and items easily slip through."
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
