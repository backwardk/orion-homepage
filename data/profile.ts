import type { LocalizedText } from "@/types/content";
import { steamGames, steamStats } from "@/data/games";
import { gameCartridges } from "@/data/game-cartridges";

/**
 * 「存档分析」首页的数据与文案。
 * 所有数字都由 data/games.ts 与 data/game-cartridges.ts 推导，更新 Steam 数据后这里会自动跟着变。
 */

type L = LocalizedText;

/* ---------- 一、矛盾：时间 vs 记忆 ---------- */

export const competitiveAppIds = [730, 1172470, 3932890, 1238810] as const;

export type HourSegment = {
  appId: number;
  name: L;
  hours: number;
  kind: "versus" | "solo";
};

const shortNames: Record<number, L> = {
  730: { zh: "CS2", en: "CS2" },
  1172470: { zh: "Apex 英雄", en: "Apex Legends" },
  3932890: { zh: "逃离塔科夫", en: "Tarkov" },
  1238810: { zh: "战地 5", en: "Battlefield V" },
  289070: { zh: "文明 6", en: "Civ VI" },
  1086940: { zh: "博德之门 3", en: "Baldur's Gate 3" },
  1468810: { zh: "鬼谷八荒", en: "Tale of Immortal" },
  457140: { zh: "缺氧", en: "Oxygen Not Included" },
  275850: { zh: "无人深空", en: "No Man's Sky" },
  1245620: { zh: "艾尔登法环", en: "Elden Ring" },
  1859910: { zh: "活侠传", en: "Legend of Mortal" },
  2277560: { zh: "明末：渊虚之羽", en: "WUCHANG" },
  4115450: { zh: "影之刃零", en: "Phantom Blade Zero" }
};

export function gameName(appId: number): L {
  return shortNames[appId] ?? { zh: String(appId), en: String(appId) };
}

/** Steam 时长前十（按时长排序）。 */
export const hourSegments: HourSegment[] = [...steamGames].sort((x, y) => y.playtimeHours - x.playtimeHours).slice(0, 10).map((game) => ({
  appId: game.appId,
  name: gameName(game.appId),
  hours: game.playtimeHours,
  kind: (competitiveAppIds as readonly number[]).includes(game.appId) ? "versus" : "solo"
}));

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

export const topTenHours = sum(hourSegments.map((segment) => segment.hours));
export const versusHours = sum(hourSegments.filter((s) => s.kind === "versus").map((s) => s.hours));
export const soloHours = topTenHours - versusHours;
export const versusShare = versusHours / topTenHours;
export const memoriesWritten = gameCartridges.length;
export const memoriesAboutVersus = gameCartridges.filter((game) =>
  (competitiveAppIds as readonly number[]).includes(game.appId)
).length;

export const saveFile = {
  owned: steamStats.owned,
  played: steamStats.played,
  totalHours: steamStats.totalHours,
  days: steamStats.totalHours / 24,
  playRate: steamStats.played / steamStats.owned,
  unplayed: steamStats.owned - steamStats.played
};

/* ---------- 二、四条线索 ---------- */

export type ThreadId = "freedom" | "weight" | "system" | "jianghu";

export type Thread = {
  id: ThreadId;
  index: string;
  name: L;
  short: L;
  reading: L;
  evidence: { appId: number; quote: L; inferred?: boolean }[];
};

export const threads: Thread[] = [
  {
    id: "freedom",
    index: "A",
    name: { zh: "被回应的自由", en: "Freedom that answers back" },
    short: { zh: "自由", en: "Freedom" },
    reading: {
      zh: "我要的不是「地图很大」，而是「我想到的，世界接得住」。自由的分量在于应答，不在幅员。",
      en: "It's not about a big map. It's about a world that can catch whatever I come up with. Freedom matters because it answers back, not because it's large."
    },
    evidence: [
      { appId: 1086940, quote: { zh: "玩家的构想往往能够在游戏中获得回应。", en: "The game often responds to the player's ideas." } },
      { appId: 1468810, quote: { zh: "在关系、机缘和选择中形成自己的成长路线。", en: "Relationships, encounters and choices shape a personal path." } },
      { appId: 275850, quote: { zh: "更吸引我的是下一次跃迁后会看到什么。", en: "What draws me is what might appear after the next jump." } }
    ]
  },
  {
    id: "weight",
    index: "B",
    name: { zh: "困难换来的重量", en: "Weight earned through difficulty" },
    short: { zh: "重量", en: "Weight" },
    reading: {
      zh: "我并不嗜「难」本身。难度更像一种计价：行路越远、付出越深，抵达那一刻才越有分量。",
      en: "I don't chase difficulty for its own sake. Difficulty is a way of pricing things: the more it costs, the more the arrival is worth."
    },
    evidence: [
      { appId: 1245620, quote: { zh: "每一次发现与突破都显得更加珍贵。", en: "Every discovery and breakthrough carries greater weight." } },
      { appId: 2277560, quote: { zh: "又一部类魂：明知会反复倒下，还是选了它。", en: "Another soulslike: chosen knowing I would fall again and again." }, inferred: true },
      { appId: 3932890, quote: { zh: "235 小时：连对抗游戏，我也选了最硬核的那一款。", en: "235 hours: even among shooters, I picked the most unforgiving one." }, inferred: true }
    ]
  },
  {
    id: "system",
    index: "C",
    name: { zh: "从无从下手到看懂系统", en: "From lost to legible" },
    short: { zh: "系统", en: "Systems" },
    reading: {
      zh: "最教我着迷的瞬间，是一团乱麻忽然连成一张网。我图的不是答案，而是「终于看懂了」的那一下通透。",
      en: "The moment I'm hooked on is when a tangle suddenly becomes a network. Not the answer itself, but the instant it all finally makes sense."
    },
    evidence: [
      { appId: 457140, quote: { zh: "从最初的无从下手，到逐渐理解各项系统之间的联系。", en: "From initial confusion to understanding how its systems connect." } },
      { appId: 289070, quote: { zh: "不断思考、规划，并让人忍不住再进行一个回合。", en: "Thinking, planning, and inevitably one more turn." } },
      { appId: 1086940, quote: { zh: "角色、选择和掷骰共同推动旅程。", en: "Characters, choices and dice rolls move the journey forward." } }
    ]
  },
  {
    id: "jianghu",
    index: "D",
    name: { zh: "江湖在我", en: "The code within" },
    short: { zh: "江湖", en: "Jianghu" },
    reading: {
      zh: "武侠于我，不只是题材，更是一套关于自我裁决的处世尺度：对错自己扛，名声随人说。",
      en: "Wuxia, to me, is less a genre than a value system about judging yourself: own your right and wrong, and let others say what they will."
    },
    evidence: [
      { appId: 1859910, quote: { zh: "正邪存乎在我，名声留问诸君。", en: "Right and wrong reside within me; reputation is left for others to judge." } },
      { appId: 1468810, quote: { zh: "从普通修行者开始，形成自己的成长路线。", en: "Beginning as an ordinary cultivator and growing a path of one's own." } },
      { appId: 1086940, quote: { zh: "期待未来能有一部武侠题材作品抵达相近的高度。", en: "I hope a wuxia game might one day reach a similar height." } }
    ]
  }
];

/** 线索矩阵：每款游戏在四条线索上的强度（0 / 1 / 2），依据上面的个人感想判断。 */
export const threadMatrix: { appId: number; hours: number; marks: Record<ThreadId, 0 | 1 | 2> }[] = [
  { appId: 1086940, hours: 108.7, marks: { freedom: 2, weight: 0, system: 1, jianghu: 1 } },
  { appId: 1245620, hours: 74.3, marks: { freedom: 1, weight: 2, system: 0, jianghu: 0 } },
  { appId: 457140, hours: 98, marks: { freedom: 1, weight: 1, system: 2, jianghu: 0 } },
  { appId: 289070, hours: 144.9, marks: { freedom: 1, weight: 0, system: 2, jianghu: 0 } },
  { appId: 1859910, hours: 147.8, marks: { freedom: 1, weight: 0, system: 0, jianghu: 2 } },
  { appId: 1468810, hours: 105.8, marks: { freedom: 2, weight: 0, system: 1, jianghu: 2 } },
  { appId: 2277560, hours: 28.7, marks: { freedom: 0, weight: 2, system: 0, jianghu: 1 } },
  { appId: 275850, hours: 80.9, marks: { freedom: 2, weight: 0, system: 1, jianghu: 0 } }
];

/* ---------- 匹配小测 ---------- */

export type Tag = {
  id: string;
  label: L;
  weight: number;
  opener: L;
};

export const matchTags: Tag[] = [
  { id: "crpg", label: { zh: "CRPG / 跑团", en: "CRPGs" }, weight: 3, opener: { zh: "你在博德之门 3 里做过最离谱、但游戏居然接住了的事是什么？", en: "What's the most absurd thing you tried in Baldur's Gate 3 that the game actually allowed?" } },
  { id: "souls", label: { zh: "类魂", en: "Soulslike" }, weight: 3, opener: { zh: "哪个 Boss 让你卡得最久？打过去那一刻你在想什么？", en: "Which boss held you up the longest, and what did you think the moment you beat it?" } },
  { id: "colony", label: { zh: "殖民 / 基地经营", en: "Colony sims" }, weight: 3, opener: { zh: "你的第一个缺氧殖民地是怎么没的？", en: "How did your first Oxygen Not Included colony die?" } },
  { id: "strategy", label: { zh: "回合策略", en: "4X strategy" }, weight: 2, opener: { zh: "文明系列你最常用哪个文明？「再来一回合」最晚到几点？", en: "Which civ do you always pick, and how late has 'one more turn' kept you up?" } },
  { id: "wuxia", label: { zh: "武侠 / 修仙", en: "Wuxia / Xianxia" }, weight: 3, opener: { zh: "如果有一部「武侠版博德之门」，你希望它先做好哪一点？", en: "If someone made a 'wuxia Baldur's Gate', what should it get right first?" } },
  { id: "space", label: { zh: "太空 / 开放探索", en: "Open exploration" }, weight: 2, opener: { zh: "你在无人深空或者别的开放世界里，见过最想截图的风景是什么？", en: "What's the most screenshot-worthy view you've found in an open world?" } },
  { id: "fps", label: { zh: "战术射击", en: "Tactical shooters" }, weight: 2, opener: { zh: "CS2 / Apex / 塔科夫，来一局？顺便聊聊你最喜欢的地图。", en: "CS2, Apex or Tarkov — want to queue up? Tell me your favourite map." } },
  { id: "anime", label: { zh: "动画", en: "Anime" }, weight: 1, opener: { zh: "最近有哪部动画让你看完还想了很久？我的片单正在整理。", en: "Any anime that stayed with you after the finale? I'm still building my list." } },
  { id: "mobile", label: { zh: "手游抽卡", en: "Gacha games" }, weight: 0, opener: { zh: "我玩得不多，但很好奇你为什么喜欢它——给我安利一下？", en: "Not really my thing, but I'm curious why you love it. Convince me?" } },
  { id: "story", label: { zh: "剧情向独立游戏", en: "Story-driven indies" }, weight: 2, opener: { zh: "有没有一款小体量游戏，结局让你在屏幕前坐了很久？", en: "Is there a small game whose ending kept you sitting in front of the screen?" } }
];

/* ---------- 文案 ---------- */

export const profileCopy = {
  skip: { zh: "跳到正文", en: "Skip to content" },
  nav: {
    paradox: { zh: "矛盾", en: "Paradox" },
    threads: { zh: "线索", en: "Threads" },
    slots: { zh: "存档", en: "Saves" },
    match: { zh: "相遇", en: "Match" }
  },
  hero: {
    file: { zh: "存档 No.7656 · 最后同步 2026", en: "SAVE No.7656 · LAST SYNC 2026" },
    kicker: { zh: "一份由游玩时间写成的自我介绍", en: "A self-introduction written in playtime" },
    lede: {
      zh: "自我介绍很容易写得好看，游玩记录却骗不了人。所以这一次，我不先说「我是谁」，而是把自己的 Steam 存档和亲手写下的游戏感想摊开，像分析一位陌生玩家那样，分析我自己。",
      en: "Self-introductions are easy to polish. Play records are not. So instead of telling you who I am, I've laid out my Steam save file and the notes I wrote about games, and analysed myself the way I'd analyse a stranger."
    },
    hoursLabel: { zh: "小时", en: "hours" },
    hoursCaption: { zh: "Steam 总游玩时长", en: "total time on Steam" },
    days: { zh: "≈ 不眠不休 {n} 天", en: "≈ {n} days without sleep" },
    owned: { zh: "拥有", en: "Owned" },
    played: { zh: "玩过", en: "Played" },
    rate: { zh: "开封率", en: "Opened" },
    unplayed: { zh: "还有 {n} 款买了没玩——这一点上，我和大家一样。", en: "{n} games bought and never launched. On this, I'm like everyone else." },
    start: { zh: "开始分析", en: "Begin the analysis" }
  },
  paradox: {
    kicker: { zh: "发现一 · 矛盾", en: "FINDING 01 · THE PARADOX" },
    title: { zh: "时间给了对抗，记忆留给单机。", en: "My hours went to versus. My memories stayed with solo." },
    timeLabel: { zh: "时间去了哪里", en: "Where the hours went" },
    timeNote: { zh: "Steam 时长前十", en: "Steam top ten by playtime" },
    memoryLabel: { zh: "记忆留在哪里", en: "Where the memories stayed" },
    memoryNote: { zh: "我写下个人感想的游戏", en: "Games I wrote personal notes about" },
    versus: { zh: "对抗射击", en: "Competitive shooters" },
    solo: { zh: "单机世界", en: "Single-player worlds" },
    stat1: { zh: "的时长花在四款对抗射击上", en: "of my top-ten hours went to four shooters" },
    stat2: { zh: "篇感想写给了对抗游戏", en: "personal notes were written about them" },
    reading: {
      zh: [
        "数据第一眼看上去和我的自我认知完全相反：我一直说自己喜欢「独自进入一个完整世界」，可 CS2 一款游戏的时长，就超过了所有单机加起来。",
        "但我想这并不矛盾。对抗游戏是习惯，按下就开局，一局一次完整的心跳，适合一天里零碎的时间；单机游戏是远行，需要整块的时间，回来时会带着东西。",
        "前者占据了我的时间，后者决定了我会记住什么。这也是为什么我说：时长只是痕迹，不是排名。"
      ],
      en: [
        "At first glance the data contradicts how I see myself. I keep saying I love 'entering a complete world alone', yet CS2 alone outweighs every single-player game combined.",
        "But I don't think it's a contradiction. Versus games are a habit: queue, play, one round of heartbeat at a time, perfect for the scattered gaps in a day. Single-player games are a journey: they need whole blocks of time, and you come back carrying something.",
        "One takes up my time; the other decides what I remember. That's why I say hours are traces, not a ranking."
      ]
    }
  },
  threads: {
    kicker: { zh: "发现二 · 线索", en: "FINDING 02 · THE THREADS" },
    title: { zh: "把我写过的话拆开，只剩四条线。", en: "Take apart everything I've written, and four threads remain." },
    body: {
      zh: "我把每一段游戏感想逐句拆开，看哪些词反复出现。点击一条线索，看看它在哪些游戏里亮起，以及原话是怎么说的。",
      en: "I broke every game note into sentences and looked for what kept recurring. Pick a thread to see which games light up, and what I actually said."
    },
    game: { zh: "游戏", en: "Game" },
    hours: { zh: "时长", en: "Hours" },
    evidence: { zh: "原话证据", en: "In my own words" },
    inferred: { zh: "数据推断", en: "Inferred from data" },
    legendStrong: { zh: "强烈", en: "Strong" },
    legendWeak: { zh: "有一点", en: "Some" },
    conclusionLabel: { zh: "归纳", en: "Synthesis" },
    conclusion: {
      zh: "我喜欢的世界，往往一开始拒绝我，然后慢慢向我敞开。",
      en: "The worlds I love tend to refuse me at first, then slowly open up."
    },
    conclusionBody: {
      zh: "艾尔登法环用难度拒绝我，缺氧用复杂拒绝我，博德之门用无数种可能让我无从选择。而它们最终都以同一种方式奖励我：让我觉得这条路是自己走出来的。",
      en: "Elden Ring refuses me with difficulty, Oxygen Not Included with complexity, Baldur's Gate 3 with too many possibilities. And they all reward me the same way: the path feels like one I carved myself."
    }
  },
  wish: {
    kicker: { zh: "发现三 · 一个愿望", en: "FINDING 03 · A WISH" },
    title: { zh: "我在等一个江湖。", en: "I'm waiting for a jianghu." },
    body: {
      zh: "写博德之门 3 的感想时，我顺手写下了一句与它无关的话：「期待未来能有一部武侠题材作品抵达相近的高度。」回头看，这可能是整份档案里最真实的一句。",
      en: "While writing about Baldur's Gate 3, I added a line that had nothing to do with it: 'I hope a wuxia game might one day reach a similar height.' Looking back, it may be the most honest sentence in this whole file."
    },
    hoursLabel: { zh: "小时在东方题材里寻找它", en: "hours spent searching for it in Chinese-themed worlds" },
    plus: { zh: "的", en: "'s" },
    parts: [
      { appId: 1086940, trait: { zh: "自由度", en: "freedom" } },
      { appId: 1859910, trait: { zh: "情感与侠气", en: "heart & chivalry" } },
      { appId: 1468810, trait: { zh: "漫长成长", en: "long growth" } }
    ],
    unknown: { zh: "还没有人做出来", en: "not made yet" }
  },
  ethic: {
    kicker: { zh: "发现四 · 三句话", en: "FINDING 04 · THREE LINES" },
    title: { zh: "三句话，指向同一件事。", en: "Three lines that point the same way." },
    lines: [
      { text: { zh: "修己以清心为要，涉世以慎言为先。", en: "Cultivate yourself with a clear heart; meet the world with careful words." }, source: { zh: "我留着的一句话", en: "A line I keep" } },
      { text: { zh: "正邪存乎在我，名声留问诸君。", en: "Right and wrong reside within me; reputation is left for others to judge." }, source: { zh: "写给《活侠传》", en: "Written for Legend of Mortal" } },
      { text: { zh: "人言可畏。", en: "Public opinion can be formidable." }, source: { zh: "写给《明末：渊虚之羽》", en: "Written for WUCHANG" } }
    ],
    reading: {
      zh: "判断留给自己，言语保持谨慎，对外面的声音保持清醒。这大概也解释了我为什么偏爱单机：那里没有人替我打分，每一个选择只需要对自己负责，「也不需要证明自己玩得多好」。",
      en: "Keep judgement for yourself, be careful with words, stay clear-eyed about outside noise. It probably explains why I prefer single-player games: nobody grades me there, every choice answers only to me, and there's 'no need to prove how well I play'."
    }
  },
  slots: {
    kicker: { zh: "附录 · 存档位", en: "APPENDIX · SAVE SLOTS" },
    title: { zh: "六个存档位，六段原话。", en: "Six save slots, six notes in my own words." },
    body: { zh: "点开任意一个存档，读我当时写下的感想。", en: "Open any slot to read what I wrote at the time." },
    hours: { zh: "小时", en: "h" },
    open: { zh: "读取存档", en: "Load save" },
    close: { zh: "收起", en: "Close" },
    noteKicker: { zh: "完整手记", en: "Full note" },
    noteRead: { zh: "阅读全文", en: "Read" },
    anime: { zh: "动画片单还在整理，等它们也有了原话，这里会多出几个存档位。", en: "My anime list is still being sorted. When those have notes too, more slots will appear here." }
  },
  match: {
    kicker: { zh: "最后 · 相遇", en: "FINALLY · MATCH" },
    title: { zh: "我们会聊得来吗？", en: "Would we get along?" },
    body: {
      zh: "这个主页最初的目的，是认识聊得来的玩伴。勾选你喜欢的类型，我按自己的口味算一下契合度，再给你一个开场白。",
      en: "This page exists to meet people I can talk games with. Pick what you enjoy; I'll score the overlap against my own taste and give you an opening line."
    },
    pick: { zh: "你喜欢……（可多选）", en: "You enjoy… (pick any)" },
    empty: { zh: "先选几个标签。", en: "Pick a few tags first." },
    score: { zh: "契合度", en: "Overlap" },
    verdicts: [
      { min: 0, text: { zh: "口味不太一样——但这样反而有得聊。", en: "Different tastes, which means more to talk about." } },
      { min: 35, text: { zh: "有交集。挑一个共同点开始吧。", en: "There's overlap. Start from what we share." } },
      { min: 65, text: { zh: "很合拍。你大概也会在缺氧里熬夜。", en: "Very in sync. You probably lose sleep to Oxygen Not Included too." } },
      { min: 85, text: { zh: "这几乎是另一个我的存档。快来打招呼。", en: "This is practically my own save file. Come say hello." } }
    ],
    opener: { zh: "可以这样开场", en: "Try opening with" },
    send: { zh: "用这句话给我写信", en: "Email me this line" },
    subject: { zh: "从你的主页来：", en: "From your homepage: " },
    copy: { zh: "复制邮箱", en: "Copy email" },
    copied: { zh: "已复制", en: "Copied" },
    copyFailed: { zh: "复制失败，请手动选择", en: "Couldn't copy, select it manually" },
    steam: { zh: "Steam 主页", en: "Steam profile" },
    github: { zh: "GitHub", en: "GitHub" }
  },
  footer: {
    line: { zh: "本档案由真实游玩数据与本人原话生成，结论仅代表此刻的我。", en: "Generated from real play data and my own words. The conclusions describe me as of now." },
    archive: { zh: "旧版频道：", en: "Older channels: " }
  }
} satisfies Record<string, unknown>;

export function fill(template: string, n: string | number) {
  return template.replace("{n}", String(n));
}
