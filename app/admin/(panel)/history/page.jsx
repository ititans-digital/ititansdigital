import { restore } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { readHistory } from "@/lib/edit";
import { showTime } from "@/lib/show";

export default async function HistoryPage() {
  await requireAdmin();
  const list = await readHistory();
  return (
    <>
      <PageHead title="History">
        The last 60 changes. “Undo” puts that whole section back to how it was just before the change.
      </PageHead>
      {list.length ? (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">When (Central)</th>
                <th scope="col">What changed</th>
                <th scope="col"></th>
              </tr>
            </thead>
            <tbody>
              {list.map((item) => (
                <tr key={item.id}>
                  <td>{showTime(item.at)}</td>
                  <td className="wide-cell">
                    {item.name}
                    {item.note && <small>{item.note}</small>}
                  </td>
                  <td>
                    <ActionButton
                      action={restore}
                      values={[item.id]}
                      yes="Yes, undo it"
                      ask={`Put “${item.name}” back to how it was before ${showTime(item.at)}? Later changes to it are undone too.`}
                    >
                      Undo
                    </ActionButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty icon="clock" title="No changes yet">
          Everything you save in the dashboard shows here, so you can undo it.
        </Empty>
      )}
    </>
  );
}
