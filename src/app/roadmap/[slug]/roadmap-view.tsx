"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, FileText, Hammer, Maximize2, Minimize2, Play } from "lucide-react";
import { PersonFooter } from "@/components/person-footer";
import type { Roadmap, RoadmapProject, RoadmapResource, RoadmapStage, RoadmapTopic, Translation } from "@/lib/roadmaps";

type Lang = "en" | "pt";
type Translatable = { title: string; description?: string; pt?: Translation };

const LANG_KEY = "roadmap-lang";

function tTitle(item: Translatable, lang: Lang) {
  return lang === "pt" && item.pt?.title ? item.pt.title : item.title;
}

function tDescription(item: Translatable, lang: Lang) {
  return lang === "pt" && item.pt?.description ? item.pt.description : item.description;
}

const BORDER = "hsl(var(--border))";
const MUTED = "hsl(var(--muted-foreground))";
const ACCENT = "#c8963e";

export default function RoadmapView({ roadmap, all }: { roadmap: Roadmap; all: { slug: string; shortTitle: string }[] }) {
  const [expanded, setExpanded] = useState(false);
  const [lang, setLang] = useState<Lang>("en");

  // Remember the chosen language between visits.
  useEffect(() => {
    if (localStorage.getItem(LANG_KEY) === "pt") setLang("pt");
  }, []);

  const changeLang = (next: Lang) => {
    setLang(next);
    localStorage.setItem(LANG_KEY, next);
  };

  // While expanded, lock the page scroll and close with Escape.
  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setExpanded(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  return (
    <main className="relative mx-auto w-full max-w-6xl px-4 pt-8 pb-24 md:px-8 md:py-12">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/#roadmap"
          className="inline-flex shrink-0 items-center gap-x-1.5 font-mono text-sm whitespace-nowrap hover:underline print:hidden"
          style={{ color: MUTED, textDecoration: "none" }}
        >
          <ChevronLeft size={14} />
          go back home
        </Link>
        <p className="text-right font-mono text-[11px] leading-snug md:text-xs" style={{ color: MUTED }}>
          Inspired by the roadmaps at{" "}
          <a href="https://ganeko.dev/roadmaps" target="_blank" rel="noopener noreferrer" className="underline">
            ganeko.dev
          </a>
        </p>
      </div>

      {/* On desktop the roadmap lives in a framed box that scrolls on its own and can be expanded to full screen. */}
      <div
        className={
          expanded
            ? "fixed inset-0 z-50"
            : "relative mt-4 md:h-[calc(100vh-14rem)] md:min-h-[420px] md:overflow-hidden md:rounded-2xl md:border"
        }
        style={{ borderColor: BORDER, backgroundColor: "hsl(var(--background))" }}
      >
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-label={expanded ? "Exit full screen" : "Full screen"}
          title={expanded ? "Exit full screen (Esc)" : "Full screen"}
          className="absolute top-4 right-6 z-30 hidden h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:bg-accent md:flex"
          style={{ borderColor: BORDER, backgroundColor: "hsl(var(--background))", color: MUTED, cursor: "pointer" }}
        >
          {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>

        <LanguageSwitcher lang={lang} onChange={changeLang} />

        <div className="h-full md:overflow-y-auto md:px-10 md:py-10">
          {all.length > 1 && (
            <nav className="flex justify-center">
              <div className="inline-flex gap-1 rounded-lg border p-1" style={{ borderColor: BORDER, backgroundColor: "hsl(var(--secondary))" }}>
                {all.map((r) => {
                  const active = r.slug === roadmap.slug;
                  return (
                    <Link
                      key={r.slug}
                      href={`/roadmap/${r.slug}`}
                      className="rounded-md px-4 py-1.5 text-sm font-medium"
                      style={{
                        textDecoration: "none",
                        backgroundColor: active ? "hsl(var(--background))" : "transparent",
                        color: active ? "hsl(var(--foreground))" : MUTED,
                        boxShadow: active ? "0 1px 2px rgb(0 0 0 / 0.08)" : undefined,
                      }}
                    >
                      {r.shortTitle}
                    </Link>
                  );
                })}
              </div>
            </nav>
          )}

          <header className="mt-6 flex flex-col items-center gap-3 text-center">
            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{tTitle(roadmap, lang)}</h1>
          </header>

          <div className={`relative mt-12 md:mt-16 ${expanded ? "mx-auto max-w-6xl" : ""}`}>
            {/* Spine connecting the stages */}
            <div className="absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 md:block" style={{ backgroundColor: BORDER }} />
            <div className="flex flex-col gap-16 md:gap-24">
              {roadmap.stages.map((stage, i) => (
                <div key={stage.title} className="flex flex-col gap-6 md:gap-8">
                  <StageBlock stage={stage} index={i} lang={lang} />
                  {stage.projects && stage.projects.length > 0 && <StageProjects projects={stage.projects} lang={lang} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-2xl">
        <PersonFooter />
      </div>
    </main>
  );
}

function StageProjects({ projects, lang }: { projects: RoadmapProject[]; lang: Lang }) {
  return (
    <div className={`relative z-10 mx-auto grid w-full grid-cols-1 gap-3 ${projects.length > 1 ? "max-w-3xl md:grid-cols-2" : "max-w-sm"}`}>
      {projects.map((project) => (
        <div
          key={project.title}
          className="flex flex-col gap-2 rounded-lg border border-dashed p-4"
          style={{ borderColor: "hsl(var(--foreground) / 0.25)", backgroundColor: "hsl(var(--background))" }}
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.18em] uppercase" style={{ color: "hsl(var(--foreground))" }}>
            <Hammer size={13} />
            {lang === "pt" ? "Projeto prático" : "Practical project"}
          </span>
          <h3 className="text-base font-semibold">{tTitle(project, lang)}</h3>
          <p className="text-sm leading-relaxed text-pretty" style={{ color: "hsl(var(--foreground) / 0.8)" }}>
            {tDescription(project, lang)}
          </p>
          <ul className="mt-auto flex list-none flex-wrap gap-1.5 p-0 pt-1">
            {project.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-md px-2 py-0.5 font-mono text-xs"
                style={{ backgroundColor: "hsl(var(--secondary))", color: "hsl(var(--secondary-foreground))" }}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

type Path = { d: string };

function StageBlock({ stage, index, lang }: { stage: RoadmapStage; index: number; lang: Lang }) {
  const { left, right, leftTitles } = useMemo(() => {
    const half = Math.ceil(stage.topics.length / 2);
    const left = stage.topics.slice(0, half);
    return { left, right: stage.topics.slice(half), leftTitles: new Set(left.map((t) => t.title)) };
  }, [stage]);

  const [open, setOpen] = useState<Set<string>>(new Set());
  const allOpen = open.size === stage.topics.length;

  const toggle = (title: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });

  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(stage.topics.map((t) => t.title)));

  // Measure the cards and draw curved connectors from each card to the stage node.
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLButtonElement>(null);
  const headerRefs = useRef(new Map<string, HTMLElement>());
  const [paths, setPaths] = useState<Path[]>([]);

  const measure = useCallback(() => {
    const container = containerRef.current;
    const node = nodeRef.current;
    if (!container || !node) return;
    const c = container.getBoundingClientRect();
    const n = node.getBoundingClientRect();
    const nodeY = n.top + n.height / 2 - c.top;
    const next: Path[] = [];
    for (const [title, el] of headerRefs.current) {
      const r = el.getBoundingClientRect();
      const y = r.top + r.height / 2 - c.top;
      const isLeft = leftTitles.has(title);
      const x1 = isLeft ? r.right - c.left : r.left - c.left;
      const x2 = isLeft ? n.left - c.left : n.right - c.left;
      const dx = (x2 - x1) / 2;
      next.push({ d: `M ${x1} ${y} C ${x1 + dx} ${y}, ${x2 - dx} ${nodeY}, ${x2} ${nodeY}` });
    }
    setPaths(next);
  }, [leftTitles]);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, open, lang]);

  const setHeaderRef = (title: string) => (el: HTMLElement | null) => {
    if (el) headerRefs.current.set(title, el);
    else headerRefs.current.delete(title);
  };

  const renderColumn = (topics: RoadmapTopic[], order: string) => (
    <div className={`flex flex-col gap-3 ${order}`}>
      {topics.map((topic) => (
        <TopicCard
          key={topic.title}
          topic={topic}
          open={open.has(topic.title)}
          onToggle={() => toggle(topic.title)}
          headerRef={setHeaderRef(topic.title)}
          lang={lang}
        />
      ))}
    </div>
  );

  return (
    <section
      ref={containerRef}
      className="relative flex flex-col gap-3 md:grid md:grid-cols-[minmax(0,1fr)_72px_minmax(0,260px)_72px_minmax(0,1fr)] md:items-center md:gap-0"
    >
      <svg className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible md:block" aria-hidden="true">
        {paths.map((p, i) => (
          <path key={i} d={p.d} fill="none" strokeWidth={1.25} style={{ stroke: "hsl(var(--foreground) / 0.25)" }} />
        ))}
      </svg>

      {renderColumn(left, "order-2 md:order-none md:col-start-1")}

      <button
        ref={nodeRef}
        type="button"
        onClick={toggleAll}
        aria-expanded={allOpen}
        className="relative z-10 order-1 flex items-center gap-3 rounded-lg border px-3 py-3 text-left transition-colors hover:bg-accent md:order-none md:col-start-3"
        style={{ borderColor: "hsl(var(--foreground) / 0.2)", backgroundColor: "hsl(var(--background))", cursor: "pointer" }}
      >
        <span
          className="rounded-md px-2 py-1 font-mono text-sm tabular-nums"
          style={{ backgroundColor: "hsl(var(--secondary))", color: MUTED }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex-1 font-mono text-sm font-semibold tracking-[0.18em] uppercase">{tTitle(stage, lang)}</span>
        <ChevronRight size={18} className="shrink-0 transition-transform" style={{ color: MUTED, transform: allOpen ? "rotate(90deg)" : undefined }} />
      </button>

      {renderColumn(right, "order-3 md:order-none md:col-start-5")}
    </section>
  );
}

function TopicCard({
  topic,
  open,
  onToggle,
  headerRef,
  lang,
}: {
  topic: RoadmapTopic;
  open: boolean;
  onToggle: () => void;
  headerRef: (el: HTMLElement | null) => void;
  lang: Lang;
}) {
  return (
    <div
      className="relative z-10 rounded-lg border transition-colors"
      style={{ borderColor: open ? ACCENT : BORDER, backgroundColor: "hsl(var(--background))" }}
    >
      <button
        ref={headerRef}
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 rounded-lg px-4 py-3 text-left text-base font-semibold transition-colors hover:bg-accent"
        style={{ cursor: "pointer" }}
      >
        {tTitle(topic, lang)}
        <ChevronRight size={16} className="shrink-0 transition-transform" style={{ color: MUTED, transform: open ? "rotate(90deg)" : undefined }} />
      </button>

      {open && (
        <div className="flex flex-col gap-3 px-4 pb-4">
          <p className="text-sm leading-relaxed text-pretty" style={{ color: "hsl(var(--foreground) / 0.8)" }}>
            {tDescription(topic, lang)}
          </p>
          {topic.tags && topic.tags.length > 0 && (
            <ul className="flex list-none flex-wrap gap-1.5 p-0">
              {topic.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md px-2 py-0.5 font-mono text-xs"
                  style={{ backgroundColor: "hsl(var(--secondary))", color: "hsl(var(--secondary-foreground))" }}
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
          {topic.resources && topic.resources.length > 0 && (
            <div className="flex flex-col gap-2">
              {topic.resources.map((res) => (
                <ResourceCard key={res.url} resource={res} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ResourceCard({ resource }: { resource: RoadmapResource }) {
  const isVideo = resource.type === "video";
  const host = new URL(resource.url).hostname;
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-lg border p-2 transition-opacity hover:opacity-80"
      style={{
        textDecoration: "none",
        color: "inherit",
        borderColor: isVideo ? "#fecdd3" : BORDER,
        backgroundColor: isVideo ? "#fff1f2" : "hsl(var(--background))",
      }}
    >
      <div
        className="flex h-14 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md border"
        style={{ borderColor: BORDER, backgroundColor: "hsl(var(--secondary))" }}
      >
        {isVideo && resource.youtubeId ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`https://i.ytimg.com/vi/${resource.youtubeId}/mqdefault.jpg`} alt="" className="h-full w-full object-cover" loading="lazy" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`https://www.google.com/s2/favicons?domain=${host}&sz=64`} alt="" width={28} height={28} loading="lazy" />
        )}
      </div>
      <span className="flex-1 text-sm font-medium leading-snug">{resource.title}</span>
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md"
        style={{ backgroundColor: isVideo ? "#ffe4e6" : "#eff6ff", color: isVideo ? "#e11d48" : "#3b82f6" }}
      >
        {isVideo ? <Play size={16} /> : <FileText size={16} />}
      </span>
    </a>
  );
}

function LanguageSwitcher({ lang, onChange }: { lang: Lang; onChange: (lang: Lang) => void }) {
  const options: { value: Lang; label: string; flag: React.ReactNode }[] = [
    { value: "pt", label: "Português", flag: <BrazilFlag /> },
    { value: "en", label: "English", flag: <UsaFlag /> },
  ];
  return (
    <div
      className="fixed right-4 bottom-4 z-30 flex gap-1 rounded-lg border p-1 shadow-sm md:absolute md:right-6"
      style={{ borderColor: BORDER, backgroundColor: "hsl(var(--background))" }}
      role="group"
      aria-label="Language"
    >
      {options.map((o) => {
        const active = lang === o.value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            aria-pressed={active}
            aria-label={o.label}
            title={o.label}
            className="flex h-8 w-10 items-center justify-center rounded-md transition-all"
            style={{
              cursor: "pointer",
              backgroundColor: active ? "hsl(var(--secondary))" : "transparent",
              opacity: active ? 1 : 0.5,
              outline: active ? "1px solid hsl(var(--foreground) / 0.2)" : "none",
            }}
          >
            {o.flag}
          </button>
        );
      })}
    </div>
  );
}

function BrazilFlag() {
  return (
    <svg width={24} height={17} viewBox="0 0 28 20" aria-hidden="true" className="rounded-[3px]">
      <rect width="28" height="20" fill="#009C3B" />
      <path d="M14 2.5 25.5 10 14 17.5 2.5 10z" fill="#FFDF00" />
      <circle cx="14" cy="10" r="4.6" fill="#002776" />
      <path d="M9.6 9.1c2.9-.5 6.1.2 8.6 1.9" stroke="#fff" strokeWidth="0.9" fill="none" />
    </svg>
  );
}

function UsaFlag() {
  const stripes = Array.from({ length: 7 }, (_, i) => (
    <rect key={i} y={(i * 2 * 20) / 13} width="28" height={20 / 13} fill="#B22234" />
  ));
  return (
    <svg width={24} height={17} viewBox="0 0 28 20" aria-hidden="true" className="rounded-[3px]">
      <rect width="28" height="20" fill="#fff" />
      {stripes}
      <rect width="12" height={(7 * 20) / 13} fill="#3C3B6E" />
    </svg>
  );
}
