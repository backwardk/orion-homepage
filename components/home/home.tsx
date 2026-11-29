"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { Toggles } from "@/components/profile/fog-map";
import { aboutCopy as a, animeEras, works } from "@/data/about";
import { articles } from "@/data/articles";
import { gameCartridges } from "@/data/game-cartridges";
import { steamProfileUrl, steamStats } from "@/data/games";
import { gameName, hourSegments, matchTags, threads, versusShare } from "@/data/profile";
import { siteConfig } from "@/data/site-config";
import { formatDate } from "@/lib/format-date";
import styles from "@/components/home/home.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const fmt = (text: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce((out, [key, value]) => out.split(`{${key}}`).join(String(value)), text);

const sectionOrder = ["games", "anime", "works", "notes", "contact"] as const;

export function Home() {
  const { t } = useLanguage();
  return (
    <div className={styles.page}>
      <a href="#main" className={styles.skip}>{t(a.skip)}</a>
      <TopBar />
      <main id="main">
        <Hero />
        <Section id="games"><Games /></Section>
        <Section id="anime"><Anime /></Section>
        <Section id="works"><Works /></Section>
        <Section id="notes"><Notes /></Section>
        <Section id="contact"><Contact /></Section>
      </main>
      <Footer />
    </div>
  );
}

/* ---------- 框架 ---------- */

export function TopBar({ prefix = "" }: { prefix?: string }) {
  const { t, language } = useLanguage();
  return (
    <header className={styles.top}>
      <div className={styles.topInner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.seal} aria-hidden="true">荞</span>
          <span>{language === "zh" ? "蒋荞宇" : "Orion Jiang"}</span>
        </Link>
        <nav className={styles.nav} aria-label={language === "zh" ? "主导航" : "Main"}>
          {sectionOrder.map((id) => <a key={id} href={`${prefix ? basePath + prefix : ""}#${id}`}>{t(a.nav[id])}</a>)}
        </nav>
        <Toggles />
      </div>
    </header>
  );
}

/** 章节题图：钢笔插画，白天与夜间各一张（夜间版已预先反相并烘焙到深色纸底）。 */
const chapterArt: Record<(typeof sectionOrder)[number], { file: string; w: number; h: number }> = {
  games: { file: "ch-games", w: 711, h: 900 },
  anime: { file: "ch-anime", w: 900, h: 758 },
  works: { file: "ch-works", w: 900, h: 742 },
  notes: { file: "ch-notes", w: 900, h: 519 },
  contact: { file: "ch-contact", w: 900, h: 709 }
};

function ChapterArt({ id }: { id: (typeof sectionOrder)[number] }) {
  const art = chapterArt[id];
  return (
    <div className={styles.chArt} aria-hidden="true">
      {(["light", "dark"] as const).map((mode) => (
        <Image
          key={mode}
          className={mode === "light" ? styles.deskLight : styles.deskDark}
          src={`${basePath}/art/${art.file}${mode === "dark" ? "-dark" : ""}.webp`}
          alt=""
          width={art.w}
          height={art.h}
          sizes="(min-width: 960px) 220px, 150px"
        />
      ))}
    </div>
  );
}

function Section({ id, children }: { id: (typeof sectionOrder)[number]; children: React.ReactNode }) {
  const { t } = useLanguage();
  const meta = a.sections[id];
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.margin}>
        <span className={styles.no} aria-hidden="true">{t(meta.no)}</span>
        <h2 id={`${id}-title`} className={styles.h2}>{t(meta.title)}</h2>
        <p className={styles.marginNote}>{t(meta.margin)}</p>
        <ChapterArt id={id} />
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

/* ---------- 首屏 ---------- */

function Hero() {
  const { t, language } = useLanguage();
  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.heroMain}>
        <p className={styles.role}>{t(a.hero.role)}</p>
        <h1 id="hero-name" className={styles.name}>
          <span lang="zh-CN">蒋荞宇</span>
          <em>Orion Jiang</em>
        </h1>
        <p className={styles.intro}>{t(a.hero.intro)}</p>
        <p className={styles.trait}>{t(a.hero.trait)}</p>
      </div>

      <div className={styles.side}>
      <figure className={styles.desk}>
        {(["light", "dark"] as const).map((mode) => (
          <Image
            key={mode}
            className={mode === "light" ? styles.deskLight : styles.deskDark}
            src={`${basePath}/art/${mode === "light" ? "desk" : "desk-dark"}.webp`}
            alt={mode === "light" ? (language === "zh" ? "钢笔插画：深夜的书桌，台灯照着一摞复习书，旁边是游戏手柄、摊开的笔记本和一杯茶" : "Ink illustration: a desk at night, a lamp over a stack of study books, a game controller, an open notebook and a cup of tea") : ""}
            width={1536}
            height={1024}
            priority={mode === "light"}
            sizes="(min-width: 960px) 460px, 100vw"
          />
        ))}
      </figure>
      <nav className={styles.contents} aria-label={t(a.hero.contents)}>
        <p className={styles.contentsLabel}>{t(a.hero.contents)}</p>
        <ol>
          {sectionOrder.map((id) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span className={styles.cNo}>{t(a.sections[id].no)}</span>
                <span className={styles.cTitle}>{t(a.sections[id].title)}</span>
                <span className={styles.leader} aria-hidden="true" />
                <span className={styles.cTag}>{t(a.nav[id])}</span>
              </a>
            </li>
          ))}
        </ol>
        <Link href="/map/" className={styles.egg}>{t(a.hero.egg)} →</Link>
      </nav>
      </div>

      <div className={styles.now}>
        <p className={styles.nowLabel}>{t(a.now.label)}</p>
        <dl>
        {a.now.items.map((item) => (
          <div key={item.k.zh}>
            <dt>{t(item.k)}</dt>
            <dd>{t(item.v)}</dd>
          </div>
        ))}
        <div className={styles.nowSync}>
          <dt>{t(a.now.synced)}</dt>
          <dd>{formatDate(steamStats.syncedAt, language)}</dd>
        </div>
        </dl>
      </div>
    </section>
  );
}

/* ---------- 壹 游戏 ---------- */

function Games() {
  const { t, language } = useLanguage();
  const [slot, setSlot] = useState(gameCartridges[0].id);
  const current = gameCartridges.find((game) => game.id === slot)!;
  const total = hourSegments.reduce((sum, segment) => sum + segment.hours, 0);
  const note = articles.find((article) => article.slug === "single-player-games");

  return (
    <>
      <p className={styles.insight}>{t(a.games.insight)}</p>
      <p className={styles.para}>{fmt(t(a.games.insightBody), { share: Math.round(versusShare * 100) })}</p>

      <figure className={styles.strips}>
        <figcaption>{t(a.games.hoursLabel)}</figcaption>
        <div className={styles.strip}>
          {hourSegments.map((segment) => (
            <span key={segment.appId} className={segment.kind === "versus" ? styles.sSteel : styles.sRed} style={{ flexGrow: segment.hours }} title={`${t(segment.name)} · ${segment.hours} h`}>
              {segment.hours / total > 0.12 ? `${t(segment.name)} ${Math.round(segment.hours)}h` : ""}
            </span>
          ))}
        </div>
        <figcaption>{t(a.games.memoryLabel)}</figcaption>
        <div className={styles.strip}>
          {gameCartridges.map((game) => (
            <span key={game.id} className={styles.sRed} style={{ flexGrow: 1 }}>{t(gameName(game.appId))}</span>
          ))}
        </div>
        <p className={styles.total}>
          {t(a.games.total)} <b>{steamStats.totalHours.toLocaleString(language === "zh" ? "zh-CN" : "en-US")}</b> h
        </p>
      </figure>
      <p className={styles.latest}>{t(a.games.latest)}</p>

      <h3 className={styles.h3}>{t(a.games.threadsTitle)}</h3>
      <ul className={styles.threads}>
        {threads.map((thread) => {
          const glyph = { freedom: "由", weight: "重", system: "网", jianghu: "侠" }[thread.id];
          return (
            <li key={thread.id}>
              <span className={styles.threadGlyph} aria-hidden="true">{glyph}</span>
              <strong>{t(thread.name)}</strong>
              <p>{t(thread.reading)}</p>
            </li>
          );
        })}
      </ul>

      <h3 className={styles.h3}>{t(a.games.savesTitle)}</h3>
      <p className={styles.hint}>{t(a.games.savesHint)}</p>
      <div className={styles.covers} role="group" aria-label={t(a.games.savesTitle)}>
        {gameCartridges.map((game) => (
          <button key={game.id} type="button" aria-pressed={slot === game.id} onClick={() => setSlot(game.id)} className={styles.cover}>
            <Image src={`${basePath}${game.coverImage}`} alt="" width={160} height={240} />
            <span>{t(gameName(game.appId))}</span>
          </button>
        ))}
      </div>
      <blockquote className={styles.memory} key={current.id} aria-live="polite">
        <p>{t(current.memory)}</p>
        <footer>—— {t(gameName(current.appId))} · {t(current.genre)} · {current.playtimeHours} {t(a.games.hours)}</footer>
      </blockquote>

      {note && <Link href={`/garden/${note.slug}/`} className={styles.more}>{t(a.games.readNote)} →</Link>}
    </>
  );
}

/* ---------- 贰 动画 ---------- */

function Anime() {
  const { t } = useLanguage();
  return (
    <>
      <div className={styles.eras}>
        {animeEras.map((era) => (
          <div key={era.id} className={`${styles.era} ${era.id === "now" ? styles.eraNow : ""}`}>
            <h3>{t(era.label)}</h3>
            <ul>
              {era.items.map((item) => (
                <li key={item.title.zh}>
                  <span className={styles.animeTitle}>{t(item.title)}</span>
                  {item.tag && <span className={styles.animeTag}>{t(item.tag)}</span>}
                  {item.note && <span className={styles.animeNote}>{t(item.note)}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- 叁 作品 ---------- */

const zhOrdinal = ["一", "二", "三", "四", "五"];

function Works() {
  const { t, language } = useLanguage();
  return (
    <>
      <p className={styles.para}><b>{t(a.works.role)}：</b>{t(a.works.roleBody)}</p>
      <ol className={styles.works}>
        {works.map((work, index) => (
          <li key={work.id} className={styles.work}>
            <span className={styles.workNo} aria-hidden="true">{language === "zh" ? zhOrdinal[index] : index + 1}</span>
            <div>
              <h3>{t(work.name)} <small>{work.year}</small></h3>
              <p className={styles.problem}>{t(work.problem)}</p>
              <ul className={styles.points}>
                {work.points.map((point) => <li key={point.zh}>{t(point)}</li>)}
              </ul>
              <p className={styles.workMeta}>
                <span>{work.stack}</span>
                {work.url ? (
                  <a href={work.url} target="_blank" rel="noreferrer">{t(a.works.source)} ↗</a>
                ) : (
                  <span>{t(work.visibility === "private" ? a.works.private : a.works.personal)}</span>
                )}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

/* ---------- 肆 手记 ---------- */

function Notes() {
  const { t, language } = useLanguage();
  const list = ["building-with-ai", "single-player-games"].map((slug) => articles.find((article) => article.slug === slug)).filter((article): article is (typeof articles)[number] => Boolean(article));
  return (
    <ul className={styles.notes}>
      {list.map((article) => (
        <li key={article.slug}>
          <Link href={`/garden/${article.slug}/`}>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, language)}</time>
            <strong>{t(article.title)}</strong>
            <span>{t(article.summary)}</span>
            <em>{t(article.readingTime)} · {t(a.notes.read)} →</em>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ---------- 伍 联系 ---------- */

function Contact() {
  const { t } = useLanguage();
  const [copy, setCopy] = useState<"" | "ok" | "fail">("");
  const openers = matchTags.filter((tag) => ["fps", "colony", "wuxia", "souls"].includes(tag.id));

  async function doCopy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopy("ok");
    } catch {
      setCopy("fail");
    }
    setTimeout(() => setCopy(""), 2500);
  }

  return (
    <div className={styles.contact}>
      <div>
        <h3 className={styles.h3}>{t(a.contact.play)}</h3>
        <p className={styles.para}>{t(a.contact.playBody)}</p>
        <ol className={styles.openers}>
          {openers.map((tag) => (
            <li key={tag.id}>
              <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(t(a.contact.subject) + t(tag.label))}&body=${encodeURIComponent(t(tag.opener))}`}>
                「{t(tag.opener)}」
              </a>
            </li>
          ))}
        </ol>
        <a className={styles.link} href={steamProfileUrl} target="_blank" rel="noreferrer">Steam ↗</a>
      </div>
      <div>
        <h3 className={styles.h3}>{t(a.contact.formal)}</h3>
        <p className={styles.para}>{t(a.contact.formalBody)}</p>
        <p className={styles.email}>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <button type="button" onClick={doCopy}>{copy === "ok" ? t(a.contact.copied) : copy === "fail" ? t(a.contact.copyFailed) : t(a.contact.copy)}</button>
        </p>
        <a className={styles.link} href={siteConfig.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
    </div>
  );
}

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className={styles.footer}>
      <p><Link href="/map/">{t(a.footer.map)}</Link> · {t(a.footer.older)}：<Link href="/games/">Games</Link> · <Link href="/anime/">Anime</Link> · <Link href="/side-b/">Side B</Link></p>
      <p>© {new Date().getFullYear()} {siteConfig.copyrightName}</p>
    </footer>
  );
}
