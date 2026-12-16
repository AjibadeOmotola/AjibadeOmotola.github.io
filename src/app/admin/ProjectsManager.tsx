"use client";

import { LoaderCircle, Pencil, Plus, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { getBrowserSupabase, PROJECT_FILES_BUCKET } from "@/lib/supabase/browser";
import { btn, dangerIconBtn, ghostBtn, iconBtn, input, label, type Msg, StatusLine } from "./ui";

const MAX_FILE_BYTES = 50 * 1024 * 1024;
const ACCEPT = ".xlsx,.xls,.xlsb,.twbx,.pbix,.pdf,.csv,.zip,.docx,.pptx,.sql,.py,.ipynb";

type Draft = { title: string; description: string; tools: string; github_link: string };
const EMPTY: Draft = { title: "", description: "", tools: "", github_link: "" };

async function uploadFile(file: File): Promise<string> {
  if (file.size > MAX_FILE_BYTES) throw new Error("File is larger than 50 MB");
  const sb = getBrowserSupabase();
  const path = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const { error } = await sb.storage.from(PROJECT_FILES_BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
    contentType: file.type || "application/octet-stream",
  });
  if (error) throw new Error(`Upload failed: ${error.message}`);
  return sb.storage.from(PROJECT_FILES_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Remove a file we stored in the bucket (ignores GitHub links and other URLs). */
async function dropStored(url: string) {
  try {
    const marker = `/object/public/${PROJECT_FILES_BUCKET}/`;
    const u = new URL(url);
    const i = u.pathname.indexOf(marker);
    if (i > -1) {
      await getBrowserSupabase()
        .storage.from(PROJECT_FILES_BUCKET)
        .remove([decodeURIComponent(u.pathname.slice(i + marker.length))]);
    }
  } catch {
    /* best effort */
  }
}

const fetchRows = () =>
  getBrowserSupabase()
    .from("projects")
    .select("*")
    .order("id", { ascending: false });

export function ProjectsManager() {
  const [rows, setRows] = useState<Project[]>([]);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [editId, setEditId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const apply = useCallback(({ data, error }: Awaited<ReturnType<typeof fetchRows>>) => {
    if (error) return setMsg({ text: `Could not load: ${error.message}`, bad: true });
    setRows((data as Project[]) ?? []);
  }, []);
  const load = useCallback(() => fetchRows().then(apply), [apply]);

  useEffect(() => {
    fetchRows().then(apply);
  }, [apply]);

  function reset() {
    setEditId(null);
    setDraft(EMPTY);
    if (fileRef.current) fileRef.current.value = "";
  }

  function edit(p: Project) {
    setEditId(p.id);
    setDraft({
      title: p.title ?? "",
      description: p.description ?? "",
      tools: p.tools ?? "",
      github_link: p.github_link ?? "",
    });
    if (fileRef.current) fileRef.current.value = "";
    setMsg({ text: "Leave the file empty to keep the current file." });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    const title = draft.title.trim();
    const description = draft.description.trim();
    if (!title || !description) return setMsg({ text: "Title and description are required.", bad: true });
    setSaving(true);
    setMsg({ text: "Saving…" });
    try {
      const rec: Partial<Project> = {
        title,
        description,
        tools: draft.tools.trim(),
        github_link: draft.github_link.trim(),
      };
      const file = fileRef.current?.files?.[0];
      const old = editId ? rows.find((r) => r.id === editId)?.file_url : "";
      if (file) rec.file_url = await uploadFile(file);
      else if (!editId) rec.file_url = "";

      const sb = getBrowserSupabase();
      const { error } = editId
        ? await sb.from("projects").update(rec).eq("id", editId)
        : await sb.from("projects").insert(rec);
      if (error) throw new Error(error.message);
      if (file && old) dropStored(old);
      reset();
      await load();
      setMsg({ text: "Saved. It will be live on the site within a minute." });
    } catch (err) {
      setMsg({ text: err instanceof Error ? err.message : String(err), bad: true });
    }
    setSaving(false);
  }

  async function del(p: Project) {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const { error } = await getBrowserSupabase().from("projects").delete().eq("id", p.id);
    if (error) return setMsg({ text: `Could not delete: ${error.message}`, bad: true });
    if (p.file_url) dropStored(p.file_url);
    if (editId === p.id) reset();
    await load();
    setMsg({ text: "Deleted." });
  }

  return (
    <>
      <section className="panel mb-6 p-6">
        <h2 className="text-lg font-semibold text-fg">{editId ? `Edit project #${editId}` : "Add a project"}</h2>
        <label className={label} htmlFor="t">
          Title *
        </label>
        <input id="t" className={input} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        <label className={label} htmlFor="d">
          Description *
        </label>
        <textarea
          id="d"
          rows={4}
          className={`${input} resize-y`}
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
        />
        <label className={label} htmlFor="tl">
          Tools (comma-separated)
        </label>
        <input
          id="tl"
          className={input}
          placeholder="e.g. SQL, Power BI, DAX"
          value={draft.tools}
          onChange={(e) => setDraft({ ...draft, tools: e.target.value })}
        />
        <label className={label} htmlFor="g">
          GitHub link
        </label>
        <input
          id="g"
          type="url"
          className={input}
          placeholder="https://github.com/AjibadeOmotola/..."
          value={draft.github_link}
          onChange={(e) => setDraft({ ...draft, github_link: e.target.value })}
        />
        <label className={label} htmlFor="f">
          Project file (optional, max 50 MB)
        </label>
        <input
          id="f"
          ref={fileRef}
          type="file"
          accept={ACCEPT}
          className="block w-full text-sm text-muted file:mr-3 file:rounded-md file:border-0 file:bg-surface-2 file:px-3 file:py-2 file:text-sm file:text-fg"
        />
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={save} disabled={saving} className={`${btn} bg-accent text-accent-fg`}>
            {saving ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Plus className="size-4" aria-hidden />}
            Save project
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
          All projects <span className="font-mono text-sm text-subtle">({rows.length})</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="font-mono text-[11px] uppercase tracking-wider text-subtle">
              <tr className="border-b border-border">
                <th className="px-6 py-3 font-normal">#</th>
                <th className="px-3 py-3 font-normal">Title</th>
                <th className="px-3 py-3 font-normal">Tools</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((p) => (
                <tr key={p.id} className="align-top">
                  <td className="px-6 py-3 font-mono text-subtle">{p.id}</td>
                  <td className="px-3 py-3 text-fg">{p.title}</td>
                  <td className="px-3 py-3 text-muted">{p.tools}</td>
                  <td className="whitespace-nowrap px-6 py-3 text-right">
                    <button type="button" onClick={() => edit(p)} aria-label={`Edit ${p.title}`} className={`${iconBtn} mr-1`}>
                      <Pencil className="size-4" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => del(p)}
                      aria-label={`Delete ${p.title}`}
                      className={dangerIconBtn}
                    >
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
