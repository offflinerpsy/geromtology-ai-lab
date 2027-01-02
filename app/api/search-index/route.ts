import { hubs, publishedGuides } from "@/lib/guide-calendar";
import type { SearchItem } from "@/lib/search-index";

export const dynamic = "force-dynamic";

export function GET() {
  const guides: SearchItem[] = publishedGuides().map((guide) => ({
    href: `/articles/${guide.slug}`,
    title: guide.title,
    summary: `${hubs[guide.silo].name} guide · ${guide.category}`,
    group: "Guides & Comparisons",
    keywords: `${guide.slug.replace(/-/g, " ")} ${guide.category} ${guide.topic ?? ""} ${guide.silo}`,
  }));

  return Response.json(
    { guides },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
