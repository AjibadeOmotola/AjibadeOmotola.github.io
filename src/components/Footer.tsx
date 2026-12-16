import { ArrowUp } from "lucide-react";
import { cacheLife } from "next/cache";
import { person } from "@/content/site";

/** Current year, cached for a day so the page can still be prerendered. */
async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p className="font-mono text-xs">
          © <Year /> {person.name} · {person.role} · {person.location}
        </p>
        <div className="flex items-center gap-5">
          <a href={person.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            GitHub
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            LinkedIn
          </a>
          <a href={`mailto:${person.email}`} className="hover:text-fg">
            Email
          </a>
          <a href="#top" className="inline-flex items-center gap-1 hover:text-fg">
            <ArrowUp className="size-3.5" aria-hidden />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
