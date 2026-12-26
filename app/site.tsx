"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const GITHUB_URL = "https://github.com/Limerence0527";
const INSTAGRAM_URL = "https://www.instagram.com/linwc31415926/";

const profile = {
  name: "林威辰",
  englishName: "Limerence LIN",
  title: "在讀資訊與通訊學系",
  bio: "希望將創意轉化為程式碼，將想法具象化呈現。",
};

const projects = [
  {
    name: "IoT 光敏監測系統",
    description:
      "整合 Arduino 與 C#，實作即時光強數據採樣與等級分類算法（Level 1-4）。",
    tags: ["C#", "Arduino"],
    href: null,
  },
  {
    name: "gomoku",
    description:
      "五子棋專案。GitHub 標示主要語言為 C++；預設分支包含可對弈的棋盤實作。",
    tags: ["C++"],
    href: "https://github.com/Limerence0527/gomoku",
  },
  {
    name: "search",
    description:
      "比價小幫手：日系清新風格的台灣購物搜尋入口。GitHub 標示主要語言為 HTML。",
    tags: ["HTML"],
    href: "https://github.com/Limerence0527/search",
  },
  {
    name: "learning",
    description:
      "學會學｜我的學習實驗室：把學習科學轉成可操作工具的互動式網站。",
    tags: ["HTML"],
    href: "https://github.com/Limerence0527/learning",
  },
  {
    name: "orangepeelsocial-site",
    description: "OrangePeelSocial 首頁與隱私權政策。",
    tags: ["HTML"],
    href: "https://github.com/Limerence0527/orangepeelsocial-site",
  },
] as const;

const milestones = [
  {
    period: "2026 Q3",
    status: "已過季度",
    detail: "強化演算法實作，參與開源專案",
  },
  {
    period: "2026 Q4",
    status: "本季",
    detail: "完成硬體監測系統與 Web 端之深度整合",
  },
  {
    period: "2027 Q1",
    status: "接下來",
    detail: "準備資工專業科目面試與作品集整理",
  },
] as const;

type Theme = "light" | "dark";

const THEME_EVENT = "themechange";

function subscribeTheme(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(THEME_EVENT, onStoreChange);
  media.addEventListener("change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(THEME_EVENT, onStoreChange);
    media.removeEventListener("change", onStoreChange);
  };
}

function getThemeSnapshot(): Theme {
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Typewriter({ text }: { text: string }) {
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setCount(index);
      if (index >= text.length) {
        window.clearInterval(timer);
      }
    }, 42);

    return () => window.clearInterval(timer);
  }, [reduceMotion, text]);

  const displayText = reduceMotion ? text : text.slice(0, count);

  return (
    <span>
      {displayText}
      {!reduceMotion && displayText.length < text.length ? (
        <span className="animate-pulse" aria-hidden="true">
          |
        </span>
      ) : null}
    </span>
  );
}

function Avatar() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto h-32 w-32">
      <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-teal-400/50 to-cyan-700/40 blur-md" />
      <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-[var(--card)] bg-stone-200 shadow-xl dark:bg-slate-800">
        {failed ? (
          <div
            className="flex h-full w-full items-center justify-center bg-teal-800 text-3xl font-black text-white"
            aria-label="林威辰"
          >
            林
          </div>
        ) : (
          <Image
            src="/me.jpg"
            alt="林威辰 (Limerence LIN)"
            width={744}
            height={744}
            priority
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}

function StatsImage({
  src,
  alt,
  isDark,
}: {
  src: string;
  alt: string;
  isDark: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  if (status === "error") {
    return (
      <div className="flex min-h-24 flex-col items-start justify-center gap-2 p-3 text-sm text-muted">
        <p>GitHub 統計圖目前無法載入。</p>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline"
        >
          前往 GitHub 查看公開活動
        </a>
      </div>
    );
  }

  return (
    <div className="relative min-h-28">
      {status === "loading" ? (
        <p className="absolute inset-0 flex items-center justify-center text-sm text-muted">
          載入 GitHub 圖表中…
        </p>
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`w-full rounded-lg transition-opacity ${status === "ready" ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setStatus("ready")}
        onError={() => setStatus("error")}
        style={{ colorScheme: isDark ? "dark" : "light" }}
      />
    </div>
  );
}

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

export function HomePage() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    () => "light" as Theme,
  );
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogTitleId = useId();
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = openButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [isModalOpen]);

  const toggleTheme = () => {
    const next: Theme = isDark ? "light" : "dark";
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const chartTheme = isDark ? "dark" : "default";
  const statsQuery = `username=Limerence0527&show_icons=true&theme=${chartTheme}&hide_border=true`;
  const langsQuery = `username=Limerence0527&layout=compact&theme=${chartTheme}&hide_border=true`;
  const statsSrc = `https://github-readme-stats-one.vercel.app/api?${statsQuery}`;
  const langsSrc = `https://github-readme-stats-one.vercel.app/api/top-langs/?${langsQuery}`;

  return (
    <div className="site-grid min-h-screen">
      <a
        href="#main"
        className="skip-link"
      >
        跳到主要內容
      </a>

      <header className="sticky top-0 z-50 border-b border-[var(--card-border)] bg-[var(--header)] backdrop-blur-md">
        <nav className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href="#main"
            className="inline-flex min-h-11 items-center text-lg font-black tracking-tight sm:text-xl"
          >
            林威辰
            <span className="ml-2 hidden text-sm font-medium text-muted sm:inline">
              Limerence LIN
            </span>
          </a>
          <div className="flex items-center gap-1 sm:gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-muted transition hover:text-foreground"
            >
              專案
            </a>
            <a
              href="#plan"
              className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-muted transition hover:text-foreground"
            >
              學業計畫
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--card-border)] bg-card px-3 py-2 text-xs font-semibold tracking-wide transition hover:border-accent"
              aria-label={
                hydrated
                  ? isDark
                    ? "切換為淺色模式"
                    : "切換為深色模式"
                  : "切換色彩模式"
              }
            >
              <span
                className={`h-2 w-2 rounded-full ${hydrated && isDark ? "bg-teal-300" : "bg-teal-700"}`}
                aria-hidden="true"
              />
              {hydrated ? (isDark ? "淺色" : "深色") : "主題"}
            </button>
          </div>
        </nav>
      </header>

      <main id="main" className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 py-12 sm:px-6 sm:py-16">
        <section className="animate-fade-up grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <p className="mb-3 text-sm font-semibold tracking-[0.22em] text-accent uppercase">
              Personal Site
            </p>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
              {profile.name}
              <span className="mt-2 block text-2xl font-semibold text-muted sm:text-3xl">
                {profile.englishName}
              </span>
            </h1>
            <p className="mt-4 text-lg font-medium text-accent">{profile.title}</p>
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted lg:mx-0">
              <Typewriter text={profile.bio} />
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <ExternalLink
                href={INSTAGRAM_URL}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-fuchsia-600 to-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110"
              >
                Instagram
              </ExternalLink>
              <ExternalLink
                href={GITHUB_URL}
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                GitHub
              </ExternalLink>
              <button
                ref={openButtonRef}
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center rounded-xl border border-[var(--card-border)] bg-card px-5 py-3 text-sm font-bold transition hover:border-accent"
              >
                學業計畫書
              </button>
            </div>
          </div>
          <div>
            <div className="rounded-[2rem] border border-[var(--card-border)] bg-card p-6 shadow-[var(--shadow)] sm:p-8">
              <Avatar />
              <p className="mt-5 text-center text-sm leading-7 text-muted">
                Instagram · GitHub
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-24">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
                Projects
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                專案
              </h2>
            </div>
            <ExternalLink
              href={GITHUB_URL}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              全部 GitHub 專案
            </ExternalLink>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project) => {
              const content = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold">{project.name}</h3>
                    {project.href ? (
                      <span className="text-xs font-semibold text-accent">
                        GitHub ↗
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[var(--accent-soft)] px-2 py-1 font-mono text-[11px] font-semibold text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </>
              );

              const className = `rounded-2xl border border-[var(--card-border)] bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[var(--shadow)] ${
                project.href ? "" : "md:col-span-2"
              }`;

              return project.href ? (
                <ExternalLink
                  key={project.name}
                  href={project.href}
                  className={className}
                >
                  {content}
                </ExternalLink>
              ) : (
                <article key={project.name} className={className}>
                  {content}
                </article>
              );
            })}
          </div>
        </section>

        <section id="plan" className="scroll-mt-24">
          <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
            Timeline
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            學業計畫
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            依時間整理的學業計畫里程碑。
          </p>
          <ol className="mt-8 space-y-4">
            {milestones.map((item) => (
              <li
                key={item.period}
                className="rounded-2xl border border-[var(--card-border)] bg-card p-5 sm:grid sm:grid-cols-[7.5rem_1fr] sm:items-center sm:gap-3"
              >
                <div className="mb-3 sm:mb-0">
                  <p className="font-mono text-sm font-bold text-accent">
                    {item.period}
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-muted">
                    {item.status}
                  </p>
                </div>
                <p className="text-sm leading-7">{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-[var(--card-border)]">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 林威辰 (Limerence LIN)</p>
          <div className="flex gap-4">
            <ExternalLink
              href={INSTAGRAM_URL}
              className="inline-flex min-h-11 items-center hover:text-foreground"
            >
              Instagram
            </ExternalLink>
            <ExternalLink
              href={GITHUB_URL}
              className="inline-flex min-h-11 items-center hover:text-foreground"
            >
              GitHub
            </ExternalLink>
          </div>
        </div>
      </footer>

      {isModalOpen ? (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6">
          <button
            type="button"
            className="animate-overlay-in absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-label="關閉學業計畫書"
            onClick={() => setIsModalOpen(false)}
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
            className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--card-border)] bg-card p-5 text-foreground shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <h3 id={dialogTitleId} className="text-2xl font-bold">
                技術數據與計畫
              </h3>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--card-border)] px-4 text-sm font-semibold hover:border-accent"
                aria-label="關閉"
              >
                關閉
              </button>
            </div>

            <div className="mb-6 grid grid-cols-1 items-start gap-3 md:grid-cols-2">
              <div className="overflow-hidden rounded-xl border border-[var(--card-border)] bg-background/60 p-2">
                <StatsImage
                  key={statsSrc}
                  src={statsSrc}
                  alt="GitHub Stats"
                  isDark={isDark}
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-[var(--card-border)] bg-background/60 p-2">
                <StatsImage
                  key={langsSrc}
                  src={langsSrc}
                  alt="Top Languages"
                  isDark={isDark}
                />
              </div>
            </div>

            <ol className="space-y-3 border-t border-[var(--card-border)] pt-6 pb-4 text-sm">
              {milestones.map((item) => (
                <li
                  key={item.period}
                  className="border-l-4 border-accent pl-3 leading-7"
                >
                  <span className="font-semibold">{item.period}</span>
                  <span className="text-muted"> · {item.status}</span>
                  <span className="mt-1 block">{item.detail}</span>
                </li>
              ))}
            </ol>

            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="mt-8 w-full rounded-xl bg-foreground py-3 font-bold text-background transition hover:opacity-90"
            >
              確認並關閉
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
