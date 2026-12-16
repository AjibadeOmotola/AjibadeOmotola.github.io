"use client";

import { LoaderCircle, Pencil, Plus, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Experience } from "@/lib/experience";
import { getBrowserSupabase } from "@/lib/supabase/browser";
import { btn, dangerIconBtn, ghostBtn, iconBtn, input, label, type Msg, StatusLine } from "./ui";

type Draft = { title: string; org: string; date_label: string; description: string; sort_order: string };
const EMPTY: Draft = { title: "", org: "", date_label: "", description: "", sort_order: "0" };

const MISSING_TABLE =
  "The experiences table doesn't exist yet. Run supabase/migrations/20261216000000_experiences.sql in the Supabase SQL Editor, then reload this page.";

const fetchRows = () =>
  getBrowserSupabase()
    .from("experiences")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("id", { ascending: false });

export function ExperienceManager() {
  const [rows, setRows] = useState<Experience[]>([]);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [editId, setEditId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);

  const apply = useCallback(({ data, error }: Awaited<ReturnType<typeof fetchRows>>) => {
    if (error) {
      const missing = error.code === "PGRST205" || error.code === "42P01";
      return setMsg({ text: missing ? MISSING_TABLE : `Could not load: ${error.message}`, bad: true });
    }
    setRows((data as Experience[]) ?? []);
  }, []);
  const load = useCallback(() => fetchRows().then(apply), [apply]);

  useEffect(() => {
    fetchRows().then(apply);
  }, [apply]);

  function reset() {
    setEditId(null);
    setDraft(EMPTY);
  }

  function edit(x: Experience) {
    setEditId(x.id);
    setDraft({
      title: x.title ?? "",
      org: x.org ?? "",
      date_label: x.date_label ?? "",
      description: x.description ?? "",
      sort_order: String(x.sort_order ?? 0),
    });
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    const rec = {
      title: draft.title.trim(),
      org: draft.org.trim(),
      date_label: draft.date_label.trim(),
      description: draft.description.trim(),
      sort_order: Number.parseInt(draft.sort_order, 10) || 0,
    };
    if (!rec.title || !rec.org || !rec.date_label) {
      return setMsg({ text: "Job title, organisation and dates are required.", bad: true });
    }
    setSaving(true);
    setMsg({ text: "Saving…" });
    const sb = getBrowserSupabase();
    const { error } = editId
      ? await sb.from("experiences").update(rec).eq("id", editId)
      : await sb.from("experiences").insert(rec);
    setSaving(false);
    if (error) return setMsg({ text: error.message, bad: true });
    reset();
    await load();
    setMsg({ text: "Saved. It will be live on the site within a minute." });
  }

  async function del(x: Experience) {
    if (!confirm(`Delete "${x.title}" at ${x.org}? This cannot be undone.`)) return;
    const { error } = await getBrowserSupabase().from("experiences").delete().eq("id", x.id);
    if (error) return setMsg({ text: `Could not delete: ${error.message}`, bad: true });
    if (editId === x.id) reset();
    await load();
    setMsg({ text: "Deleted." });
  }

  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDraft({ ...draft, [k]: e.target.value });

  return (
    <>
      <section className="panel mb-6 p-6">
        <h2 className="text-lg font-semibold text-fg">{editId ? "Edit experience" : "Add work experience"}</h2>
        <label className={label} htmlFor="x-title">
          Job title *
        </label>
        <input id="x-title" className={input} placeholder="e.g. Data Analyst" value={draft.title} onChange={set("title")} />
        <label className={label} htmlFor="x-org">
          Organisation and location *
        </label>
        <input
          id="x-org"
          className={input}
          placeholder="e.g. Othello Institute of Technology · Lagos, Nigeria"
          value={draft.org}
          onChange={set("org")}
        />
        <label className={label} htmlFor="x-date">
          Dates *
        </label>
        <input
          id="x-date"
          className={input}
          placeholder="e.g. Mar 2025 – Feb 2026, or Apr 2026 – Present"
          value={draft.date_label}
          onChange={set("date_label")}
        />
        <label className={label} htmlFor="x-desc">
          What she did
        </label>
        <textarea
          id="x-desc"
          rows={5}
          className={`${input} resize-y`}
          value={draft.description}
          onChange={set("description")}
        />
        <label className={label} htmlFor="x-order">
          Order
        </label>
        <input
          id="x-order"
          type="number"
          step={1}
          className={`${input} max-w-32`}
          value={draft.sort_order}
          onChange={set("sort_order")}
        />
        <p className="mt-1.5 text-xs text-subtle">
          Lower numbers show first. Entries with the same number show newest first.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={save} disabled={saving} className={`${btn} bg-accent text-accent-fg`}>
            {saving ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Plus className="size-4" aria-hidden />}
            Save experience
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                reset();
                setMsg(null);
              }}
              className={ghostBtn}
            >
              Cancel edit
            </button>
          )}
        </div>
        <StatusLine msg={msg} />
      </section>

      <section className="panel overflow-hidden">
        <h2 className="border-b border-border px-6 py-4 text-lg font-semibold text-fg">
          Work experience <span className="font-mono text-sm text-subtle">({rows.length})</span>
        </h2>
        <p className="border-b border-border px-6 py-3 text-xs text-subtle">
          Shown on the site in this order, above NYSC, the certification and the degree (those are still edited in
          src/content/site.ts).
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="font-mono text-[11px] uppercase tracking-wider text-subtle">
              <tr className="border-b border-border">
                <th className="px-6 py-3 font-normal">Order</th>
                <th className="px-3 py-3 font-normal">Role</th>
                <th className="px-3 py-3 font-normal">Dates</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((x) => (
                <tr key={x.id} className="align-top">
                  <td className="px-6 py-3 font-mono text-subtle">{x.sort_order}</td>
                  <td className="px-3 py-3">
                    <span className="text-fg">{x.title}</span>
                    <span className="block text-muted">{x.org}</span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-muted">{x.date_label}</td>
                  <td className="whitespace-nowrap px-6 py-3 text-right">
                    <button type="button" onClick={() => edit(x)} aria-label={`Edit ${x.title}`} className={`${iconBtn} mr-1`}>
                      <Pencil className="size-4" aria-hidden />
                    </button>
                    <button type="button" onClick={() => del(x)} aria-label={`Delete ${x.title}`} className={dangerIconBtn}>
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
