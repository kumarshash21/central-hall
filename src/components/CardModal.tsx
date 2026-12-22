"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveCard } from "@/app/actions";
import type { Tool, Category } from "@/lib/db";

export default function CardModal({ tool, categories, onClose }: {
  tool?: Tool; categories: Category[]; onClose: () => void;
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  // image preview: a chosen file > the link field > the saved image
  const [file, setFile] = useState<File | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [link, setLink] = useState(tool?.image_url ?? "");
  const [removed, setRemoved] = useState(false);
  const [filePreview, setFilePreview] = useState("");
  useEffect(() => {
    if (!file) return setFilePreview("");
    const u = URL.createObjectURL(file);
    setFilePreview(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);
  const preview = filePreview || (removed ? "" : link.trim() || (tool?.has_upload ? tool.image : ""));

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    start(async () => {
      const r = await saveCard(tool?.id ?? null, fd);
      if (r.error) return setError(r.error);
      router.refresh();
      onClose();
    });
  }

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal form" onSubmit={submit}>
        <h2>{tool ? "Edit card" : "Add card"}</h2>
        <label>Name *<input name="name" required autoFocus defaultValue={tool?.name} /></label>
        <label>Description<textarea name="description" rows={2} defaultValue={tool?.description} /></label>
        <label>Link (URL) *
          <input name="url" required defaultValue={tool?.url} placeholder="https://…" />
        </label>
        <div className="img-field">
          <span className="img-preview" aria-hidden>
            {preview ? <img src={preview} alt="" /> : <span>{tool?.icon ?? "🧰"}</span>}
          </span>
          <div className="img-inputs">
            <span className="img-title">Image <em>optional — shown instead of the emoji</em></span>
            <div className="img-row">
              <label className="ghost upload">
                {file ? "Change file" : "Upload image"}
                <input ref={fileInput} name="image_file" type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp,image/gif"
                  onChange={(e) => { setFile(e.target.files?.[0] ?? null); setRemoved(false); }} />
              </label>
              <input name="image_url" value={link} onChange={(e) => { setLink(e.target.value); setRemoved(false); }}
                placeholder="…or paste an image link (https://…)" aria-label="Image link" />
            </div>
            <span className="img-hint">
              {file ? file.name : "PNG, JPG, SVG, WebP or GIF · up to 2 MB · square works best"}
            </span>
            {(tool?.image || file) && (
              <label className="check"><input type="checkbox" name="remove_image" checked={removed}
                onChange={(e) => { setRemoved(e.target.checked); if (e.target.checked) { setFile(null); setLink(""); if (fileInput.current) fileInput.current.value = ""; } }} /> Remove image</label>
            )}
          </div>
        </div>
        <div className="two">
          <label>Icon (emoji)<input name="icon" defaultValue={tool?.icon ?? "🧰"} maxLength={8} /></label>
          <label>Status
            <select name="status" defaultValue={tool?.status ?? "live"}>
              <option value="live">Live</option><option value="beta">Beta</option><option value="deprecated">Deprecated</option>
            </select>
          </label>
        </div>
        <div className="two">
          <label>Category
            <select name="category_id" defaultValue={tool?.category_id ?? ""}>
              <option value="">— none —</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>…or new category<input name="new_category" placeholder="Type to create" /></label>
        </div>
        <input type="hidden" name="owner" defaultValue={tool?.owner} />
        <label>Access note<input name="access_note" defaultValue={tool?.access_note} placeholder="e.g. VPN only" /></label>
        <label>Sort order (lower = earlier)<input name="sort_order" type="number" defaultValue={tool?.sort_order ?? 0} /></label>
        <div className="checks">
          <label className="check"><input type="checkbox" name="published" defaultChecked={tool?.published ?? true} /> Published</label>
          <label className="check"><input type="checkbox" name="featured" defaultChecked={tool?.featured ?? false} /> Featured</label>
        </div>
        {error && <p className="err">{error}</p>}
        <div className="actions end">
          <button type="button" className="ghost" onClick={onClose}>Cancel</button>
          <button className="btn" disabled={pending}>{pending ? "Saving…" : "Save"}</button>
        </div>
      </form>
    </div>
  );
}
