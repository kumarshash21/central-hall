"use client";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Tool, Category } from "@/lib/db";
import { deleteTool } from "@/app/actions";
import CardModal from "./CardModal";
import { Bot } from "./Robots";

// Cards styled after greyorange.com/insights/resource-library: image on top, bold title, outline call-to-action.

// Category tints drawn from the GreyOrange palette (orange, teal, amber, steel blue…).
const BRAND_HUES = [31, 178, 20, 205, 42, 165];
function hue(name?: string | null) {
  if (!name) return BRAND_HUES[0];
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 9973;
  return BRAND_HUES[h % BRAND_HUES.length];
}


export default function ToolGrid({ tools, categories, admin = false, allCategories = [], title = "Support Tools" }: {
  title?: string; tools: Tool[]; categories: string[]; admin?: boolean; allCategories?: Category[];
}) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [cat, setCat] = useState("All");
  const [modal, setModal] = useState<{ tool?: Tool } | null>(null);
  const [, start] = useTransition();
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); searchRef.current?.focus(); }
    };
    // the header's search button asks the grid to focus its search box
    const onFocus = () => { searchRef.current?.focus(); searchRef.current?.scrollIntoView({ block: "center", behavior: "smooth" }); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("focus-tool-search", onFocus);
    if (location.hash === "#search") onFocus();
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("focus-tool-search", onFocus); };
  }, []);

  const list = useMemo(() => {
    const t = text.toLowerCase();
    return tools.filter(
      (x) =>
        (cat === "All" || x.category_name === cat) &&
        (!t || `${x.name} ${x.description} ${x.category_name ?? ""}`.toLowerCase().includes(t)),
    );
  }, [tools, text, cat]);

  const count = (c: string) => (c === "All" ? tools.length : tools.filter((x) => x.category_name === c).length);
  const clearAll = () => { setText(""); setCat("All"); };
  const filtered = text || cat !== "All";

  function remove(t: Tool) {
    if (confirm(`Delete "${t.name}"?`)) start(async () => { await deleteTool(t.id); router.refresh(); });
  }

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-h">
          <h1>{title}</h1>
          <div className="search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input id="search" ref={searchRef} placeholder="Search tools" aria-label="Search tools" value={text} onChange={(e) => setText(e.target.value)} />
            <kbd>⌘K</kbd>
          </div>
        </div>
        {categories.length > 0 && (
          <div className="chips">
            {["All", ...categories].map((c) => (
              <button key={c} className={c === cat ? "chip on" : "chip"} onClick={() => setCat(c)}>
                {c}<small>{count(c)}</small>
              </button>
            ))}
          </div>
        )}
      </div>

      {list.length === 0 && !admin && (
        <div className="empty"><Bot className="bob" /><p>{filtered ? "Nothing matches that search." : "No tools here yet."}</p>
          {filtered && <button className="ghost" onClick={clearAll}>Clear filters</button>}</div>
      )}

      <div className="grid">
        {list.map((t, i) => (
          <div key={t.id} className="cardwrap" style={{ "--i": i } as React.CSSProperties}>
            <a className="card" href={`/go/${t.id}`} style={{ "--h": hue(t.category_name) } as React.CSSProperties}>
              <div className={`card-media${t.image ? " has-img" : ""}`}>
                {t.image ? <img src={t.image} alt="" loading="lazy" /> : <span className="media-emoji" aria-hidden>{t.icon}</span>}
                {t.featured && <span className="media-tag">Featured</span>}
                <span className={`badge ${t.status}`}>{t.status}</span>
              </div>
              <div className="card-body">
                {t.category_name && <span className="card-cat">{t.category_name}</span>}
                <h3>{t.name}</h3>
                <p>{t.description}</p>
                {t.access_note && <div className="note">Access · {t.access_note}</div>}
              </div>
              <div className="card-foot">
                <span className="cta">Open tool
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </div>
            </a>
            {admin && (
              <div className="tools-ctl">
                <button title="Edit" aria-label="Edit" onClick={() => setModal({ tool: t })}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg></button>
                <button className="del" title="Delete" aria-label="Delete" onClick={() => remove(t)}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></svg></button>
              </div>
            )}
          </div>
        ))}
        {admin && (
          <button className="card add" onClick={() => setModal({})} aria-label="Add card">
            <span className="plus">+</span>Add card
          </button>
        )}
      </div>
      {modal && (
        <CardModal tool={modal.tool} categories={allCategories} onClose={() => setModal(null)} />
      )}
    </>
  );
}
