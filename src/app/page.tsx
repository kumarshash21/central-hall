import Link from "next/link";
import { q, TOOL_SELECT, type Tool, type Category } from "@/lib/db";
import ToolGrid from "@/components/ToolGrid";
import Nav from "@/components/Nav";
import Showcase from "@/components/Showcase";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Home() {
  const tools = await q<Tool>(`${TOOL_SELECT} WHERE t.published AND t.parent_id IS NULL ORDER BY t.sort_order < 0 DESC, t.featured DESC, t.sort_order, t.name`);
  const cats = await q<Category>("SELECT * FROM categories ORDER BY sort_order, name");
  const admin = await isAdmin();
  return (
    <>
      <Nav right={<Link href="/admin" className="btn">{admin ? "Dashboard" : "Admin"}</Link>} />
      <Showcase />
      <main className="wrap" style={{ paddingTop: 0 }}>
        <ToolGrid title="Support Tools" tools={tools} categories={cats.map((c) => c.name)} admin={admin} allCategories={cats} />
      </main>
    </>
  );
}
