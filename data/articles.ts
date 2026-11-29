import type { Article } from "@/types/content";

export const articles: Article[] = [
  {
    slug: "single-player-games",
    channel: "games",
    title: {
      zh: "为什么我依然喜欢单机游戏",
      en: "Why I Still Love Single-Player Games"
    },
    publishedAt: "2026-06-18",
    category: {
      zh: "游戏手记",
      en: "Play Notes"
    },
    tags: [
      { zh: "单机游戏", en: "Single-player Games" },
      { zh: "叙事", en: "Storytelling" },
      { zh: "沉浸", en: "Immersion" }
    ],
    summary: {
      zh: "不是评测，也不是攻略，只是收好那些让我停下脚步、记了很久的时刻。",
      en: "Not a review or a guide, just notes on the game moments that stay with me."
    },
    readingTime: {
      zh: "3 分钟阅读",
      en: "3 min read"
    }
  },
  {
    slug: "building-with-ai",
    channel: "main",
    title: {
      zh: "和 AI 一起做工具：我学到的四件事",
      en: "Building Tools with AI: Four Things I Learned"
    },
    publishedAt: "2026-11-29",
    category: {
      zh: "制作手记",
      en: "Build Notes"
    },
    tags: [
      { zh: "AI 协作", en: "AI collaboration" },
      { zh: "规则", en: "Rules" },
      { zh: "验收", en: "Verification" }
    ],
    summary: {
      zh: "代码大部分是 AI 写的。我真正做的，是把模糊的麻烦拆成规则、边界和验收标准。",
      en: "AI wrote most of the code. My job was turning vague problems into rules, boundaries and acceptance criteria."
    },
    readingTime: {
      zh: "5 分钟阅读",
      en: "5 min read"
    }
  }
];
