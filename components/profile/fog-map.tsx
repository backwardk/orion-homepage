"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useLanguage } from "@/components/language-provider";
import { gameCartridges } from "@/data/game-cartridges";
import { steamGames, steamProfileUrl } from "@/data/games";
import { siteConfig } from "@/data/site-config";
import { articles } from "@/data/articles";
import { chronicleCopy } from "@/data/chronicle";
import { mapCopy as m, neighbours, tileById, tiles, type Tile } from "@/data/map";
import {
  gameName,
  hourSegments,
  matchTags,
  memoriesAboutVersus,
  memoriesWritten,
  profileCopy as c,
  saveFile,
  threadMatrix,
  threads,
  versusShare
} from "@/data/profile";
import styles from "@/components/profile/fog-map.module.css";
import type { LocalizedText } from "@/types/content";
import { Seal } from "@/components/seal";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const STORAGE_KEY = "orion-fog-map-v1";
const START = "home";

/* ---------- 六边形几何 ---------- */
const R = 50;
const W = Math.sqrt(3) * R;
const PAD = 6;
const COLS = Math.max(...tiles.map((tile) => tile.col)) + 1;
const ROWS = Math.max(...tiles.map((tile) => tile.row)) + 1;
const VIEW_W = W * (COLS + 0.5) + PAD * 2;
const VIEW_H = R * 2 + R * 1.5 * (ROWS - 1) + PAD * 2;

function centre(tile: Tile) {
  return { x: PAD + W * (tile.col + 0.5 * (tile.row % 2)) + W / 2, y: PAD + R + R * 1.5 * tile.row };
}

function hexPoints(tile: Tile, scale = 1) {
  const { x, y } = centre(tile);
  return Array.from({ length: 6 }, (_, k) => {
    const angle = (Math.PI / 180) * (60 * k - 90);
    return `${(x + R * scale * Math.cos(angle)).toFixed(2)},${(y + R * scale * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

/* ---------- 工具 ---------- */
const fmt = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce((text, [key, value]) => text.split(`{${key}}`).join(String(value)), template);

const zhDigits = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
function zhNumber(n: number) {
  if (n < 10) return zhDigits[n];
  const tens = Math.floor(n / 10);
  return `${tens === 1 ? "" : zhDigits[tens]}十${zhDigits[n % 10]}`;
}

const coverFor = (appId?: number) => gameCartridges.find((game) => game.appId === appId)?.coverImage;
const steamFor = (appId?: number) => steamGames.find((game) => game.appId === appId);

const kindLabel: Record<Tile["kind"], LocalizedText> = {
  home: { zh: "起点", en: "Origin" },
  stat: { zh: "数据", en: "Data" },
  thread: { zh: "线索", en: "Thread" },
  game: { zh: "存档", en: "Save" },
  versus: { zh: "对抗", en: "Versus" },
  world: { zh: "地标", en: "Landmark" },
  fog: { zh: "空地", en: "Empty" },
  contact: { zh: "驿站", en: "Waystation" },
  key: { zh: "发现", en: "Finding" }
};

/** 「展开全图」时按广度优先的顺序补齐，「开」放最后。 */
function bfsOrder(from: string[]): string[] {
  const seen = new Set(from);
  const queue = [...from];
  const out: string[] = [];
  while (queue.length) {
    const tile = tileById[queue.shift()!];
    for (const next of neighbours(tile)) {
      if (!seen.has(next.id)) {
        seen.add(next.id);
        queue.push(next.id);
        out.push(next.id);
      }
    }
  }
  return [...out.filter((id) => id !== "synthesis"), ...out.filter((id) => id === "synthesis")];
}

/* ======================================================================= */

export function FogMap() {
  const { t, language } = useLanguage();
  const [order, setOrder] = useState<string[]>([START]);
  const [skipped, setSkipped] = useState(false);
  const [status, setStatus] = useState("");
  const [focus, setFocus] = useState(START);
  const [hover, setHover] = useState<string | null>(null);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved && Array.isArray(saved.order) && saved.order[0] === START && saved.order.every((id: string) => tileById[id])) {
        setOrder(saved.order);
        setSkipped(Boolean(saved.skipped));
        setFocus(saved.order[saved.order.length - 1]);
      }
    } catch {
      /* 存储不可用时从起点开始 */
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ order, skipped }));
    } catch {
      /* 忽略 */
    }
  }, [order, skipped]);

  const revealed = useMemo(() => new Set(order), [order]);
  const edge = useMemo(() => {
    const set = new Set<string>();
    order.forEach((id) => neighbours(tileById[id]).forEach((n) => !revealed.has(n.id) && set.add(n.id)));
    return set;
  }, [order, revealed]);
  const isLocked = useCallback((tile: Tile) => Boolean(tile.requires?.some((id) => !revealed.has(id))), [revealed]);

  const complete = order.length === tiles.length;
  const era = [...m.eras].reverse().find((item) => order.length >= item.min)!;

  const scrollToEntry = (id: string) => {
    requestAnimationFrame(() => document.getElementById(`entry-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const activate = (tile: Tile) => {
    if (revealed.has(tile.id)) {
      setFocus(tile.id);
      scrollToEntry(tile.id);
      return;
    }
    if (!edge.has(tile.id)) {
      setStatus(t(m.notAdjacent));
      return;
    }
    if (isLocked(tile)) {
      setStatus(t(m.locked));
      return;
    }
    const next = [...order, tile.id];
    setOrder(next);
    setFocus(tile.id);
    setStatus(fmt(t(m.revealed), { n: next.length, t: t(tile.title) }));
    scrollToEntry(tile.id);
  };

  const revealAll = () => {
    setOrder([...order, ...bfsOrder(order)]);
    setSkipped(true);
    setFocus("synthesis");
    setStatus("");
    scrollToEntry("done");
  };

  const reset = () => {
    setOrder([START]);
    setSkipped(false);
    setFocus(START);
    setStatus("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onKey = (event: KeyboardEvent, tile: Tile) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate(tile);
    }
  };

  const turnLabel = (n: number) => (language === "zh" ? `第${zhNumber(n)}回` : `T·${String(n).padStart(2, "0")}`);

  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#chronicle">{t(c.skip)}</a>

      <div className={styles.mapCol}>
        <header className={styles.top}>
          <Link href="/" className={styles.brand}>
            <Seal size={32} className={styles.seal} />
            <span className={styles.brandName}>蒋荞宇<em>Orion Jiang</em></span>
          </Link>
          <Toggles />
        </header>

        <p className={styles.ledger}>
          <span>{fmt(t(m.turn), { n: order.length })}</span>
          <span>{t(m.explored)} {order.length}/{tiles.length}</span>
          <span className={styles.era}>{t(era.label)}</span>
        </p>

        <div className={styles.mapFrame}>
          <svg className={styles.map} viewBox={`0 0 ${VIEW_W.toFixed(1)} ${VIEW_H.toFixed(1)}`} role="group" aria-label={language === "zh" ? "迷雾地图" : "Fog map"}>
            <defs>
              {tiles.filter((tile) => tile.kind === "game").map((tile) => (
                <clipPath key={tile.id} id={`clip-${tile.id}`}><polygon points={hexPoints(tile, 0.95)} /></clipPath>
              ))}
              <filter id="cloud" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.011 0.02" numOctaves="4" seed="11" />
                <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.9 0 0 0 -0.55" result="alpha" />
                <feFlood className={styles.cloudFlood} />
                <feComposite in2="alpha" operator="in" />
              </filter>
              <mask id="fog-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={VIEW_W} height={VIEW_H}>
                <rect width={VIEW_W} height={VIEW_H} fill="black" />
                {tiles.map((tile) => (
                  <polygon
                    key={tile.id}
                    points={hexPoints(tile, 1.05)}
                    fill="white"
                    className={styles.maskHex}
                    style={{ opacity: revealed.has(tile.id) ? 0 : hover === tile.id && edge.has(tile.id) ? 0.5 : 1 }}
                  />
                ))}
              </mask>
            </defs>

            {/* 地貌 */}
            {tiles.map((tile) => {
              const { x, y } = centre(tile);
              const cover = coverFor(tile.appId);
              const labelled = (tile.kind === "versus" || tile.kind === "world") && Boolean(tile.appId);
              return (
                <g key={tile.id} className={`${styles.tile} ${styles[`k_${tile.kind}`] ?? ""}`} aria-hidden="true">
                  <polygon points={hexPoints(tile, 0.95)} className={styles.hexFill} />
                  {tile.kind === "home" ? (
                    <>
                      <mask id="seal-mask" maskUnits="userSpaceOnUse" x={x - 30} y={y - 30} width={60} height={60} style={{ maskType: "alpha" }}>
                        <image href={`${basePath}/art/seal.png`} x={x - 30} y={y - 30} width={60} height={60} />
                      </mask>
                      <rect x={x - 30} y={y - 30} width={60} height={60} className={styles.sealFill} mask="url(#seal-mask)" transform={`rotate(-3 ${x} ${y})`} />
                    </>
                  ) : tile.kind === "game" && cover ? (
                    <image href={`${basePath}${cover}`} x={x - W / 2} y={y - R} width={W} height={R * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#clip-${tile.id})`} className={styles.coverImg} />
                  ) : (
                    <>
                      <text x={x} y={y + (labelled ? 5 : 13)} className={styles.glyph}>{tile.glyph}</text>
                      {labelled && <text x={x} y={y + 27} className={styles.tinyLabel}>{t(gameName(tile.appId ?? 0))}</text>}
                    </>
                  )}
                </g>
              );
            })}

            {/* 迷雾 */}
            <g mask="url(#fog-mask)">
              <rect width={VIEW_W} height={VIEW_H} className={styles.fogBase} />
              <g className={styles.fogDrift}>
                <rect x={-VIEW_W * 0.3} y={-20} width={VIEW_W * 1.6} height={VIEW_H + 40} filter="url(#cloud)" />
              </g>
            </g>

            {/* 交互层 */}
            {tiles.map((tile) => {
              const isRevealed = revealed.has(tile.id);
              const isEdge = edge.has(tile.id);
              const locked = isEdge && isLocked(tile);
              const label = isRevealed ? t(tile.title) : isEdge ? `${t(m.edgeLabel)}${locked ? " (locked)" : ""}` : t(m.fogLabel);
              return (
                <polygon
                  key={tile.id}
                  points={hexPoints(tile, 0.95)}
                  role="button"
                  tabIndex={isRevealed || isEdge ? 0 : -1}
                  aria-label={label}
                  aria-disabled={!isRevealed && !isEdge}
                  className={[
                    styles.hit,
                    isRevealed ? styles.hitOpen : "",
                    isEdge ? styles.hitEdge : "",
                    locked ? styles.hitLocked : "",
                    focus === tile.id ? styles.hitFocus : ""
                  ].join(" ")}
                  onClick={() => activate(tile)}
                  onKeyDown={(event) => onKey(event, tile)}
                  onMouseEnter={() => setHover(tile.id)}
                  onMouseLeave={() => setHover(null)}
                >
                  <title>{label}</title>
                </polygon>
              );
            })}
          </svg>
        </div>

        <p className={styles.status} role="status">{status || t(m.hint)}</p>
        <div className={styles.mapActions}>
          {!complete && <button type="button" onClick={revealAll}>{t(m.revealAll)}</button>}
          {order.length > 1 && <button type="button" onClick={reset}>{t(m.reset)}</button>}
          <Link href="/" className={styles.backHome}>{language === "zh" ? "← 回到主页" : "← Back to homepage"}</Link>
          <a href={`mailto:${siteConfig.email}`} className={styles.quickMail}>{siteConfig.email}</a>
        </div>
      </div>

      <main id="chronicle" className={styles.chron}>
        <header className={styles.chronHead}>
          <h1>{t(m.chronicle)}</h1>
          <p>{t(m.chronicleNote)}</p>
        </header>

        <ol className={styles.entries}>
          {complete && (
            <li id="entry-done" className={`${styles.entry} ${styles.doneEntry}`}>
              <span className={styles.gutter}>{language === "zh" ? "终" : "END"}</span>
              <div className={styles.entryMain}>
                <p className={styles.doneText}>{fmt(t(skipped ? m.done.skipped : m.done.walked), { n: order.length })}</p>
              </div>
            </li>
          )}
          {[...order].reverse().map((id) => {
            const tile = tileById[id];
            const turn = order.indexOf(id) + 1;
            return (
              <li key={id} id={`entry-${id}`} className={`${styles.entry} ${focus === id ? styles.entryFocus : ""} ${styles[`e_${tile.kind}`] ?? ""}`}>
                <span className={styles.gutter}>{turnLabel(turn)}</span>
                <div className={styles.entryMain}>
                  <header className={styles.entryHead}>
                    {tile.kind === "home" ? (
                      <Seal size={52} className={styles.entrySeal} />
                    ) : (
                      <span className={styles.entryGlyph} aria-hidden="true">{tile.glyph || "存"}</span>
                    )}
                    <span>
                      <span className={styles.entryKind}>{t(kindLabel[tile.kind])}</span>
                      <h2>{t(tile.title)}</h2>
                    </span>
                  </header>
                  <EntryBody tile={tile} />
                </div>
              </li>
            );
          })}
        </ol>

        <footer className={styles.footer}>
          <p>{t(c.footer.line)}</p>
          <p>{t(m.older)}：<Link href="/games/">Games</Link> · <Link href="/anime/">Anime</Link> · <Link href="/side-b/">Side B</Link></p>
          <p>© {new Date().getFullYear()} {siteConfig.copyrightName}</p>
        </footer>
      </main>
    </div>
  );
}

/* ---------- 语言 / 昼夜 ---------- */

export function Toggles() {
  const { language, toggleLanguage, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <div className={styles.toggles}>
      <button type="button" onClick={toggleLanguage} aria-label={language === "zh" ? "Switch to English" : "切换到中文"}>
        <span className={language === "zh" ? styles.on : ""}>中</span>/<span className={language === "en" ? styles.on : ""}>EN</span>
      </button>
      <button type="button" onClick={() => setTheme(dark ? "light" : "dark")} aria-label={t(m.theme)}>
        <span className={!dark ? styles.on : ""}>{t(m.day)}</span>/<span className={dark ? styles.on : ""}>{t(m.night)}</span>
      </button>
    </div>
  );
}

/* ---------- 编年史正文 ---------- */

function Paras({ id, values = {} }: { id: string; values?: Record<string, string | number> }) {
  const { t } = useLanguage();
  const copy = chronicleCopy[id];
  if (!copy) return null;
  return (
    <>
      {copy.lead && <p className={styles.lead}>{fmt(t(copy.lead), values)}</p>}
      {copy.body?.map((paragraph, index) => <p key={index} className={styles.para}>{fmt(t(paragraph), values)}</p>)}
    </>
  );
}

function EntryBody({ tile }: { tile: Tile }) {
  const { t, language } = useLanguage();

  switch (tile.id) {
    case "home":
      return (
        <>
          <p className={styles.bigName}><span lang="zh-CN">蒋荞宇</span><em>Orion Jiang</em></p>
          <Paras id="home" />
        </>
      );
    case "hours":
      return (
        <>
          <p className={styles.figure}>{saveFile.totalHours.toLocaleString(language === "zh" ? "zh-CN" : "en-US", { minimumFractionDigits: 1 })}<small>h</small></p>
          <Paras id="hours" values={{ days: saveFile.days.toFixed(0), owned: saveFile.owned, played: saveFile.played }} />
        </>
      );
    case "unplayed":
      return (
        <>
          <OwnedGrid />
          <Paras id="unplayed" values={{ n: saveFile.unplayed }} />
        </>
      );
    case "paradox":
      return <Paradox />;
    case "freedom":
    case "weight":
    case "system":
    case "jianghu":
      return <ThreadEntry id={tile.id} />;
    case "synthesis":
      return <Synthesis />;
    case "wish":
      return <Wish />;
    case "lines":
      return (
        <>
          <div className={`${styles.lines} ${language === "zh" ? styles.vertical : ""}`}>
            {c.ethic.lines.map((line, index) => (
              <figure key={index}><blockquote>{t(line.text)}</blockquote><figcaption>{t(line.source)}</figcaption></figure>
            ))}
          </div>
          <Paras id="lines" />
        </>
      );
    case "note": {
      const note = articles.find((article) => article.slug === "single-player-games");
      return note ? (
        <Link href={`/garden/${note.slug}/`} className={styles.noteLink}>
          <strong>{t(note.title)}</strong>
          <span>{t(note.summary)}</span>
          <em>{t(note.readingTime)} →</em>
        </Link>
      ) : null;
    }
    case "anime":
      return (
        <>
          <svg className={styles.blank} viewBox="0 0 300 70" aria-hidden="true"><path d="M8 52 C60 8, 90 66, 140 30 S230 4, 292 40" /></svg>
          <Paras id="anime" />
        </>
      );
    case "contact":
      return <Contact />;
    default:
      break;
  }

  if (tile.kind === "game") {
    const game = gameCartridges.find((item) => item.appId === tile.appId)!;
    return (
      <div className={styles.save}>
        <Image src={`${basePath}${game.coverImage}`} alt="" width={180} height={270} className={styles.saveCover} />
        <div>
          <p className={styles.saveMeta}>{t(game.genre)} · {game.playtimeHours} h</p>
          <blockquote className={styles.memory}>{t(game.memory)}</blockquote>
          <p className={styles.saveTraits}>{game.features.map(t).join(" / ")}</p>
        </div>
      </div>
    );
  }

  if (tile.kind === "versus" || tile.kind === "world") {
    const entry = steamFor(tile.appId);
    const total = hourSegments.reduce((sum, segment) => sum + segment.hours, 0);
    const top2 = Math.round(((hourSegments[0].hours + hourSegments[1].hours) / total) * 100);
    return (
      <>
        {entry && <p className={`${styles.figure} ${tile.kind === "versus" ? styles.figureSteel : ""}`}>{entry.playtimeHours.toLocaleString()}<small>h</small></p>}
        {chronicleCopy[tile.id] ? <Paras id={tile.id} values={{ n: top2 }} /> : entry?.detail && <p className={styles.para}>{t(entry.detail)}</p>}
      </>
    );
  }

  return <Paras id={tile.id} />;
}

function OwnedGrid() {
  return (
    <div className={styles.owned} aria-hidden="true">
      {Array.from({ length: saveFile.owned }, (_, index) => <i key={index} className={index < saveFile.played ? styles.ownedPlayed : ""} />)}
    </div>
  );
}

function Paradox() {
  const { t, language } = useLanguage();
  const total = hourSegments.reduce((sum, segment) => sum + segment.hours, 0);
  return (
    <>
      <p className={styles.lead}>{t(c.paradox.title)}</p>
      <div className={styles.duel}>
        <p><b className={styles.steel}>{Math.round(versusShare * 100)}%</b>{t(c.paradox.stat1)}</p>
        <p><b className={styles.red}>{memoriesAboutVersus}/{memoriesWritten}</b>{t(c.paradox.stat2)}</p>
      </div>
      <figure className={styles.strips}>
        <figcaption>{t(c.paradox.timeLabel)}</figcaption>
        <div className={styles.strip}>
          {hourSegments.map((segment) => (
            <span key={segment.appId} className={segment.kind === "versus" ? styles.sSteel : styles.sRed} style={{ flexGrow: segment.hours }} title={`${t(segment.name)} · ${segment.hours} h`}>
              {segment.hours / total > 0.12 ? t(segment.name) : ""}
            </span>
          ))}
        </div>
        <figcaption>{t(c.paradox.memoryLabel)}</figcaption>
        <div className={styles.strip}>
          {gameCartridges.map((game) => <span key={game.id} className={styles.sRed} style={{ flexGrow: 1 }} title={t(gameName(game.appId))} />)}
        </div>
      </figure>
      {c.paradox.reading[language].map((paragraph) => <p key={paragraph} className={styles.para}>{paragraph}</p>)}
    </>
  );
}

function ThreadEntry({ id }: { id: string }) {
  const { t } = useLanguage();
  const thread = threads.find((item) => item.id === id)!;
  return (
    <>
      <p className={styles.lead}>{t(thread.reading)}</p>
      <ul className={styles.evidence}>
        {thread.evidence.map((item) => (
          <li key={item.appId}>
            <q>{t(item.quote)}</q>
            <span>{t(gameName(item.appId))}{item.inferred ? ` · ${t(c.threads.inferred)}` : ""}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Synthesis() {
  const { t } = useLanguage();
  return (
    <>
      <Paras id="synthesis" />
      <div className={styles.matrixWrap}>
        <table className={styles.matrix}>
          <thead>
            <tr><td />{threads.map((thread) => <th key={thread.id} scope="col">{t(thread.short)}</th>)}</tr>
          </thead>
          <tbody>
            {threadMatrix.map((row) => (
              <tr key={row.appId}>
                <th scope="row">{t(gameName(row.appId))}</th>
                {threads.map((thread) => {
                  const mark = row.marks[thread.id];
                  return <td key={thread.id}><i className={mark === 2 ? styles.dot2 : mark === 1 ? styles.dot1 : styles.dot0} /></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Wish() {
  const { t } = useLanguage();
  const eastern = [1468810, 1859910, 2277560].reduce((sum, appId) => sum + (threadMatrix.find((row) => row.appId === appId)?.hours ?? 0), 0);
  return (
    <>
      <div className={styles.equation}>
        {c.wish.parts.map((part, index) => {
          const cover = coverFor(part.appId);
          return (
            <span key={part.appId} className={styles.term}>
              {index > 0 && <b className={styles.op} aria-hidden="true">+</b>}
              {cover && <Image src={`${basePath}${cover}`} alt="" width={90} height={135} />}
              <small>{t(gameName(part.appId))}</small>
              <em>{t(part.trait)}</em>
            </span>
          );
        })}
        <span className={styles.term}>
          <b className={styles.op} aria-hidden="true">=</b>
          <span className={styles.unknown} aria-hidden="true">?</span>
          <small>{t(c.wish.unknown)}</small>
        </span>
      </div>
      <Paras id="wish" values={{ n: eastern.toFixed(1) }} />
    </>
  );
}

function Contact() {
  const { t } = useLanguage();
  const [copy, setCopy] = useState<"" | "ok" | "fail">("");
  const openers = matchTags.filter((tag) => tag.weight >= 2);
  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopy("ok");
    } catch {
      setCopy("fail");
    }
    setTimeout(() => setCopy(""), 2500);
  };
  return (
    <>
      <Paras id="contact" />
      <ol className={styles.openers}>
        {openers.map((tag) => (
          <li key={tag.id}>
            <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(t(c.match.subject) + t(tag.label))}&body=${encodeURIComponent(t(tag.opener))}`}>
              <span>{t(tag.label)}</span>
              {t(tag.opener)}
            </a>
          </li>
        ))}
      </ol>
      <p className={styles.addr}>
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <button type="button" onClick={doCopy}>{copy === "ok" ? t(c.match.copied) : copy === "fail" ? t(c.match.copyFailed) : t(c.match.copy)}</button>
      </p>
      <p className={styles.elsewhere}>
        <a href={steamProfileUrl} target="_blank" rel="noreferrer">Steam ↗</a>
        <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
      </p>
    </>
  );
}
