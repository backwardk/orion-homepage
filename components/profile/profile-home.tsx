"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Copy, Gamepad2, Github, Mail } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { gameCartridges } from "@/data/game-cartridges";
import { steamProfileUrl } from "@/data/games";
import { siteConfig } from "@/data/site-config";
import { articles } from "@/data/articles";
import {
  fill,
  gameName,
  hourSegments,
  matchTags,
  memoriesAboutVersus,
  memoriesWritten,
  profileCopy as c,
  saveFile,
  threadMatrix,
  threads,
  versusShare,
  type ThreadId
} from "@/data/profile";
import styles from "@/components/profile/profile-home.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const coverFor = (appId: number) => gameCartridges.find((game) => game.appId === appId)?.coverImage;

export function ProfileHome() {
  const { t } = useLanguage();
  useReveal();

  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#main">{t(c.skip)}</a>
      <Header />
      <main id="main">
        <Hero />
        <Paradox />
        <Threads />
        <Wish />
        <Ethic />
        <Slots />
        <Match />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------- shared ---------------- */

function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.setAttribute("data-shown", ""));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function Kicker({ children }: { children: string }) {
  return <p className={styles.kicker}>{children}</p>;
}

function useCountUp(target: number, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setValue(target * (1 - Math.pow(1 - progress, 4)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

/* ---------------- header ---------------- */

function Header() {
  const { t, language } = useLanguage();
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand} aria-label="Orion Jiang">
          <span className={styles.seal} aria-hidden="true">荞</span>
          <span className={styles.brandText}>
            <strong>{language === "zh" ? "蒋荞宇" : "Orion Jiang"}</strong>
            <small>SAVE FILE ANALYSIS</small>
          </span>
        </Link>
        <nav className={styles.nav} aria-label="Sections">
          <a href="#paradox">{t(c.nav.paradox)}</a>
          <a href="#threads">{t(c.nav.threads)}</a>
          <a href="#slots">{t(c.nav.slots)}</a>
          <a href="#contact">{t(c.nav.match)}</a>
        </nav>
        <div className={styles.controls}>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

/* ---------------- hero ---------------- */

function Hero() {
  const { t, language } = useLanguage();
  const hours = useCountUp(saveFile.totalHours);
  const locale = language === "zh" ? "zh-CN" : "en-US";

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.wrap}>
        <p className={styles.fileTag}><span className={styles.blink} aria-hidden="true" />{t(c.hero.file)}</p>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.heroKicker}>{t(c.hero.kicker)}</p>
            <h1 id="hero-title" className={styles.heroName}>
              <span lang="zh-CN">蒋荞宇</span>
              <span className={styles.heroLatin}>Orion Jiang</span>
            </h1>
            <p className={styles.lede}>{t(c.hero.lede)}</p>
            <a href="#paradox" className={styles.begin}>{t(c.hero.start)}<ArrowDown size={16} aria-hidden="true" /></a>
          </div>

          <aside className={styles.saveCard} aria-label="Steam">
            <div className={styles.saveTop}>
              <span>STEAM / 76561199180646180</span>
              <span>●REC</span>
            </div>
            <p className={styles.hours} aria-label={`${saveFile.totalHours} ${t(c.hero.hoursLabel)}`}>
              <span aria-hidden="true">{hours.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span>
              <small>{t(c.hero.hoursLabel)}</small>
            </p>
            <p className={styles.hoursCaption}>{t(c.hero.hoursCaption)} · {fill(t(c.hero.days), saveFile.days.toFixed(0))}</p>
            <dl className={styles.saveStats}>
              <div><dt>{t(c.hero.owned)}</dt><dd>{saveFile.owned}</dd></div>
              <div><dt>{t(c.hero.played)}</dt><dd>{saveFile.played}</dd></div>
              <div><dt>{t(c.hero.rate)}</dt><dd>{Math.round(saveFile.playRate * 100)}%</dd></div>
            </dl>
            <div className={styles.rateBar} aria-hidden="true"><span style={{ width: `${saveFile.playRate * 100}%` }} /></div>
            <p className={styles.saveFoot}>{fill(t(c.hero.unplayed), saveFile.unplayed)}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ---------------- finding 1: paradox ---------------- */

function Paradox() {
  const { t, language } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  const total = hourSegments.reduce((sum, s) => sum + s.hours, 0);
  const activeSegment = hourSegments.find((s) => s.appId === active);
  const activeMemory = gameCartridges.find((g) => g.appId === active);
  const readout = activeSegment
    ? `${t(activeSegment.name)} · ${activeSegment.hours.toFixed(1)} h · ${((activeSegment.hours / total) * 100).toFixed(1)}%`
    : activeMemory
      ? `${t(gameName(activeMemory.appId))} · ${t(activeMemory.genre)}`
      : " ";

  return (
    <section id="paradox" className={styles.section} aria-labelledby="paradox-title">
      <div className={styles.wrap}>
        <Kicker>{t(c.paradox.kicker)}</Kicker>
        <h2 id="paradox-title" className={styles.h2} data-reveal>{t(c.paradox.title)}</h2>

        <div className={styles.paradoxStats} data-reveal>
          <p><strong className={styles.versusText}>{Math.round(versusShare * 100)}%</strong><span>{t(c.paradox.stat1)}</span></p>
          <p><strong className={styles.soloText}>{memoriesAboutVersus} / {memoriesWritten}</strong><span>{t(c.paradox.stat2)}</span></p>
        </div>

        <div className={styles.bars} data-reveal onMouseLeave={() => setActive(null)}>
          <div className={styles.barRow}>
            <div className={styles.barLabel}><strong>{t(c.paradox.timeLabel)}</strong><span>{t(c.paradox.timeNote)}</span></div>
            <div className={styles.bar} role="list">
              {hourSegments.map((segment, index) => {
                const share = segment.hours / total;
                return (
                  <button
                    key={segment.appId}
                    type="button"
                    role="listitem"
                    className={`${styles.segment} ${segment.kind === "versus" ? styles.segVersus : styles.segSolo} ${active === segment.appId ? styles.segActive : ""}`}
                    style={{ flexGrow: segment.hours, ["--i" as string]: index }}
                    onMouseEnter={() => setActive(segment.appId)}
                    onFocus={() => setActive(segment.appId)}
                    onClick={() => setActive(segment.appId)}
                    aria-label={`${t(segment.name)} ${segment.hours} h`}
                  >
                    {share > 0.09 && <span>{t(segment.name)}</span>}
                  </button>
                );
              })}
            </div>
          </div>
          <div className={styles.barRow}>
            <div className={styles.barLabel}><strong>{t(c.paradox.memoryLabel)}</strong><span>{t(c.paradox.memoryNote)}</span></div>
            <div className={styles.bar} role="list">
              {gameCartridges.map((game, index) => (
                <button
                  key={game.id}
                  type="button"
                  role="listitem"
                  className={`${styles.segment} ${styles.segSolo} ${active === game.appId ? styles.segActive : ""}`}
                  style={{ flexGrow: 1, ["--i" as string]: index }}
                  onMouseEnter={() => setActive(game.appId)}
                  onFocus={() => setActive(game.appId)}
                  onClick={() => setActive(game.appId)}
                  aria-label={t(gameName(game.appId))}
                >
                  <span>{t(gameName(game.appId))}</span>
                </button>
              ))}
            </div>
          </div>
          <div className={styles.legend}>
            <span><i className={styles.segVersus} />{t(c.paradox.versus)}</span>
            <span><i className={styles.segSolo} />{t(c.paradox.solo)}</span>
            <output className={styles.readout} aria-live="polite">{readout}</output>
          </div>
        </div>

        <div className={styles.reading} data-reveal>
          {c.paradox.reading[language].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}

/* ---------------- finding 2: threads ---------------- */

function Threads() {
  const { t } = useLanguage();
  const [active, setActive] = useState<ThreadId>("freedom");
  const thread = threads.find((item) => item.id === active)!;

  return (
    <section id="threads" className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="threads-title">
      <div className={styles.wrap}>
        <Kicker>{t(c.threads.kicker)}</Kicker>
        <h2 id="threads-title" className={styles.h2} data-reveal>{t(c.threads.title)}</h2>
        <p className={styles.sectionBody}>{t(c.threads.body)}</p>

        <div className={styles.threadTabs} role="tablist" aria-label={t(c.threads.kicker)}>
          {threads.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === active}
              aria-controls="thread-panel"
              className={styles.threadTab}
              onClick={() => setActive(item.id)}
            >
              <span className={styles.threadIndex}>{item.index}</span>
              {t(item.name)}
            </button>
          ))}
        </div>

        <div className={styles.threadGrid}>
          <div className={styles.matrixWrap}>
            <table className={styles.matrix}>
              <thead>
                <tr>
                  <th scope="col">{t(c.threads.game)}</th>
                  {threads.map((item) => (
                    <th key={item.id} scope="col" className={item.id === active ? styles.colActive : ""}>
                      <span className={styles.threadIndex}>{item.index}</span>
                      <span className={styles.colName}>{t(item.short)}</span>
                    </th>
                  ))}
                  <th scope="col" className={styles.hoursCol}>{t(c.threads.hours)}</th>
                </tr>
              </thead>
              <tbody>
                {threadMatrix.map((row) => (
                  <tr key={row.appId} className={row.marks[active] > 0 ? styles.rowLit : styles.rowDim}>
                    <th scope="row">{t(gameName(row.appId))}</th>
                    {threads.map((item) => {
                      const mark = row.marks[item.id];
                      return (
                        <td key={item.id} className={item.id === active ? styles.colActive : ""}>
                          <span className={`${styles.dot} ${mark === 2 ? styles.dotStrong : mark === 1 ? styles.dotWeak : styles.dotNone}`} aria-label={mark === 2 ? t(c.threads.legendStrong) : mark === 1 ? t(c.threads.legendWeak) : "—"} />
                        </td>
                      );
                    })}
                    <td className={styles.hoursCol}>{row.hours.toFixed(0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.matrixLegend}>
              <span><i className={`${styles.dot} ${styles.dotStrong}`} />{t(c.threads.legendStrong)}</span>
              <span><i className={`${styles.dot} ${styles.dotWeak}`} />{t(c.threads.legendWeak)}</span>
            </p>
          </div>

          <div id="thread-panel" role="tabpanel" className={styles.threadPanel} key={active}>
            <p className={styles.panelIndex}>{thread.index}</p>
            <h3>{t(thread.name)}</h3>
            <p className={styles.panelReading}>{t(thread.reading)}</p>
            <p className={styles.miniLabel}>{t(c.threads.evidence)}</p>
            <ul className={styles.evidence}>
              {thread.evidence.map((item) => (
                <li key={item.appId}>
                  <q>{t(item.quote)}</q>
                  <span>— {t(gameName(item.appId))}{item.inferred ? ` · ${t(c.threads.inferred)}` : ""}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.synthesis} data-reveal>
          <p className={styles.miniLabel}>{t(c.threads.conclusionLabel)}</p>
          <p className={styles.synthesisLine}>{t(c.threads.conclusion)}</p>
          <p>{t(c.threads.conclusionBody)}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- finding 3: wish ---------------- */

function Wish() {
  const { t } = useLanguage();
  const eastern = [1468810, 1859910, 2277560];
  const easternHours = eastern.reduce((sum, appId) => sum + (threadMatrix.find((row) => row.appId === appId)?.hours ?? 0), 0);

  return (
    <section className={`${styles.section} ${styles.wish}`} aria-labelledby="wish-title">
      <div className={styles.wrap}>
        <Kicker>{t(c.wish.kicker)}</Kicker>
        <div className={styles.wishGrid}>
          <div data-reveal>
            <h2 id="wish-title" className={styles.wishTitle}>{t(c.wish.title)}</h2>
            <p className={styles.sectionBody}>{t(c.wish.body)}</p>
            <p className={styles.wishHours}><strong>{easternHours.toFixed(1)}</strong><span>{t(c.wish.hoursLabel)}</span></p>
          </div>
          <div className={styles.equation} data-reveal>
            {c.wish.parts.map((part, index) => {
              const cover = coverFor(part.appId);
              return (
                <div key={part.appId} className={styles.term}>
                  {index > 0 && <span className={styles.op} aria-hidden="true">+</span>}
                  <div className={styles.termCard}>
                    {cover && <Image src={`${basePath}${cover}`} alt="" width={120} height={180} className={styles.termCover} />}
                    <p><strong>{t(gameName(part.appId))}</strong><span>{t(part.trait)}</span></p>
                  </div>
                </div>
              );
            })}
            <div className={styles.term}>
              <span className={styles.op} aria-hidden="true">=</span>
              <div className={`${styles.termCard} ${styles.unknown}`}>
                <span className={styles.question} aria-hidden="true">?</span>
                <p><strong>{t(c.wish.unknown)}</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- finding 4: ethic ---------------- */

function Ethic() {
  const { t, language } = useLanguage();
  return (
    <section className={styles.section} aria-labelledby="ethic-title">
      <div className={styles.wrap}>
        <Kicker>{t(c.ethic.kicker)}</Kicker>
        <h2 id="ethic-title" className={styles.h2} data-reveal>{t(c.ethic.title)}</h2>
        <div className={`${styles.lines} ${language === "zh" ? styles.vertical : ""}`} data-reveal>
          {c.ethic.lines.map((line, index) => (
            <figure key={index} className={styles.line}>
              <blockquote>{t(line.text)}</blockquote>
              <figcaption>{t(line.source)}</figcaption>
            </figure>
          ))}
        </div>
        <p className={styles.ethicReading} data-reveal>{t(c.ethic.reading)}</p>
      </div>
    </section>
  );
}

/* ---------------- appendix: slots ---------------- */

function Slots() {
  const { t, language } = useLanguage();
  const note = articles.find((article) => article.slug === "single-player-games");

  return (
    <section id="slots" className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="slots-title">
      <div className={styles.wrap}>
        <Kicker>{t(c.slots.kicker)}</Kicker>
        <h2 id="slots-title" className={styles.h2} data-reveal>{t(c.slots.title)}</h2>
        <p className={styles.sectionBody}>{t(c.slots.body)}</p>
        <div className={styles.slots}>
          {gameCartridges.map((game, index) => (
            <details key={game.id} className={styles.slot}>
              <summary>
                <Image src={`${basePath}${game.coverImage}`} alt="" width={240} height={360} className={styles.slotCover} />
                <span className={styles.slotMeta}>
                  <span className={styles.slotNo}>SLOT {String(index + 1).padStart(2, "0")}</span>
                  <strong>{t(gameName(game.appId))}</strong>
                  <span>{t(game.genre)} · {game.playtimeHours} {t(c.slots.hours)}</span>
                  <span className={styles.slotAction}>
                    <span className={styles.whenClosed}>{t(c.slots.open)}</span>
                    <span className={styles.whenOpen}>{t(c.slots.close)}</span>
                  </span>
                </span>
              </summary>
              <p className={styles.slotMemory} lang={language === "zh" ? "zh-CN" : "en"}>{t(game.memory)}</p>
            </details>
          ))}
        </div>

        <div id="garden" className={styles.notesRow}>
          {note && (
            <Link href={`/garden/${note.slug}/`} className={styles.noteLink}>
              <span className={styles.miniLabel}>{t(c.slots.noteKicker)} · {t(note.readingTime)}</span>
              <strong>{t(note.title)}</strong>
              <span>{t(note.summary)}</span>
              <ArrowUpRight size={20} aria-hidden="true" className={styles.noteArrow} />
            </Link>
          )}
          <p className={styles.animeNote}>{t(c.slots.anime)}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- match ---------------- */

function Match() {
  const { t } = useLanguage();
  const [picked, setPicked] = useState<string[]>([]);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const result = useMemo(() => {
    const chosen = matchTags.filter((tag) => picked.includes(tag.id));
    if (chosen.length === 0) return null;
    const weightSum = chosen.reduce((sum, tag) => sum + tag.weight, 0);
    const average = weightSum / (chosen.length * 3);
    const breadth = Math.min(1, weightSum / 9);
    const score = Math.round((average * 0.65 + breadth * 0.35) * 100);
    const best = [...chosen].sort((a, b) => b.weight - a.weight)[0];
    const verdict = [...c.match.verdicts].reverse().find((item) => score >= item.min)!;
    return { score, best, verdict };
  }, [picked]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggle = (id: string) => setPicked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyState("idle"), 3000);
  }

  const mailto = result
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(t(c.match.subject) + t(result.best.label))}&body=${encodeURIComponent(t(result.best.opener))}`
    : `mailto:${siteConfig.email}`;

  return (
    <section id="contact" className={`${styles.section} ${styles.match}`} aria-labelledby="match-title">
      <div className={styles.wrap}>
        <Kicker>{t(c.match.kicker)}</Kicker>
        <h2 id="match-title" className={styles.h2} data-reveal>{t(c.match.title)}</h2>
        <p className={styles.sectionBody}>{t(c.match.body)}</p>

        <div className={styles.matchGrid}>
          <div>
            <p className={styles.miniLabel}>{t(c.match.pick)}</p>
            <div className={styles.chips}>
              {matchTags.map((tag) => (
                <button key={tag.id} type="button" aria-pressed={picked.includes(tag.id)} className={styles.chip} onClick={() => toggle(tag.id)}>
                  {picked.includes(tag.id) && <Check size={14} aria-hidden="true" />}
                  {t(tag.label)}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.resultCard} aria-live="polite">
            <div className={styles.meter}>
              <span className={styles.miniLabel}>{t(c.match.score)}</span>
              <strong>{result ? result.score : "--"}<small>%</small></strong>
              <div className={styles.meterBar} aria-hidden="true"><span style={{ width: `${result?.score ?? 0}%` }} /></div>
            </div>
            {result ? (
              <>
                <p className={styles.verdict}>{t(result.verdict.text)}</p>
                <p className={styles.miniLabel}>{t(c.match.opener)}</p>
                <p className={styles.opener}>「{t(result.best.opener)}」</p>
              </>
            ) : (
              <p className={styles.verdict}>{t(c.match.empty)}</p>
            )}
            <a href={mailto} className={styles.primary}><Mail size={18} aria-hidden="true" />{t(c.match.send)}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>

        <div className={styles.contactRow}>
          <div className={styles.email}>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <button type="button" onClick={copyEmail} aria-label={t(c.match.copy)} title={t(c.match.copy)}>
              {copyState === "copied" ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <span role="status" className={styles.copyStatus}>{copyState === "copied" ? t(c.match.copied) : copyState === "failed" ? t(c.match.copyFailed) : ""}</span>
          </div>
          <a href={steamProfileUrl} target="_blank" rel="noreferrer" className={styles.secondary}><Gamepad2 size={17} aria-hidden="true" />{t(c.match.steam)}</a>
          <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer" className={styles.secondary}><Github size={17} aria-hidden="true" />{t(c.match.github)}</a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- footer ---------------- */

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <p>{t(c.footer.line)}</p>
        <p>
          {t(c.footer.archive)}
          <Link href="/games/">Games</Link> · <Link href="/anime/">Anime</Link> · <Link href="/side-b/">Side B</Link>
        </p>
        <p>© {new Date().getFullYear()} {siteConfig.copyrightName}</p>
      </div>
    </footer>
  );
}
