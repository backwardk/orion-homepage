"use client";

import Link from "next/link";
import { TopBar } from "@/components/home/home";
import { useLanguage } from "@/components/language-provider";
import { siteConfig } from "@/data/site-config";
import type { ArticleWithContent } from "@/lib/articles";
import { formatDate } from "@/lib/format-date";
import { renderMarkdown } from "@/lib/markdown";
import home from "@/components/home/home.module.css";
import styles from "@/components/home/article.module.css";
import { Seal } from "@/components/seal";

/** 正文开头若重复了文章标题（## 标题），去掉它，避免标题出现两次。 */
function withoutLeadingTitle(markdown: string, title: string) {
  const lines = markdown.trimStart().split("\n");
  if (lines[0]?.replace(/^##\s+/, "").trim() === title.trim()) return lines.slice(1).join("\n");
  return markdown;
}

export function ArticlePageContent({ article }: { article: ArticleWithContent }) {
  const { language, t } = useLanguage();
  return (
    <div className={`${home.page} ${styles.wrap}`}>
      <TopBar prefix="/" />
      <main className={styles.article}><article>
        <Link href="/#notes" className={styles.back}>← {language === "zh" ? "回到手记" : "Back to notes"}</Link>
        <header className={styles.head}>
          <p className={styles.meta}>
            <span className={styles.category}>{t(article.category)}</span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, language)}</time>
            <span>{t(article.readingTime)}</span>
          </p>
          <h1>{t(article.title)}</h1>
          <p className={styles.summary}>{t(article.summary)}</p>
        </header>
        <div className={styles.prose}>{renderMarkdown(withoutLeadingTitle(article.content[language], t(article.title)))}</div>
        <footer className={styles.end}>
          <Seal size={26} className={styles.seal} />
          <span>{siteConfig.name} · {formatDate(article.publishedAt, language)}</span>
        </footer>
      </article></main>
    </div>
  );
}
