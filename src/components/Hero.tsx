import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { hero, person } from "@/content/site";
import profile from "../../public/profile.jpg";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

// Decorative sparkline shapes (not data) for the KPI tiles.
const SPARKS = [
  "0,22 10,18 20,20 30,12 40,14 50,8 60,10 70,4",
  "0,20 10,20 20,14 30,16 40,10 50,12 60,6 70,6",
  "0,24 10,16 20,18 30,14 40,8 50,10 60,4 70,2",
  "0,18 10,22 20,14 30,12 40,16 50,8 60,8 70,3",
];

function KpiTile({ value, label, sub, spark }: { value: string; label: string; sub: string; spark: string }) {
  return (
    <div className="panel flex flex-col justify-between gap-4 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">{label}</p>
        <svg viewBox="0 0 70 26" className="h-6 w-16 shrink-0 text-accent" aria-hidden>
          <polyline points={spark} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <p className="font-mono text-3xl font-semibold tracking-tight text-fg">{value}</p>
        <p className="mt-1 text-sm text-muted">{sub}</p>
      </div>
    </div>
  );
}

export function Hero({ projectCount }: { projectCount: number }) {
  const kpis = [
    { value: `${projectCount}`, label: "Projects", sub: "Excel, SQL, Power BI, Python, Tableau" },
    { value: "~1 yr", label: "Experience", sub: "Data Analyst, Othello Institute" },
    { value: "1", label: "Certification", sub: "Data Analytics, Othello Institute" },
    { value: "2025", label: "Award", sub: "Best Graduating Student" },
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
              <span className="status-dot size-1.5 rounded-full" />
              {person.availability}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-6xl">
              {person.firstName}{" "}
              <span className="text-muted">{person.lastName}</span>
            </h1>
            <p className="mt-4 font-mono text-sm text-accent">
              {person.role} <span className="text-subtle">·</span>{" "}
              <span className="inline-flex items-center gap-1 text-muted">
                <MapPin className="size-3.5" aria-hidden />
                {person.location}
              </span>
            </p>
            <p className="mt-8 max-w-xl text-2xl font-medium leading-snug tracking-tight text-fg sm:text-3xl">
              {hero.headline}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{hero.intro}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 font-medium text-accent-fg transition-opacity hover:opacity-90"
              >
                View my work
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 items-center rounded-md border border-border-strong px-5 font-medium text-fg transition-colors hover:bg-surface-2"
              >
                Hire me
              </a>
              <a
                href={person.cv}
                download
                className="inline-flex h-11 items-center gap-2 rounded-md px-3 font-medium text-muted transition-colors hover:text-fg"
              >
                <Download className="size-4" aria-hidden />
                Download CV
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2">
              {[
                { href: person.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="size-4" /> },
                { href: person.github, label: "GitHub", icon: <GithubIcon className="size-4" /> },
                { href: `mailto:${person.email}`, label: "Email", icon: <Mail className="size-4" aria-hidden /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex size-10 items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <figure className="panel mx-auto w-full max-w-sm overflow-hidden shadow-2xl shadow-black/10 lg:max-w-none">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-border-strong" />
                <span className="size-2.5 rounded-full bg-border-strong" />
                <span className="size-2.5 rounded-full bg-border-strong" />
              </div>
              <span className="font-mono text-[11px] text-subtle">analyst.profile</span>
            </div>
            <div className="relative aspect-[4/5] bg-surface-2">
              <Image
                src={profile}
                alt={`Portrait of ${person.name}`}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 90vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-xs">
              <span className="text-fg">{person.shortName}</span>
              <span className="text-accent">{person.role.toLowerCase()}</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {kpis.map((k, i) => (
            <KpiTile key={k.label} {...k} spark={SPARKS[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}
