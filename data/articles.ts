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
      zh: "代码大多出自 AI 之手。真正的功课，是先学会管理一个项目——否则只是在向 AI 许愿。",
      en: "AI wrote most of the code. The real homework was learning to manage a project first; otherwise you're just making wishes at AI."
    },
    readingTime: {
      zh: "6 分钟阅读",
      en: "6 min read"
    }
  }
];
