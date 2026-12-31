import Link from "next/link";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { Icon } from "@/components/admin/Icon";
import { requireAdmin } from "@/lib/auth";
import { readLeads } from "@/lib/leads";
import { showEvent, showTime, statuses } from "@/lib/show";

const perPage = 50;

export default async function LeadsPage({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const query = String(params.q ?? "")
    .trim()
    .toLowerCase();
  const status = String(params.status ?? "");
  const { leads } = await readLeads();
  const found = leads
    .filter(
      (lead) =>
        (!status || lead.status === status) &&
        (!query ||
          [
            lead.name,
            lead.email,
            lead.phone,
            ...lead.events.map((event) => `${event.order ?? ""} ${event.answers?.company ?? ""}`),
          ]
            .join(" ")
            .toLowerCase()
            .includes(query)),
    )
    .sort((a, b) => b.updated.localeCompare(a.updated));
  const pages = Math.max(1, Math.ceil(found.length / perPage));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(params.page)) || 1));
  const link = (number) => `/admin/leads?${new URLSearchParams({ q: query, status, page: number })}`;
  return (
    <>
      <PageHead
        title="Leads"
        actions={
          <a className="button" href="/admin/export/leads.csv" download>
            <Icon name="save" size={16} /> Download as a spreadsheet
          </a>
        }
      >
        Everyone who sent a form, booked a call or placed an order. Open one to see what they did.
      </PageHead>
      <nav className="pills" aria-label="Status">
        {[["", "All"], ...statuses].map(([key, name]) => (
          <Link
            key={key}
            href={`/admin/leads?${new URLSearchParams({ q: query, status: key })}`}
            prefetch={false}
            aria-current={key === status ? "true" : undefined}
          >
            {name} <small>{leads.filter((lead) => !key || lead.status === key).length}</small>
          </Link>
        ))}
      </nav>
      <form className="filters">
        <input
          type="search"
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Name, email, phone, company or order"
          aria-label="Search leads"
        />
        <input type="hidden" name="status" value={status} />
        <button>Search</button>
      </form>
      {found.length ? (
        <div className="scroll">
          <table className="rows">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Contact</th>
                <th scope="col">Last step</th>
                <th scope="col">Status</th>
                <th scope="col">When (Central)</th>
              </tr>
            </thead>
            <tbody>
              {found.slice((page - 1) * perPage, page * perPage).map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <Link className="whole" href={`/admin/leads/${lead.id}`}>
                      {lead.name}
                    </Link>
                  </td>
                  <td>
                    {lead.email}
                    <small>{lead.phone}</small>
                  </td>
                  <td>{showEvent(lead.events.at(-1))}</td>
                  <td>
                    <span className={`tag ${lead.status}`}>
                      {statuses.find(([key]) => key === lead.status)[1]}
                    </span>
                  </td>
                  <td>{showTime(lead.updated)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty icon="people" title={leads.length ? "No lead matches your search." : "No leads yet"}>
          {leads.length
            ? "Try fewer words, or choose All."
            : "Every form sent on the website is saved here, with everything the person told you."}
        </Empty>
      )}
      {pages > 1 && (
        <p className="pages">
          {page > 1 && <Link href={link(page - 1)}>Newer</Link>}
          Page {page} of {pages}
          {page < pages && <Link href={link(page + 1)}>Older</Link>}
        </p>
      )}
    </>
  );
}
