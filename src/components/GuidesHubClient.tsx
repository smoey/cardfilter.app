"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  Clock3,
  Search,
  X,
  BookOpen,
  WalletCards,
  Radio,
  ReceiptText,
  Sparkles,
} from "lucide-react";
import type { GuideCategory } from "@/data/guides";
import type { Locale } from "@/types/card";
import { localePath } from "@/lib/i18n";
import { GuideCover } from "./GuideCover";
import styles from "./GuidesHub.module.css";

interface Story {
  slug: string;
  category: GuideCategory;
  title: string;
  headline: string;
  description: string;
  summary: string;
  minutes: number;
  updated: string;
  related: string;
}

type Topic = { id: GuideCategory | "all"; name: string };
const storageKey = "cardfilter-saved-guides";
const icons = {
  "opening-guide": WalletCards,
  "market-news": Radio,
  "fee-audit": ReceiptText,
  "ai-billing": Sparkles,
};
const labels = {
  en: {
    all: "All",
    "opening-guide": "Opening",
    "ai-billing": "AI billing",
    "fee-audit": "Fees",
    "market-news": "News",
  },
  zh: {
    all: "全部",
    "opening-guide": "开卡",
    "ai-billing": "AI 订阅",
    "fee-audit": "费率",
    "market-news": "资讯",
  },
};

export function GuidesHubClient({
  articles,
  topics,
  locale,
}: {
  articles: Story[];
  topics: Topic[];
  locale: Locale;
}) {
  const zh = locale === "zh";
  const [category, setCategory] = useState<Topic["id"]>("all");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [shortest, setShortest] = useState(false);
  const [temporary, setTemporary] = useState(false);

  useEffect(() => {
    try {
      const slugs = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(slugs))
        setSaved(
          articles.filter((a) => slugs.includes(a.slug)).map((a) => a.slug),
        );
    } catch {
      setTemporary(true);
    }
  }, [articles]);

  function bookmark(article: Story) {
    const active = saved.includes(article.slug);
    const label = active
      ? zh
        ? "取消收藏"
        : "Unsave"
      : zh
        ? "收藏文章"
        : "Save";
    return (
      <button
        type="button"
        className={styles.bookmark}
        aria-label={label + " · " + article.headline}
        title={label}
        aria-pressed={active}
        onClick={() => {
          const next = active
            ? saved.filter((s) => s !== article.slug)
            : [...saved, article.slug];
          setSaved(next);
          try {
            localStorage.setItem(storageKey, JSON.stringify(next));
          } catch {
            setTemporary(true);
          }
        }}
      >
        <Bookmark size={18} fill={active ? "currentColor" : "none"} />
      </button>
    );
  }

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = articles
    .filter((article) => {
      if (savedOnly && !saved.includes(article.slug)) return false;
      if (category !== "all" && article.category !== category) return false;
      const text = [
        article.title,
        article.headline,
        article.description,
        article.summary,
        article.related,
        article.related.replaceAll("-", " "),
        topics.find((t) => t.id === article.category)?.name,
      ]
        .join(" ")
        .toLowerCase();
      return terms.every(
        (term) =>
          text.includes(term) ||
          (term.length > 1 &&
            term.includes(".") &&
            article.related.includes(term.replaceAll(".", ""))),
      );
    })
    .sort(
      (a, b) =>
        (shortest ? a.minutes - b.minutes : 0) ||
        b.updated.localeCompare(a.updated),
    );
  const feature =
    !terms.length && !savedOnly && category === "all" && !shortest
      ? matches.find((a) => a.slug === "crypto-card-opening-guide-2026")
      : undefined;
  const readTime = (article: Story) =>
    `${article.minutes} ${zh ? "分钟" : "min read"}`;
  const href = (article: Story) =>
    localePath(locale, "/guides/" + article.slug);

  return (
    <div className={styles.hub}>
      <div className={styles.mast}>
        <h1>{zh ? "卡片攻略与资讯" : "Guides & news"}</h1>
        <div className={styles.controls}>
          <label className={styles.search}>
            <Search size={17} />
            <input
              type="text"
              inputMode="search"
              aria-label={zh ? "搜索攻略" : "Search guides"}
              placeholder={zh ? "搜索攻略或卡名" : "Search guides"}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {query && (
            <button
              aria-label={zh ? "清空搜索" : "Clear search"}
              className={styles.clear}
              onClick={() => setQuery("")}
            >
              <X size={16} />
            </button>
          )}
          <button
            className={styles.saved}
            aria-pressed={savedOnly}
            onClick={() => {
              setSavedOnly(!savedOnly);
              setQuery("");
              setCategory("all");
            }}
          >
            <Bookmark size={15} fill={savedOnly ? "currentColor" : "none"} />
            {zh ? "收藏" : "Saved"} {saved.length}
          </button>
        </div>
      </div>
      {temporary && (
        <p role="status">
          {zh
            ? "浏览器存储不可用，收藏仅在当前页面有效。"
            : "Storage unavailable. Saved guides will only last on this page."}
        </p>
      )}
      <div className={styles.filters}>
        <div
          className={styles.topics}
          role="group"
          aria-label={zh ? "文章分类" : "Topics"}
        >
          {topics.map(({ id }) => (
            <button
              key={id}
              aria-pressed={id === category}
              onClick={() => setCategory(id)}
            >
              {labels[locale][id]}
            </button>
          ))}
        </div>
        <label className={styles.sort}>
          <select
            aria-label={zh ? "排序方式" : "Sort by"}
            value={shortest ? "short" : "latest"}
            onChange={(e) => setShortest(e.target.value === "short")}
          >
            <option value="latest">{zh ? "最近更新" : "Latest first"}</option>
            <option value="short">{zh ? "短文优先" : "Shortest first"}</option>
          </select>
          <ChevronDown size={14} />
        </label>
      </div>
      {feature && (
        <article className={styles.feature}>
          <div className={styles.cover}>
            <GuideCover />
          </div>
          <div className={styles.lead}>
            <div className={styles.byline}>
              <span>{zh ? "新手入门" : "Start here"}</span> <Clock3 size={14} />
              {readTime(feature)}
            </div>
            <h2>
              <Link href={href(feature)}>
                {zh
                  ? feature.headline.split(/(?<=，)/).map((part) => (
                      <span className="inline-block" key={part}>
                        {part}
                      </span>
                    ))
                  : feature.headline}
              </Link>
            </h2>
            <p>
              {zh
                ? "从选择托管方式、准备身份和地址证明，到完成第一笔入金，逐步核对开卡流程。"
                : "Compare custody options, prepare your identity and address documents, and plan your first top-up."}
            </p>
            <div className="flex items-center gap-2">
              <span className={styles.read}>
                {zh ? "阅读开卡指南" : "Read the guide"}
                <ArrowRight size={16} />
              </span>
              {bookmark(feature)}
            </div>
          </div>
        </article>
      )}
      <div className={styles.listTitle}>
        <h2>
          {savedOnly
            ? zh
              ? "我的收藏"
              : "Saved guides"
            : terms.length
              ? zh
                ? "搜索结果"
                : "Search results"
              : feature
                ? zh
                  ? "最近更新"
                  : "Latest updates"
                : zh
                  ? "文章列表"
                  : "Articles"}
        </h2>
        <span role="status">
          {matches.length - Number(Boolean(feature))}{" "}
          {zh ? "篇" : matches.length === 1 ? "article" : "articles"}
        </span>
      </div>
      <div className={styles.grid}>
        {matches
          .filter((a) => a !== feature)
          .map((article) => {
            const Icon = icons[article.category];
            return (
              <article className={styles.story} key={article.slug}>
                <div className="flex items-center justify-between gap-2">
                  <span className={styles.tag} data-topic={article.category}>
                    <Icon size={16} />
                    {topics.find((t) => t.id === article.category)?.name}
                  </span>
                  {bookmark(article)}
                </div>
                <h3>
                  <Link href={href(article)}>{article.headline}</Link>
                </h3>
                <div className={styles.meta}>
                  <time dateTime={article.updated}>{article.updated}</time>
                  <Clock3 size={13} />
                  {readTime(article)}
                </div>
                <details>
                  <summary>
                    {zh ? "速览要点" : "Quick summary"}
                    <ChevronDown size={15} />
                  </summary>
                  <p>{article.summary}</p>
                </details>
              </article>
            );
          })}
      </div>
      {!matches.length && (
        <div className={styles.empty}>
          <BookOpen size={28} />
          <p>
            {savedOnly && !saved.length
              ? zh
                ? "点击文章上的书签，即可在本机收藏。"
                : "Tap a bookmark to save a guide on this device."
              : zh
                ? "没有符合条件的攻略"
                : "No guides match your filters."}
          </p>
          <button
            onClick={() => {
              setSavedOnly(false);
              setQuery("");
              setCategory("all");
              setShortest(false);
            }}
          >
            {zh ? "查看全部攻略" : "Show all guides"}
          </button>
        </div>
      )}
    </div>
  );
}
