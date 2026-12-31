import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import { notFound } from "next/navigation";
import { Tool } from "@/components/Tool";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateStaticParams = async () => {
  const t = await getCopy("tool");
  return Object.keys(t.tools).map((tool) => ({ tool }));
};
export async function generateMetadata({ params }) {
  const { tool } = await params;
  return pageMeta(`/tools/${tool}`);
}
export default async function ToolPage({ params }) {
  const t = await getCopy("tool");
  const { settings } = await getContent();
  const { tool } = await params;
  if (!Object.hasOwn(t.tools, tool)) notFound();
  const { title, text } = t.tools[tool];
  return (
    <>
      <section className="ice" style={{ paddingBlock: "clamp(28px,5vw,72px)", minHeight: 640 }}>
        <div className="wrap">
          <Heading
            level={1}
            at="tool.mainHeading"
            style={{ fontSize: "clamp(30px,4vw,46px)", textAlign: "center" }}
          >
            {title}
          </Heading>
          <p style={{ textAlign: "center", margin: "10px 0 26px" }}>{text}</p>
          <Tool tool={tool} settings={settings} />
        </div>
      </section>
      <PageSchema path={`/tools/${tool}`} />
    </>
  );
}
