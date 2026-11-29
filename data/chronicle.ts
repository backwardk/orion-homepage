import type { LocalizedText } from "@/types/content";

/** 编年史里每块地的正文。数字类内容在组件里由 data/profile.ts 推导。 */

type L = LocalizedText;

export const chronicleCopy: Record<string, { lead?: L; body?: L[] }> = {
  home: {
    lead: {
      zh: "这是一张地图，不是一份简历。",
      en: "This is a map, not a résumé."
    },
    body: [
      {
        zh: "我把自己的 Steam 存档和亲手写下的游戏感想，拆成了 28 块地，盖上了迷雾。你每回合只能揭开迷雾边缘的一块。",
        en: "I took my Steam save file and the notes I've written about games, cut them into 28 tiles, and covered them in fog. Each turn you can lift the fog from one tile at its edge."
      },
      {
        zh: "这么做是因为我发现，我喜欢的世界都是这样的：一开始什么都不告诉你，然后慢慢敞开。认识一个人，大概也是这样。",
        en: "I made it this way because the worlds I love all work like this: they tell you nothing at first, then slowly open up. Getting to know a person is probably the same."
      }
    ]
  },
  hours: {
    body: [
      {
        zh: "这是 Steam 替我记下的总游玩时长，约等于不眠不休 {days} 天。我拥有 {owned} 款游戏，打开过 {played} 款。",
        en: "That's my total playtime as Steam records it: roughly {days} days without sleep. I own {owned} games and have launched {played} of them."
      },
      {
        zh: "数字本身不说明什么。它只是痕迹，不是排名。真正有意思的，是这些时间去了哪里。",
        en: "The number alone says little. It's a trace, not a ranking. What's interesting is where the time went."
      }
    ]
  },
  unplayed: {
    body: [
      {
        zh: "{n} 款买了、却从没打开过的游戏，都在这片荒地里。",
        en: "{n} games bought and never launched. They all live on this plot."
      },
      {
        zh: "大概每个玩家都有这样一片荒地。它不是浪费，是「总有一天会去」的那份余地。",
        en: "Every player probably has a plot like this. Not waste, just room for 'someday'."
      }
    ]
  },
  wish: {
    body: [
      {
        zh: "写博德之门 3 的感想时，我顺手写下了一句与它无关的话：「期待未来能有一部武侠题材作品抵达相近的高度。」",
        en: "Writing about Baldur's Gate 3, I added a line unrelated to it: 'I hope a wuxia game might one day reach a similar height.'"
      },
      {
        zh: "回头看，这可能是整张地图上最真实的一句。我在三款东方题材游戏里花了 {n} 小时，大概都是在找它。",
        en: "Looking back, it may be the most honest sentence on this map. I've spent {n} hours across three Chinese-themed games, probably looking for it."
      }
    ]
  },
  lines: {
    body: [
      {
        zh: "判断留给自己，言语保持谨慎，对外面的声音保持清醒。",
        en: "Keep judgement for yourself, be careful with words, stay clear-eyed about outside noise."
      },
      {
        zh: "这大概也解释了我为什么偏爱单机：那里没有人替我打分，每一个选择只需要对自己负责。",
        en: "It probably explains why I prefer single-player games: nobody grades me there, and every choice answers only to me."
      }
    ]
  },
  anime: {
    body: [
      {
        zh: "动画是我另一片喜欢的土地，但片单还没整理好。",
        en: "Anime is another land I love, but my list isn't sorted yet."
      },
      {
        zh: "我不想随便填几部名作上去。等我写下真正的感想，这块地才会画上东西。",
        en: "I don't want to fill it with famous titles for show. This tile gets drawn only when I've written something real."
      }
    ]
  },
  cs2: {
    body: [
      {
        zh: "整张地图上时间最多的一块地。一个游戏，比我写过感想的六款单机加起来还多一倍。",
        en: "The tile with the most time on the whole map. One game, more than double the six single-player games I've written about combined."
      }
    ]
  },
  apex: {
    body: [
      {
        zh: "第二大的一块。和 CS2 一起，占了时长前十的 {n}%。",
        en: "The second largest. Together with CS2, it's {n}% of my top-ten hours."
      }
    ]
  },
  tarkov: {
    body: [
      {
        zh: "连对抗游戏，我也选了最不宽容的那一款：死亡就失去一切装备。困难换来重量，在这里也成立。",
        en: "Even among shooters, I chose the least forgiving one: die and you lose everything you carried. Difficulty as weight holds here too."
      }
    ]
  },
  bf5: {
    body: [
      {
        zh: "最后一次打开是 2023 年 11 月。有些地，走过就不再回去。",
        en: "Last launched in November 2023. Some places you pass through and never return to."
      }
    ]
  },
  fog1: {
    body: [
      {
        zh: "这里什么也没有。大多数探索都是这样——但你还是走过来看了一眼。",
        en: "Nothing here. Most exploration is like this, and yet you came to look."
      }
    ]
  },
  fog2: {
    body: [
      {
        zh: "又是雾。好的世界不会每一步都给你奖励。",
        en: "Fog again. Good worlds don't reward every step."
      }
    ]
  },
  contact: {
    lead: {
      zh: "地图的这一角是一座驿站。",
      en: "This corner of the map is a waystation."
    },
    body: [
      {
        zh: "我做这个主页，是想认识聊得来的玩伴。不只聊玩了什么，也聊途中发现了什么。挑一句开场白，带着它来找我。",
        en: "I made this page to meet people I can really talk games with, not just about what we played but what we found along the way. Pick an opening line and bring it with you."
      }
    ]
  },
  synthesis: {
    lead: {
      zh: "我喜欢的世界，往往一开始拒绝我，然后慢慢向我敞开。",
      en: "The worlds I love tend to refuse me at first, then slowly open up."
    },
    body: [
      {
        zh: "艾尔登法环用难度拒绝我，缺氧用复杂拒绝我，博德之门用无数种可能让我无从选择。它们最终都用同一种方式奖励我：让我觉得这条路是自己走出来的。",
        en: "Elden Ring refuses me with difficulty, Oxygen Not Included with complexity, Baldur's Gate 3 with too many possibilities. They all reward me the same way: the path feels like one I carved myself."
      },
      {
        zh: "你刚才在这张地图上，也是这样走过来的。",
        en: "Which is also how you just walked across this map."
      }
    ]
  }
};
