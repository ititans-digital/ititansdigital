import { robotsText } from "@/lib/seo/robots";

export const dynamic = "force-dynamic";

export const GET = async () =>
  new Response(await robotsText(), { headers: { "content-type": "text/plain; charset=utf-8" } });
