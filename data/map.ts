import type { LocalizedText } from "@/types/content";

/**
 * 迷雾地图：28 块地，7 列 × 4 行，奇数行右移半格（odd-r 六边形布局）。
 * 从「荞」出发，只能揭开与已探索地块相邻的迷雾。
 */

export type TileKind = "home" | "stat" | "thread" | "game" | "versus" | "world" | "fog" | "contact" | "key";

export type Tile = {
  id: string;
  row: number;
  col: number;
  glyph: string;
  kind: TileKind;
  title: LocalizedText;
  appId?: number;
  requires?: string[];
};

const T = (id: string, row: number, col: number, glyph: string, kind: TileKind, zh: string, en: string, extra: Partial<Tile> = {}): Tile => ({
  id, row, col, glyph, kind, title: { zh, en }, ...extra
});

export const threadTileIds = ["freedom", "weight", "system", "jianghu"];

export const tiles: Tile[] = [
  T("wish", 0, 0, "待", "key", "我在等一个江湖", "Waiting for a jianghu"),
  T("oni", 0, 1, "", "game", "缺氧", "Oxygen Not Included", { appId: 457140 }),
  T("system", 0, 2, "网", "thread", "从无从下手到看懂系统", "From lost to legible"),
  T("civ", 0, 3, "", "game", "文明 6", "Civilization VI", { appId: 289070 }),
  T("nms", 0, 4, "星", "world", "无人深空", "No Man's Sky", { appId: 275850 }),
  T("freedom", 0, 5, "由", "thread", "被回应的自由", "Freedom that answers back"),
  T("bg3", 0, 6, "", "game", "博德之门 3", "Baldur's Gate 3", { appId: 1086940 }),

  T("weight", 1, 0, "重", "thread", "困难换来的重量", "Weight earned through difficulty"),
  T("er", 1, 1, "", "game", "艾尔登法环", "Elden Ring", { appId: 1245620 }),
  T("hours", 1, 2, "时", "stat", "3,915.6 小时", "3,915.6 hours"),
  T("home", 1, 3, "荞", "home", "起点", "Start"),
  T("paradox", 1, 4, "盾", "key", "矛盾", "The paradox"),
  T("cs2", 1, 5, "斗", "versus", "CS2", "CS2", { appId: 730 }),
  T("apex", 1, 6, "斗", "versus", "Apex 英雄", "Apex Legends", { appId: 1172470 }),

  T("wuchang", 2, 0, "", "game", "明末：渊虚之羽", "WUCHANG: Fallen Feathers", { appId: 2277560 }),
  T("jianghu", 2, 1, "侠", "thread", "江湖在我", "The code within"),
  T("unplayed", 2, 2, "荒", "stat", "61 块荒地", "61 untouched plots"),
  T("note", 2, 3, "记", "world", "一篇手记", "A written note"),
  T("lines", 2, 4, "言", "key", "三句话", "Three lines"),
  T("tarkov", 2, 5, "斗", "versus", "逃离塔科夫", "Escape from Tarkov", { appId: 3932890 }),
  T("bf5", 2, 6, "斗", "versus", "战地 5", "Battlefield V", { appId: 1238810 }),

  T("fog1", 3, 0, "雾", "fog", "雾", "Fog"),
  T("lom", 3, 1, "", "game", "活侠传", "Legend of Mortal", { appId: 1859910 }),
  T("tale", 3, 2, "仙", "world", "鬼谷八荒", "Tale of Immortal", { appId: 1468810 }),
  T("anime", 3, 3, "画", "world", "未绘制的地图", "An unmapped region"),
  T("synthesis", 3, 4, "开", "key", "归纳", "Synthesis", { requires: threadTileIds }),
  T("fog2", 3, 5, "雾", "fog", "又是雾", "More fog"),
  T("contact", 3, 6, "驿", "contact", "驿站", "The waystation")
];

export const tileById = Object.fromEntries(tiles.map((tile) => [tile.id, tile])) as Record<string, Tile>;

export function neighbours(tile: Tile): Tile[] {
  const odd = tile.row % 2 === 1;
  const deltas = odd
    ? [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]]
    : [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]];
  return deltas
    .map(([dr, dc]) => tiles.find((other) => other.row === tile.row + dr && other.col === tile.col + dc))
    .filter((other): other is Tile => Boolean(other));
}

export const mapCopy = {
  turn: { zh: "第 {n} 回合", en: "Turn {n}" },
  explored: { zh: "已探索", en: "Explored" },
  eras: [
    { min: 0, label: { zh: "初见", en: "First sight" } },
    { min: 8, label: { zh: "相识", en: "Acquainted" } },
    { min: 18, label: { zh: "深交", en: "Close" } },
    { min: 28, label: { zh: "知己", en: "Kindred" } }
  ],
  hint: { zh: "点击迷雾边缘的地块，每回合揭开一块。", en: "Click a tile at the edge of the fog. One tile per turn." },
  revealed: { zh: "第 {n} 回合：揭开了「{t}」。", en: "Turn {n}: revealed “{t}”." },
  notAdjacent: { zh: "迷雾太厚了，先探索它旁边的地块。", en: "The fog is too thick. Explore a neighbouring tile first." },
  locked: { zh: "「开」被封住了：先找到四条线索（由、重、网、侠）。", en: "Sealed. Find the four threads first (由 重 网 侠)." },
  revealAll: { zh: "不想走了，直接展开全图", en: "Skip the walk, reveal everything" },
  reset: { zh: "重新起程", en: "Start over" },
  chronicle: { zh: "编年史", en: "Chronicle" },
  chronicleNote: { zh: "你揭开的每一块地，都会按回合记在这里。每个人读到的顺序都不一样。", en: "Every tile you reveal is written here, turn by turn. No two visitors read it in the same order." },
  fogLabel: { zh: "迷雾", en: "Fog" },
  edgeLabel: { zh: "迷雾边缘，可以探索", en: "Fog edge, can be explored" },
  theme: { zh: "切换昼夜", en: "Toggle day and night" },
  day: { zh: "昼", en: "Day" },
  night: { zh: "夜", en: "Night" },
  older: { zh: "旧版频道", en: "Older channels" },
  done: {
    walked: { zh: "全图已探索。你用 {n} 个回合，一块一块读完了一个人。谢谢你没有跳过。", en: "Map complete. You read a person tile by tile in {n} turns. Thanks for not skipping." },
    skipped: { zh: "你选择直接展开全图——这也是一种玩法。不过如果有空，下次试试一步一步走。", en: "You chose to reveal the whole map at once. That's a way to play too. Next time, maybe try walking it." }
  }
} satisfies Record<string, unknown>;
