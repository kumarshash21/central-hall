"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { q, log } from "@/lib/db";
import { requireAdmin, checkPassword, startSession, endSession } from "@/lib/auth";

export async function login(_: unknown, fd: FormData) {
  if (!checkPassword(String(fd.get("password") ?? ""))) return { error: "Wrong password" };
  await startSession();
  redirect("/");
}
export async function logout() { await endSession(); redirect("/"); }

const refresh = () => revalidatePath("/", "layout");

const IMAGE_TYPES = ["image/png", "image/jpeg", "image/svg+xml", "image/webp", "image/gif"];
const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // keep in step with serverActions.bodySizeLimit in next.config.ts

/** Add (id=null) or edit a card. */
export async function saveCard(id: number | null, fd: FormData): Promise<{ error?: string }> {
  await requireAdmin();
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  const name = s("name");
  if (!name) return { error: "Name is required" };

  let url = s("url");
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  try { new URL(url); } catch { return { error: "Please enter a valid link" }; }

  // category: pick an existing one or type a new one
  let categoryId: number | null = s("category_id") ? Number(s("category_id")) : null;
  const newCat = s("new_category");
  if (newCat) {
    const [c] = await q(
      "INSERT INTO categories(name) VALUES ($1) ON CONFLICT (name) DO UPDATE SET name=EXCLUDED.name RETURNING id", [newCat]);
    categoryId = c.id;
  }

  // image: an uploaded file wins, then a pasted link; "remove" clears both
  const imageUrl = s("image_url");
  if (imageUrl) {
    try { if (!/^https?:$/.test(new URL(imageUrl).protocol)) throw 0; }
    catch { return { error: "Image link must start with http:// or https://" }; }
  }
  const file = fd.get("image_file");
  let upload: { data: Buffer; type: string } | null = null;
  if (file instanceof File && file.size > 0) {
    if (!IMAGE_TYPES.includes(file.type)) return { error: "Image must be PNG, JPG, SVG, WebP or GIF" };
    if (file.size > MAX_IMAGE_BYTES) return { error: "Image must be 2 MB or smaller" };
    upload = { data: Buffer.from(await file.arrayBuffer()), type: file.type };
  }

  const status = ["live", "beta", "deprecated"].includes(s("status")) ? s("status") : "live";
  const v = [name, s("description"), url, s("icon") || "🧰", categoryId, s("owner"), status,
    s("access_note"), fd.get("featured") === "on", fd.get("published") !== null, Number(s("sort_order")) || 0];
  let toolId = id;
  if (id) {
    await q(`UPDATE tools SET name=$1,description=$2,url=$3,icon=$4,category_id=$5,owner=$6,status=$7,
      access_note=$8,featured=$9,published=$10,sort_order=$11,updated_at=now() WHERE id=$12`, [...v, id]);
    await log("edit card", name);
  } else {
    const [t] = await q<{ id: number }>(`INSERT INTO tools(name,description,url,icon,category_id,owner,status,access_note,featured,published,sort_order)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING id`, v);
    toolId = t.id;
    await log("add card", name);
  }

  if (upload) {
    await q("UPDATE tools SET image_data=$1,image_type=$2,image_url='' WHERE id=$3", [upload.data, upload.type, toolId]);
  } else if (fd.get("remove_image") === "on") {
    await q("UPDATE tools SET image_data=NULL,image_type='',image_url='' WHERE id=$1", [toolId]);
  } else if (imageUrl) {
    await q("UPDATE tools SET image_data=NULL,image_type='',image_url=$1 WHERE id=$2", [imageUrl, toolId]);
  } else {
    await q("UPDATE tools SET image_url='' WHERE id=$1", [toolId]); // link field cleared; keep any upload
  }
  refresh();
  return {};
}

export async function deleteTool(id: number) {
  await requireAdmin();
  const [t] = await q("DELETE FROM tools WHERE id=$1 RETURNING name", [id]);
  if (t) await log("delete card", t.name);
  refresh();
}

export async function togglePublished(id: number) {
  await requireAdmin();
  await q("UPDATE tools SET published = NOT published, updated_at=now() WHERE id=$1", [id]);
  refresh();
}

export async function addCategory(fd: FormData) {
  await requireAdmin();
  const name = String(fd.get("name") ?? "").trim();
  if (name) {
    await q("INSERT INTO categories(name) VALUES ($1) ON CONFLICT DO NOTHING", [name]);
    await log("add category", name);
  }
  refresh();
}

export async function deleteCategory(id: number) {
  await requireAdmin();
  const [c] = await q("DELETE FROM categories WHERE id=$1 RETURNING name", [id]);
  if (c) await log("delete category", c.name);
  refresh();
}
