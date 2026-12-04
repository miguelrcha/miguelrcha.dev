import { Globe } from "lucide-react";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { ROADMAPS } from "@/lib/roadmaps";
import { ActivitySection, DiscordOnlineDot, OnlineDot } from "@/components/activity-section";
import { DISCORD_USER_ID } from "@/lib/discord";
import { PERSON } from "@/lib/person";
import { CommandMenu } from "@/components/command-menu";
import { CompanyHoverCard } from "@/components/company-hover-card";

// ── Data ──────────────────────────────────────────────────────────────────────

const WORK_EXPERIENCE = [
  {
    company: "ArcelorMittal Brasil",
    companyUrl: "https://brasil.arcelormittal.com/",
    role: "Software Developer Intern",
    period: "Jun 2025 - Present",
    tags: ["Remote", "Power Platform", "SAP"],
    bullets: [
      "Development of enterprise software solutions using Microsoft Power Platform.",
      "Workflow automation and process digitalization.",
      "Collaboration with business stakeholders to translate requirements into software solutions.",
      "End-to-end implementation and continuous improvement of solutions in a real-world enterprise environment.",
      "Azure DevOps.",
      "Agile methodologies Scrum and Kanban.",
    ],
  }

];

const FORMATION = [
  {
    company: "Centro Universitário Católica de Santa Catarina - Joinville",
    companyUrl: "https://www.catolicasc.org.br/",
    role: "Bachelor Software Engineering",
    period: "Fev 2026 - Fev 2029",
    tags: [""],
    bullets: [
      "",
    ],
  },
  {
    company: "SENAI - Escola SESI de Referência - Joinville",
    companyUrl: "https://www.sc.senai.br/",
    role: "Technical Degree System Development",
    period: "Fev 2023 - Dez 2025",
    tags: [""],
    bullets: [
      "Developed a SmartTrain, mobile-first and web platform for smart railway management with real-time Arduino, ESP32 integration.",
      "Built features for train monitoring, schedules, alerts, routes, preventive maintenance, and energy analysis.",
      "Presented the project at SENAI Family Day events, showcasing innovation in transportation digitalization.",
    ],
  }
]

const PROJECTS = [
  {
    title: "Proud",
    description: "The Dynamic Island for your Mac, with built-in AI agents, focus sessions and smart notifications.",
    tags: ["Swift", "SwiftUI", "PostgreSQL"],
    href: "https://proud-app.vercel.app",
  },
  {
    title: "Folio",
    description: "Generate a professional portfolio and ATS-friendly resume from your GitHub in under a minute. Always up to date and ready to share.",
    tags: ["TypeScript", "Next.js", "Supabase", "GitHub API"],
    href: "https://meufolio.dev/",
  },
  {
    title: "Discord Widget",
    description: "A customizable Discord status widget for your portfolio, powered by Lanyard.",
    tags: ["TypeScript", "Next.js", "Discord API", "Lanyard"],
    href: "https://discord-widget-app.vercel.app/",
  },
  {
    title: "Pawoutlove",
    description: "E-commerce platform for a jewelry store based in Orlando, Florida, featuring product catalog, online shopping, secure checkout, customer accounts, and order management.",
    tags: ["TypeScript", "Next.js", "Shopify"],
    href: "https://pawoutlove.com/",
  }
];

const SKILLS = [
  "Java", "Spring Boot", "React/Next.js", "Typescript", "Node.js", "C++", "Swift", "SwiftUI",
  "MySQL", "PostgreSQL", "Supabase", "Docker", "REST API", "Claude Code", "Software Architecture", "Git", "Cloudflare", "Arduino", "ESP32",
];

const CERTIFICATIONS = [
  {
    title: "Certificação Fábrica de Software",
    issuer: "SENAI/SC - Serviço Nacional de Aprendizagem Industrial",
    certificationImage: "/senai-sc-logo.jpg",
    date: "Dez 2025",
    href: "",
  },
  {
    title: "Certificação Lógica de Desenvolvimento de Sistemas",
    issuer: "SENAI/SC - Serviço Nacional de Aprendizagem Industrial",
    certificationImage: "/senai-sc-logo.jpg",
    date: "Set 2023",
    href: "",
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function SocialButton({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center justify-center rounded-md transition-colors hover:bg-accent"
      style={{
        width: 32, height: 32, flexShrink: 0,
        border: "1px solid hsl(var(--input))",
        backgroundColor: "hsl(var(--background))",
        color: "hsl(var(--foreground))",
        textDecoration: "none",
      }}
    >
      {children}
    </a>
  );
}

function SecondaryBadge({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", borderRadius: 6,
      border: "1px solid transparent", padding: "2px 8px",
      fontWeight: 600, fontFamily: "ui-monospace, monospace", fontSize: 12,
      backgroundColor: "hsl(var(--secondary))", color: "hsl(var(--secondary-foreground))",
      whiteSpace: "nowrap", verticalAlign: "middle",
    }}>
      {children}
    </span>
  );
}

function DarkBadge({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", borderRadius: 6,
      border: "1px solid transparent", padding: "2px 8px",
      fontWeight: 600, fontFamily: "ui-monospace, monospace", fontSize: 12,
      backgroundColor: "rgba(17, 24, 39, 0.8)", color: "hsl(var(--primary-foreground))",
    }}>
      {children}
    </span>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  const blogPosts = getAllPosts();

  return (
    <>
      <main
        style={{ maxWidth: "1400px" }}
        className="relative mx-auto scroll-my-12 overflow-auto p-4 pb-14 md:p-16 print:p-11"
      >
        <div className="mx-auto w-full max-w-2xl space-y-8 print:space-y-4" style={{ backgroundColor: "#fff" }}>

          {/* ── Header ── */}
          <header className="flex items-center justify-between">
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center gap-x-2">
                <h1 className="text-2xl font-bold">
                  {PERSON.name}{" "}
                  <DiscordOnlineDot discordUserId={DISCORD_USER_ID} />
                </h1>
              </div>
              <p className="max-w-md text-pretty font-mono text-sm" style={{ color: "hsl(var(--foreground) / 0.8)" }}>
                {PERSON.title}
              </p>
              <p className="max-w-md items-center text-pretty font-mono text-xs" style={{ color: "hsl(var(--foreground))" }}>
                <span className="inline-flex gap-x-1.5 align-baseline leading-none">
                  <Globe size={12} />
                  {PERSON.location}
                </span>
              </p>
              <div className="flex gap-x-1 pt-1 font-mono text-sm print:hidden">
                {PERSON.social.map((s) => (
                  <SocialButton key={s.label} href={s.href} label={s.label}>
                    {s.icon}
                  </SocialButton>
                ))}
              </div>
            </div>
            <a href="/" style={{ position: "relative", display: "flex", flexShrink: 0, overflow: "hidden", borderRadius: 12, width: 112, height: 112 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img style={{ aspectRatio: "1/1", height: "100%", width: "100%", objectFit: "cover" }} src={PERSON.avatar} alt={PERSON.name} />
            </a>
          </header>

          {/* ── About ── */}
          <section className="flex min-h-0 flex-col gap-y-3 print:gap-y-1">
            <h2 className="text-xl font-bold">About</h2>
            <p className="font-mono text-sm text-pretty" style={{ color: "hsl(var(--foreground) / 0.8)" }}>
              Graduated as a Systems Development Technician and currently pursuing a degree in Software Engineering, focused on Java, Spring Boot, Swift and Applied AI Engineer. Interested in building scalable software solutions and intelligent applications. Experienced in software development, process automation and solving real-world business challenges.
            </p>
            <ul className="list-inside list-disc space-y-1 font-mono text-sm text-pretty" style={{ color: "hsl(var(--foreground) / 0.8)" }}>
              <li>Building the backend, frontend, and infrastructure with a focus on scalability, reliability, and performance.</li>
              <li>Implementing CI/CD pipelines to automate application deployment and streamline development workflows.</li>
              <li>Growing as an AI Engineer and Forward Deployed Engineer, building LLM-powered applications and AI agents, and working closely with stakeholders to deploy them into real business workflows.</li>
            </ul>
          </section>

          {/* ── Work Experience ── */}
          <section className="flex min-h-0 flex-col gap-y-3 print:gap-y-1">
            <h2 className="text-xl font-bold">Work Experience</h2>
            <div className="flex flex-col gap-y-4">
              {WORK_EXPERIENCE.map((job) => (
                <div key={job.company} className="rounded-lg py-1 print:py-0" style={{ backgroundColor: "hsl(var(--card))", color: "hsl(var(--card-foreground))" }}>
                  <div className="flex flex-col space-y-1.5 print:space-y-1">
                    <div className="flex items-center justify-between gap-x-2 text-base">
                      <h3 className="inline-flex items-center justify-center gap-x-1 font-semibold leading-none flex-wrap gap-y-1">
                        <CompanyHoverCard name={job.company} url={job.companyUrl} className="hover:underline" />
                        <ul className="list-none p-0 hidden gap-x-1 sm:inline-flex">
                          {job.tags.map((tag) => <li key={tag}><SecondaryBadge>{tag}</SecondaryBadge></li>)}
                        </ul>
                      </h3>
                      <div className="text-sm tabular-nums shrink-0" style={{ color: "#6b7280" }}>{job.period}</div>
                    </div>
                    <h4 className="font-mono text-sm font-semibold leading-none print:text-[12px]">{job.role}</h4>
                  </div>
                  <div className="mt-2 text-xs font-[450] print:mt-1 print:text-[10px] text-pretty" style={{ color: "hsl(var(--foreground) / 0.8)" }}>
                    <ul className="list-inside list-disc space-y-1">
                      {job.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
                    </ul>
                  </div>
                  <div className="mt-2 sm:hidden">
                    <ul className="inline-flex list-none p-0 -mx-2 flex-wrap gap-1">
                      {job.tags.map((tag) => <li key={tag}><SecondaryBadge>{tag}</SecondaryBadge></li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Formation ── */}
          <section className="flex min-h-0 flex-col gap-y-3 print:gap-y-1">
            <h2 className="text-xl font-bold">Formation</h2>
            <div className="flex flex-col gap-y-4">
              {FORMATION.map((education) => (
                <div key={education.company} className="rounded-lg py-1 print:py-0" style={{ backgroundColor: "hsl(var(--card))", color: "hsl(var(--card-foreground))" }}>
                  <div className="flex flex-col space-y-1.5 print:space-y-1">
                    <div className="flex items-center justify-between gap-x-2 text-base">
                      <h3 className="inline-flex items-center justify-center gap-x-1 font-semibold leading-none flex-wrap gap-y-1">
                        <CompanyHoverCard name={education.company} url={education.companyUrl} className="hover:underline" />
                        <ul className="list-none p-0 hidden gap-x-1 sm:inline-flex">
                          {education.tags.map((tag) => <li key={tag}><SecondaryBadge>{tag}</SecondaryBadge></li>)}
                        </ul>
                      </h3>
                      <div className="text-sm tabular-nums shrink-0" style={{ color: "#6b7280" }}>{education.period}</div>
                    </div>
                    <h4 className="font-mono text-sm font-semibold leading-none print:text-[12px]">{education.role}</h4>
                  </div>
                  {education.bullets.filter((bullet) => bullet.trim().length > 0).length > 0 && (
                    <div className="mt-2 text-xs font-[450] print:mt-1 print:text-[10px] text-pretty" style={{ color: "hsl(var(--foreground) / 0.8)" }}>
                      <ul className="list-inside list-disc space-y-1">
                        {education.bullets
                          .filter((bullet) => bullet.trim().length > 0)
                          .map((bullet, i) => <li key={i}>{bullet}</li>)}
                      </ul>
                    </div>
                  )}
                  <div className="mt-2 sm:hidden">
                    <ul className="inline-flex list-none p-0 -mx-2 flex-wrap gap-1">
                      {education.tags.map((tag) => <li key={tag}><SecondaryBadge>{tag}</SecondaryBadge></li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Projects ── */}
          <section className="flex min-h-0 flex-col gap-y-3 print:gap-y-1">
            <h2 className="text-xl font-bold">Projects</h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {PROJECTS.map((project) => (
                <div key={project.title} className="rounded-lg border flex h-full flex-col overflow-hidden p-3" style={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }} role="article">
                  <div className="flex flex-col space-y-1">
                    <h3 className="font-semibold tracking-tight text-base">
                      {project.href ? (
                        <a href={project.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{project.title}</a>
                      ) : project.title}
                    </h3>
                    <p className="font-mono text-xs text-pretty" style={{ color: "hsl(var(--foreground) / 0.8)" }}>{project.description}</p>
                  </div>
                  <div className="mt-auto pt-3">
                    <ul className="flex list-none flex-wrap gap-1 p-0">
                      {project.tags.map((tag) => <li key={tag}><SecondaryBadge>{tag}</SecondaryBadge></li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Skills ── */}
          <section className="flex min-h-0 flex-col gap-y-3 print:gap-y-1">
            <h2 className="text-xl font-bold">Skills</h2>
            <ul className="flex list-none flex-wrap gap-1 p-0">
              {SKILLS.map((skill) => <li key={skill}><DarkBadge>{skill}</DarkBadge></li>)}
            </ul>
          </section>

          {/* ── Certifications ── */}
          <section id="certifications" className="flex min-h-0 flex-col gap-y-3 print:gap-y-1">
            <h2 className="text-xl font-bold">Certifications</h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {CERTIFICATIONS.map((cert) => {
                const card = (
                  <div
                    className="rounded-lg border flex h-full items-center gap-x-3 overflow-hidden p-3 transition-colors hover:bg-accent"
                    style={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}
                    role="article"
                  >
                    {cert.certificationImage && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cert.certificationImage}
                        alt={cert.title}
                        className="shrink-0 rounded-md"
                        style={{ width: 48, height: 48, objectFit: "contain" }}
                      />
                    )}
                    <div className="flex min-w-0 flex-col space-y-1">
                      <h3 className="truncate text-sm font-semibold leading-tight tracking-tight">{cert.title}</h3>
                      <p className="truncate font-mono text-xs" style={{ color: "hsl(var(--foreground) / 0.8)" }}>{cert.issuer}</p>
                      <p className="font-mono text-xs tabular-nums" style={{ color: "hsl(var(--muted-foreground))" }}>{cert.date}</p>
                    </div>
                  </div>
                );
                return cert.href ? (
                  <a key={cert.title} href={cert.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
                    {card}
                  </a>
                ) : (
                  <div key={cert.title}>{card}</div>
                );
              })}
            </div>
          </section>

          {/* ── Blog ── */}
          <section className="flex min-h-0 flex-col gap-y-3 print:gap-y-1">
            <h2 className="text-xl font-bold">Blog</h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {blogPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="hover:no-underline" style={{ textDecoration: "none", color: "inherit" }}>
                  <div
                    className="rounded-lg border flex h-full flex-col overflow-hidden p-3 transition-colors hover:bg-accent"
                    style={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}
                    role="article"
                  >
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-center gap-x-2">
                        <h3 className="font-semibold tracking-tight text-base">{post.title}</h3>
                        <OnlineDot className="h-1.5 w-1.5" />
                      </div>
                      <p className="font-mono text-xs text-pretty" style={{ color: "hsl(var(--foreground) / 0.8)" }}>{post.description}</p>
                    </div>
                    <div className="mt-auto pt-3 flex items-end justify-between gap-2">
                      <ul className="flex list-none flex-wrap gap-1 p-0">
                        {post.tags.map((tag) => <li key={tag}><SecondaryBadge>{tag}</SecondaryBadge></li>)}
                      </ul>
                      <span className="font-mono text-xs tabular-nums shrink-0" style={{ color: "hsl(var(--muted-foreground))" }}>{post.date}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Roadmap ── */}
          <section id="roadmap" className="flex min-h-0 flex-col gap-y-3 print:gap-y-1">
            <h2 className="text-xl font-bold">Roadmap</h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {ROADMAPS.map((item) => (
                <Link key={item.slug} href={`/roadmap/${item.slug}`} className="hover:no-underline" style={{ textDecoration: "none", color: "inherit" }}>
                <div
                  className="rounded-lg border flex h-full flex-col overflow-hidden p-3 transition-colors hover:bg-accent"
                  style={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}
                  role="article"
                >
                  <div className="flex flex-col space-y-1">
                    <h3 className="font-semibold tracking-tight text-base">{item.title}</h3>
                    <p className="font-mono text-xs text-pretty" style={{ color: "hsl(var(--foreground) / 0.8)" }}>{item.description}</p>
                  </div>
                  <div className="mt-auto pt-3 flex items-end justify-between gap-2">
                    <ul className="flex list-none flex-wrap gap-1 p-0">
                      {item.tags.map((tag) => <li key={tag}><SecondaryBadge>{tag}</SecondaryBadge></li>)}
                    </ul>
                    <span className="font-mono text-xs shrink-0" style={{ color: "hsl(var(--muted-foreground))" }}>{item.status}</span>
                  </div>
                </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Activity ── */}
          <ActivitySection discordUserId={DISCORD_USER_ID} title="Activity" />
        </div>
      </main>

      <CommandMenu socialLinks={PERSON.social.filter((s) => s.label !== "Folio")} />
    </>
  );
}
