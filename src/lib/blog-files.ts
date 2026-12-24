import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanBlogHtml } from "@/lib/blog-archive";
import type { HubSpotBlogPost } from "@/types/admin";

/**
 * Artículos que llegan como archivo: `src/content/blog/<slug>.json` (título,
 * descripción, fecha y HTML). Así los deja AT OS, con un PR por cada uno. Se
 * muestran junto a los de HubSpot.
 */
const FOLDER = join(process.cwd(), "src", "content", "blog");

export function filePosts(folder: string = FOLDER): HubSpotBlogPost[] {
  if (!existsSync(/*turbopackIgnore: true*/ folder)) return [];
  return readdirSync(/*turbopackIgnore: true*/ folder)
    .filter((file) => file.endsWith(".json"))
    .map((file) => {
      const raw = JSON.parse(readFileSync(join(/*turbopackIgnore: true*/ folder, file), "utf8")) as {
        title: string;
        description: string;
        date: string;
        html: string;
      };
      const slug = file.replace(/\.json$/, "");
      return {
        id: `file:${slug}`,
        slug,
        name: raw.title,
        postBody: cleanBlogHtml(raw.html),
        postSummary: raw.description,
        metaDescription: raw.description,
        featuredImage: "",
        // Mediodía de Colombia: así la fecha no se corre un día al mostrarla.
        publishDate: `${raw.date}T12:00:00-05:00`,
        authorName: "Altotráfico",
      };
    });
}
