// Shared bits for the admin page's managers.

export type Msg = { text: string; bad?: boolean } | null;

export const input =
  "w-full rounded-md border border-border bg-surface-2 px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-accent focus:outline-none";
export const label = "mb-1.5 mt-4 block font-mono text-[11px] uppercase tracking-wider text-subtle";
export const btn =
  "inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium transition-opacity disabled:opacity-50";
export const ghostBtn = `${btn} border border-border text-fg hover:bg-surface-2`;
const iconBase = "inline-flex size-8 items-center justify-center rounded-md text-muted hover:bg-surface-2";
export const iconBtn = `${iconBase} hover:text-fg`;
export const dangerIconBtn = `${iconBase} hover:text-danger`;

export function StatusLine({ msg }: { msg: Msg }) {
  return (
    <p role="status" className={`mt-3 min-h-5 text-sm ${msg?.bad ? "text-danger" : "text-success"}`}>
      {msg?.text}
    </p>
  );
}
