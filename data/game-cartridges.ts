import type { GameCartridge } from "@/types/content";

export const gameShopCopy = {
  title: { zh: "荞宇的卡带收藏店", en: "Orion's Cartridge Shop" },
  subtitle: { zh: "六段旅程，一间只在本次访问中营业的收藏店。", en: "Six journeys in a collection shop open for this visit only." },
  tabs: {
    counter: { zh: "开盒柜台", en: "Draw Counter" },
    collection: { zh: "卡带图鉴", en: "Collection" },
    archive: { zh: "游戏档案", en: "Archive" },
    notes: { zh: "游戏手记", en: "Play Notes" }
  },
  counter: {
    eyebrow: { zh: "今日随机入库", en: "Today's Random Stock" },
    title: { zh: "打开一盒游戏回忆", en: "Open a Box of Game Memories" },
    description: {
      zh: "每次开盒都会获得一张卡带。重复卡带将转化为记忆碎片，集齐六款后开放店内手记。",
      en: "Each box contains one cartridge. Duplicates become memory fragments, and collecting all six unlocks the shop note."
    },
    draw: { zh: "打开卡带盒", en: "Open a Box" },
    drawing: { zh: "正在拆封", en: "Opening" },
    complete: { zh: "收藏已经完成", en: "Collection Complete" },
    firstHint: { zh: "第一张卡带正在等待被发现。", en: "Your first cartridge is waiting to be found." },
    newFound: { zh: "新卡带已收入图鉴", en: "New cartridge added" },
    duplicate: { zh: "重复卡带转化为 1 枚记忆碎片", en: "Duplicate converted into 1 memory fragment" },
    exchanged: { zh: "记忆碎片已兑换为新卡带", en: "Memory fragments exchanged for a new cartridge" },
    pity: { zh: "下一盒必定获得未收集卡带", en: "The next box guarantees a missing cartridge" },
    session: { zh: "刷新页面后，本局收藏会重新开始。", en: "Refreshing the page starts a new collection session." }
  },
  stats: {
    collection: { zh: "已收藏", en: "Collected" },
    fragments: { zh: "记忆碎片", en: "Fragments" },
    draws: { zh: "开盒次数", en: "Boxes Opened" }
  },
  collection: {
    eyebrow: { zh: "个人游戏书架", en: "Personal Game Shelf" },
    title: { zh: "卡带图鉴", en: "Cartridge Collection" },
    description: { zh: "点击已获得的卡带，查看它留下的特点与个人回忆。", en: "Select an unlocked cartridge to revisit its traits and personal memory." },
    locked: { zh: "尚未获得", en: "Not Collected" },
    memory: { zh: "个人回忆", en: "Personal Memory" },
    playtime: { zh: "游玩时长", en: "Playtime" },
    exchangeTitle: { zh: "使用 3 枚碎片兑换", en: "Exchange 3 Fragments" },
    exchangeHint: { zh: "选择一张尚未获得的卡带。", en: "Choose one missing cartridge." }
  },
  archive: {
    eyebrow: { zh: "店内终端", en: "Shop Terminal" },
    title: { zh: "游戏档案", en: "Game Archive" },
    description: { zh: "时长只是旅程留下的痕迹，不是作品之间的排名。", en: "Playtime is a trace of each journey, not a ranking between games." }
  },
  notes: {
    eyebrow: { zh: "完成收藏后开放", en: "Unlocked After Completion" },
    title: { zh: "为什么我依然喜欢单机游戏", en: "Why I Still Love Single-Player Games" },
    locked: { zh: "集齐六张卡带后，这篇手记会在柜台后出现。", en: "Collect all six cartridges to reveal this note behind the counter." },
    unlocked: { zh: "六段旅程已经归档，手记现已开放。", en: "All six journeys are archived. The note is now open." },
    read: { zh: "阅读游戏手记", en: "Read Play Note" }
  },
  actions: {
    reset: { zh: "重新开始", en: "Restart" },
    back: { zh: "返回开盒", en: "Back to Counter" }
  }
} as const;

export const gameCartridges: GameCartridge[] = [
  {
    id: "baldurs-gate-3",
    appId: 1086940,
    title: "博德之门 3",
    coverImage: "/games/covers/baldurs-gate-3.jpg",
    genre: { zh: "角色扮演", en: "Role-playing" },
    playtimeHours: 108.7,
    features: [{ zh: "高度自由", en: "Open-ended" }, { zh: "分支叙事", en: "Branching story" }, { zh: "创意解法", en: "Creative solutions" }],
    memory: {
      zh: "它最珍贵的，是一种近乎无边的自由：你心里起了什么念头，世界大多接得住。合上游戏时我常想，若有一日，江湖也能这样回应一个人的奇思，该有多好。",
      en: "Its rarest gift is a freedom with almost no edges: whatever notion crosses your mind, the world can usually catch it. Closing the game, I often think how good it would be if a jianghu could one day answer a wanderer's fancies the same way."
    },
    accent: "coral"
  },
  {
    id: "elden-ring",
    appId: 1245620,
    title: "艾尔登法环",
    coverImage: "/games/covers/elden-ring.jpg",
    genre: { zh: "动作角色扮演", en: "Action RPG" },
    playtimeHours: 74.3,
    features: [{ zh: "自由探索", en: "Exploration" }, { zh: "环境叙事", en: "Worldbuilding" }, { zh: "难度挑战", en: "Challenge" }],
    memory: {
      zh: "交界地从不解释自己，只把遗迹、敌人和长路摆在你面前。一次次倒下，又一次次起身；正因为难，每一处新发现、每一次突破，才都有了分量。这样的旅程，正合我意。",
      en: "The Lands Between never explain themselves; they simply set ruins, enemies and long roads before you. You fall and rise, and fall and rise again, and because it is hard, every discovery and every breakthrough carries weight. A journey like that is exactly to my taste."
    },
    accent: "yellow"
  },
  {
    id: "oxygen-not-included",
    appId: 457140,
    title: "缺氧",
    coverImage: "/games/covers/oxygen-not-included.jpg",
    genre: { zh: "基地经营", en: "Colony Simulation" },
    playtimeHours: 98.2,
    features: [{ zh: "系统联动", en: "Interlocking systems" }, { zh: "基地建设", en: "Base building" }, { zh: "持续优化", en: "Optimization" }],
    memory: {
      zh: "它领我走进了基地经营的门。起初满屏都是看不懂的管线与气体，后来一根根理清，忽然发现它们早已连成一张网——那一刻的豁然开朗，就是它全部的魅力。",
      en: "It led me through the door of base-building. At first the screen was a tangle of pipes and gases I couldn't read; then, one line at a time, I traced them until I saw they had long since formed a web. That sudden clearing of the fog is its whole charm."
    },
    accent: "teal"
  },
  {
    id: "legend-of-mortal",
    appId: 1859910,
    title: "活侠传",
    coverImage: "/games/covers/legend-of-mortal.jpg",
    genre: { zh: "武侠角色扮演", en: "Wuxia RPG" },
    playtimeHours: 147.8,
    features: [{ zh: "细腻情感", en: "Subtle emotion" }, { zh: "武侠气韵", en: "Wuxia spirit" }, { zh: "命运选择", en: "Fateful choices" }],
    memory: {
      zh: "情意写得细，侠气养得足。江湖不在刀剑多少，而在一个人如何自处——正如那句：「正邪存乎在我，名声留问诸君。」",
      en: "Its feelings are drawn with a fine brush, its chivalry steeped deep. A jianghu is measured not by how many blades it holds but by how one carries oneself, as the line goes: 'Right and wrong reside within me; reputation is left for others to judge.'"
    },
    accent: "coral"
  },
  {
    id: "wuchang-fallen-feathers",
    appId: 2277560,
    title: "明末：渊虚之羽",
    coverImage: "/games/covers/wuchang-fallen-feathers.jpg",
    genre: { zh: "类魂动作角色扮演", en: "Soulslike Action RPG" },
    playtimeHours: 28.7,
    features: [{ zh: "明末幻想", en: "Late-Ming fantasy" }, { zh: "动作探索", en: "Action exploration" }, { zh: "场外回响", en: "Public discourse" }],
    memory: {
      zh: "我对这部作品最深的感触，更多来自游戏之外：人言可畏。舆论不仅影响人们如何认识一部作品，有时也会左右它最终以何种方式被记住。",
      en: "My strongest impression of this work comes largely from beyond the game itself: public opinion can be formidable. It shapes how a work is understood and can even influence the way it is ultimately remembered."
    },
    accent: "teal"
  },
  {
    id: "civilization-vi",
    appId: 289070,
    title: "文明 6",
    coverImage: "/games/covers/civilization-vi.jpg",
    genre: { zh: "回合制策略", en: "Turn-based Strategy" },
    playtimeHours: 144.9,
    features: [{ zh: "文明经营", en: "Empire building" }, { zh: "长期规划", en: "Long planning" }, { zh: "多线发展", en: "Many paths" }],
    memory: {
      zh: "文明系列是我在策略游戏里的白月光。领我入门的是《文明 5》，而《文明 6》接过了那盏灯：一回合一回合地筹划，看一座城长成一个时代，然后对自己说——再来一回合。",
      en: "The Civilization series is the first love of my strategy-gaming life. Civilization V led me in; Civilization VI carried the lamp on: planning turn by turn, watching one city grow into an age, then telling myself, just one more turn."
    },
    accent: "yellow"
  },
  {
    id: "phantom-blade-zero",
    appId: 4115450,
    title: "影之刃零",
    coverImage: "/games/covers/phantom-blade-zero.jpg",
    genre: { zh: "武侠动作", en: "Wuxia Action" },
    playtimeHours: 44.8,
    features: [{ zh: "武侠动作", en: "Wuxia action" }, { zh: "刀光连招", en: "Blade combos" }, { zh: "东方美学", en: "Eastern aesthetics" }],
    memory: {
      zh: "像一卷缓缓铺开的长卷。起笔平淡，越往后墨色越浓、刀光越亮；收笔处没有惊雷，只是稳稳落下——不算惊艳，却也不负这一路风尘。",
      en: "Like a scroll slowly unrolled: a plain opening, then ink that deepens and blades that brighten as it goes. The final stroke brings no thunder, only a steady close: not dazzling, but worthy of the road travelled."
    },
    accent: "coral"
  },
  {
    id: "tale-of-immortal",
    appId: 1468810,
    title: "鬼谷八荒",
    coverImage: "/games/covers/tale-of-immortal.jpg",
    genre: { zh: "修仙模拟", en: "Cultivation Sim" },
    playtimeHours: 105.8,
    features: [{ zh: "修仙世界", en: "Cultivation" }, { zh: "开放成长", en: "Open growth" }, { zh: "随机际遇", en: "Encounters" }],
    memory: {
      zh: "从一介无名散修起步，机缘、因果与人情一点点铺成自己的道途。路上的偶然总比必然多，可正是这些偶然，让百年修行有了分量。",
      en: "It begins with a nameless wandering cultivator; chance encounters, karma and human ties slowly pave a path of one's own. There is always more chance than certainty along the way, and that is what gives a century of cultivation its weight."
    },
    accent: "teal"
  }
];

/** 首页「六个存档」的顺序（由本人挑选）。其余条目仍保留给迷雾地图等页面使用。 */
export const featuredSaveIds = ["legend-of-mortal", "baldurs-gate-3", "oxygen-not-included", "civilization-vi", "phantom-blade-zero", "elden-ring"] as const;

export const featuredSaves = featuredSaveIds.map((id) => gameCartridges.find((game) => game.id === id)!);
