import Link from "next/link";
import { cancelBooking } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { readLeads } from "@/lib/leads";
import { showCall } from "@/lib/show";

function Calls({ list, leads, open }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">When</th>
            <th scope="col">Who</th>
            <th scope="col">How</th>
            <th scope="col">{open ? "" : "State"}</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item) => {
            const lead = leads.find((entry) => entry.id === item.lead);
            return (
              <tr key={item.id}>
                <td>{showCall(item.start)}</td>
                <td>
                  {lead ? <Link href={`/admin/leads/${lead.id}`}>{lead.name}</Link> : "Deleted lead"}
                  <small>{lead?.phone}</small>
                </td>
                <td>{item.mode === "in-person" ? "In person" : "By phone"}</td>
                <td>
                  {open ? (
                    <ActionButton
                      action={cancelBooking}
                      values={[item.id]}
                      yes="Yes, cancel it"
                      ask="Cancel this call? The visitor is not told, so call or email them yourself."
                    >
                      Cancel
                    </ActionButton>
                  ) : item.cancelled ? (
                    "Cancelled"
                  ) : (
                    "Done"
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default async function BookingsPage() {
  await requireAdmin();
  const { bookings, leads } = await readLeads();
  const now = Date.now();
  const sorted = [...bookings].sort((a, b) => a.start.localeCompare(b.start));
  const coming = sorted.filter((item) => !item.cancelled && new Date(item.start) > now);
  const past = sorted.filter((item) => !coming.includes(item)).reverse();
  return (
    <>
      <PageHead
        title="Bookings"
        actions={
          <Link className="button" href="/admin/content/settings">
            Change booking hours
          </Link>
        }
      >
        Calls people booked on the website. Times are Central.
      </PageHead>
      <h2 className="part">Coming up</h2>
      {coming.length ? (
        <Calls list={coming} leads={leads} open />
      ) : (
        <Empty icon="calendar" title="No calls coming up">
          When someone books on the website, the call shows here with their name and number.
        </Empty>
      )}
      {past.length > 0 && (
        <>
          <h2 className="part">Past and cancelled</h2>
          <Calls list={past.slice(0, 100)} leads={leads} />
        </>
      )}
    </>
  );
}
