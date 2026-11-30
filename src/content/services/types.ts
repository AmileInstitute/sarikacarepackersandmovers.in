/**
 * Content model for the service pages (/services hub + one page per service).
 *
 * Inline markup allowed in any `Rich` string:
 *   [anchor text](/path)   internal link (rendered with next/link; if the target
 *                          page is not live yet it renders as plain text, so we
 *                          never ship a broken link, and it becomes a link the
 *                          day that page is added to `pages.ts`)
 *   **bold**               emphasis for key facts
 * FAQ answers may use links too; they are stripped to plain text for JSON-LD.
 */

export type Rich = string;

export type Table = {
  caption: string;
  columns: string[];
  rows: string[][];
  note?: string;
};

export type Chart =
  | {
      kind: "bars";
      title: string;
      /** Shown under the chart; say what the numbers are based on. */
      note?: string;
      unit?: string;
      bars: { label: string; value: number; display?: string; highlight?: boolean }[];
    }
  | {
      kind: "split";
      title: string;
      note?: string;
      /** Percentages; should add up to 100. */
      parts: { label: string; value: number }[];
    };

export type Card = { title: string; text: Rich; icon?: string; meta?: string };

export type Step = { title: string; text: Rich; time?: string };

export type ServiceSection = {
  /** Anchor id for the table of contents. */
  id: string;
  /** H2 (work a primary/secondary keyword in naturally). */
  title: string;
  /** Short label for the "On this page" list. */
  toc?: string;
  body?: Rich[];
  /** H3 blocks under the H2. */
  subsections?: { title: string; body: Rich[] }[];
  list?: { style?: "check" | "cross" | "dot"; items: Rich[] };
  cards?: Card[];
  table?: Table;
  chart?: Chart;
  steps?: Step[];
  callout?: { title: string; text: Rich };
  /** Paragraphs after the visual block. */
  after?: Rich[];
  /** Visual treatment: "panel" = grey inset panel, "ink" = dark panel. */
  tone?: "plain" | "panel" | "ink";
};

export type ServicePageContent = {
  slug: string;
  /** Breadcrumb + related-card label. */
  name: string;
  metaTitle: string;
  /** 140–160 chars, primary keyword early, phone number at the end. */
  description: string;
  eyebrow: string;
  h1: string;
  intro: Rich;
  primaryKeyword: string;
  secondaryKeywords: string[];
  /** schema.org Service.serviceType */
  serviceType: string;
  image: { src: string; alt: string };
  /** "At a glance" facts in the hero. */
  glance: { label: string; value: string }[];
  /** Direct 2–3 sentence answer box under the hero (featured snippet / AI answer). */
  summary: Rich;
  sections: ServiceSection[];
  faqs: { q: string; a: Rich }[];
  /** FAQ H2 (defaults to "{name} Questions, Answered"). */
  faqTitle?: string;
  /** Other service slugs to cross-link at the bottom. */
  related: string[];
  /** Last real content change, YYYY-MM-DD (mirrors pages.ts). */
  updated: string;
};
