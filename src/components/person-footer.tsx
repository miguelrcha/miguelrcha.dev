"use client";

import { Globe } from "lucide-react";
import { DiscordOnlineDot } from "@/components/activity-section";
import { DISCORD_USER_ID } from "@/lib/discord";
import { PERSON } from "@/lib/person";

// Author card shown at the end of blog posts and roadmap pages.
function SocialButton({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center justify-center rounded-md transition-colors hover:bg-accent"
      style={{
        width: 32,
        height: 32,
        flexShrink: 0,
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

export function PersonFooter() {
  return (
    <div className="flex items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid hsl(var(--border))" }}>
      <div className="flex-1 space-y-1.5">
        <div className="flex items-center gap-x-2">
          <h1 className="text-2xl font-bold">{PERSON.name}</h1>
          <DiscordOnlineDot discordUserId={DISCORD_USER_ID} />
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

      <a href="/" className="h-20 w-20 md:h-28 md:w-28" style={{ position: "relative", display: "flex", flexShrink: 0, overflow: "hidden", borderRadius: 12 }}>
        <img style={{ aspectRatio: "1/1", height: "100%", width: "100%", objectFit: "cover" }} src={PERSON.avatar} alt={PERSON.name} />
      </a>
    </div>
  );
}
