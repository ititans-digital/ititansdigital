import { Editor } from "@/components/admin/Editor";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { versionOf } from "@/lib/edit";
import { showTime } from "@/lib/show";
import { readJson } from "@/lib/store";

export default async function RedirectsPage() {
  await requireAdmin();
  const { redirects } = await getContent();
  const { missing } = await readJson("stats", { missing: {} });
  const list = Object.entries(missing)
    .filter(([path]) => !redirects.some((item) => item.from === path))
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 50);
  return (
    <>
      <PageHead title="Redirects">
        Send visitors and Google from an old address to a new one, so links never break.
      </PageHead>
      <Editor section="redirects" value={redirects} original={[]} version={await versionOf("redirects")} />
      <section className="panel">
        <h2>Missing pages people tried to open</h2>
        {list.length ? (
          <table>
            <thead>
              <tr>
                <th scope="col">Address</th>
                <th scope="col">Times</th>
                <th scope="col">Last</th>
              </tr>
            </thead>
            <tbody>
              {list.map(([path, { count, last }]) => (
                <tr key={path}>
                  <td className="wide-cell">{path}</td>
                  <td>{count}</td>
                  <td>{showTime(last)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="hint">None so far.</p>
        )}
      </section>
    </>
  );
}
