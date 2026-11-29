# Orion Jiang Personal Homepage

蒋荞宇的个人主页：介绍自己、记录喜欢的东西，也认识聊得来的玩伴。

## 当前版本：个人手账

首页面向两类访客：想一起玩的玩家，以及求学 / 求职场景的人。风格是安静的纸、墨、朱砂，页面结构像一本手账：首屏写明身份、目录和近况，后面依次是：

- 壹 我怎么玩：Steam 数据洞察（对抗 vs 单机）、四条线索、六个存档的原话感想
- 贰 我在看的：动画年表（现在 / 留下感触的 / 漫画 / 入坑时）
- 叁 我做过的东西：和 AI 协作完成的三个工具
- 肆 手记
- 伍 来打个招呼：「一起玩」与「正式联系」两个入口

彩蛋页 `/map/` 是一张迷雾地图，可以一块块揭开来认识我。

维护位置：
- 首页文案、动画片单、作品：`data/about.ts`；页面：`components/home/`
- Steam 数据：`data/games.ts`（`steamStats.syncedAt` 为同步日期；Steam 已不向未登录访客公开完整游戏库，总时长为下限值）
- 迷雾地图：`data/map.ts`、`data/chronicle.ts`、`components/profile/fog-map.tsx`

## 上一版本（已被替换的首页）

- 首页顺序：个人介绍、喜欢的东西、最近的记录、认识一下。
- 六款游戏封面可直接展开个人感想，无需抽卡或解锁；中文感想沿用已确认的内容。
- 尚未确认的动画片单和原有模拟旅行、学习文章不在新版首页展示。
- 首页文案及双语游戏名：`data/home.ts`；个人资料与邮箱：`data/site-config.ts`。
- 游戏封面、特点和个人感想：`data/game-cartridges.ts`；文章正文：`content/articles/`。
- 页面结构：`components/personal-homepage.tsx`；局部样式：`components/personal-homepage.module.css`。
- 邮箱支持一键复制，语言设置会保存在当前浏览器中。
- 原 Games、Anime、Side B 页面保留供回顾，不再作为新版首页导航入口。

## 技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- next-themes
- lucide-react
- GitHub Pages 静态部署

## 功能

- 响应式首页，适配手机、平板、桌面
- 浅色 / 深色模式切换
- 中文 / 英文切换
- 以个人介绍为中心的单页阅读布局
- 游戏个人感想可直接展开，文章可直接阅读
- Email、Steam、GitHub 联系入口
- 今日一句在两条内容之间随刷新轮换
- 本地 Markdown 文章详情页
- sitemap、robots、Open Graph 图片、404 页面
- GitHub Pages 静态导出，Vercel 可选部署

## 项目结构

```txt
app/
  garden/[slug]/page.tsx
  games/page.tsx
  anime/page.tsx
  side-b/page.tsx
  globals.css
  layout.tsx
  not-found.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  sections/
  ui/
  article-page-content.tsx
  language-provider.tsx
  language-toggle.tsx
  motion.tsx
  not-found-content.tsx
  personal-mark.tsx
  providers.tsx
  site-header.tsx
  games-page.tsx
  anime-page.tsx
  side-b-page.tsx
  theme-toggle.tsx
content/
  articles/
data/
  articles.ts
  contact.ts
  interests.ts
  likes.ts
  quotes.ts
  site.ts
  site-config.ts
  games.ts
  anime.ts
  side-b.ts
lib/
  articles.ts
  format-date.ts
  markdown.tsx
  quote-rotation.ts
types/
  content.ts
public/
  games/covers/
  side-b/
  og-image.png
```

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

## 构建

```bash
npm run build
```

静态导出结果会生成在 `out/`。

GitHub Pages 仓库站点路径构建：

```powershell
$env:NEXT_PUBLIC_BASE_PATH='/orion-homepage'
npm.cmd run build
```

## 修改个人信息

优先修改 `data/site-config.ts`：

- `name`
- `englishName`
- `email`
- `githubUrl`
- `instagramUrl`
- `siteUrl`
- `description`

如果 `instagramUrl` 为空，联系区会自动隐藏 Instagram，避免显示占位链接。

页面文案集中在 `data/site.ts`，包含中文和英文两套内容。

`Now / 最近在做什么` 也在 `data/site.ts` 中维护，适合更新正在学习、最近阅读和正在保持的习惯。

`Likes / 喜欢的事物` 在 `data/likes.ts` 中维护，适合放书、工具、音乐、城市和设计偏好等低成本长期内容。

如果想记录单机游戏感想，可以在 `data/likes.ts` 维护“单机游戏”偏好，在 `data/site.ts` 的 `now` 更新最近状态，并按下方方式新增一篇 `游戏手记 / Play Notes` 文章。

## 新增文章

1. 在 `content/articles/` 新增 Markdown 文件，例如：

   ```txt
   content/articles/my-new-note.md
   ```

2. 使用当前双语结构：

   ```md
   <!-- zh -->

   ## 中文标题

   中文正文。

   <!-- en -->

   ## English Title

   English content.
   ```

3. 在 `data/articles.ts` 增加对应元数据：

   ```ts
   {
     slug: "my-new-note",
     channel: "main",
     title: { zh: "中文标题", en: "English Title" },
     publishedAt: "2026-06-18",
     category: { zh: "分类", en: "Category" },
     tags: [{ zh: "标签", en: "Tag" }],
     summary: { zh: "中文摘要", en: "English summary" },
     readingTime: { zh: "3 分钟阅读", en: "3 min read" }
   }
   ```

4. 访问 `/garden/my-new-note/` 检查文章页。

`channel` 使用：

- `main`：显示在首页数字花园
- `games`：显示在 Games 的游戏手记
- `anime`：显示在 Anime 的动画手记

## 维护 Side B

- `/side-b/` 是 Games 与 Anime 的轻量频道入口，双语文案集中在 `data/side-b.ts`
- Games 文案、Steam 统计、时长排行和偏好集中在 `data/games.ts`
- Anime 文案、追番状态和偏好集中在 `data/anime.ts`
- Steam 封面放在 `public/games/covers/`，并通过 `coverImage` 绑定到游戏数据
- 原创钢笔插画放在 `public/side-b/`，当前文件为 `hero.webp`、`anime.webp`、`games.webp` 和 `notes.webp`
- 替换插画时保持相同文件名即可，不需要修改组件

## GitHub Pages 部署

项目已经在 `next.config.ts` 中配置：

- `output: "export"`
- `images.unoptimized: true`
- `NEXT_PUBLIC_BASE_PATH` 支持仓库站点路径

仓库站点地址：

```txt
https://backwardk.github.io/orion-homepage/
```

GitHub Pages 设置：

1. 打开仓库 `Settings -> Pages`
2. `Build and deployment`
3. `Source` 选择 `GitHub Actions`
4. 推送到 `main` 后等待 `Deploy to GitHub Pages` workflow 完成

## GitHub Pages 404 排查

如果出现 `There isn't a GitHub Pages site here`：

- 确认仓库是 Public，或当前账号支持私有库 Pages
- 确认 `Settings -> Pages -> Source` 是 `GitHub Actions`
- 确认 Actions 中 `Deploy to GitHub Pages` 成功
- 确认最近提交已经 push 到 GitHub
- 确认构建时 `NEXT_PUBLIC_BASE_PATH=/orion-homepage`
- 等待 GitHub Pages 首次发布完成后再刷新

## Vercel 部署

Vercel 可以直接导入仓库：

1. Import Git Repository
2. 使用默认 Next.js 设置
3. `NEXT_PUBLIC_BASE_PATH` 留空
4. Deploy

## 维护原则

- 个人信息优先放在 `data/site-config.ts`
- 双语页面文案放在 `data/site.ts`
- 近况内容放在 `data/site.ts` 的 `now`
- 喜欢的事物放在 `data/likes.ts`
- 文章元数据放在 `data/articles.ts`
- 文章正文放在 `content/articles/`
- 保持视觉克制、留白充足、链接真实可用

## 维护 Games 与 Anime

- 单机书架通过 `data/games.ts` 的 `singlePlayerOrder` 控制顺序，游戏特点和简介也集中在同一文件
- Steam 前十时长排行和汇总统计在 `data/games.ts`，页面默认只展示前三，其余折叠
- Steam 数据只保存 AppID、游戏名、时长和最后游玩日期
- Games 页面使用 `channel: "games"` 的 Markdown 文章
- Anime 页面使用 `channel: "anime"` 的 Markdown 文章
- `app/games/`、`app/anime/` 是独立静态路由
- `/side-b/` 仅作为两个频道的选择入口
