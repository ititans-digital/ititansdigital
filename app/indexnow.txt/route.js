import { indexNowState } from "@/lib/seo/indexnow";

export const dynamic = "force-dynamic";

export async function GET() {
  const { key } = await indexNowState();
  return new Response(key || "Not found", {
    status: key ? 200 : 404,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
