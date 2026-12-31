import { DatabaseForm, LeaveDatabase } from "@/components/admin/DatabaseForms";
import { Icon } from "@/components/admin/Icon";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { databaseInUse, databaseProblem } from "@/lib/database";
import { databaseFacts } from "@/lib/database-move";

const Steps = ({ list }) => (
  <ol className="steps">
    {list.map(([title, text]) => (
      <li key={title}>
        <strong>{title}</strong>
        <p>{text}</p>
      </li>
    ))}
  </ol>
);

const GoLive = ({ name, user }) => (
  <section className="panel">
    <h2>Put the website on Hostinger</h2>
    <Steps
      list={[
        [
          "Make the upload file",
          <>
            In the project folder, run <code>npm run pack</code>. You get <code>ititans-website.tar.gz</code>.
            Passwords and leads are not in it.
          </>,
        ],
        [
          "Upload it",
          "In Hostinger: Websites, Add website, then the choice for a web app or your own code, then Upload your files. Take the temporary domain first, so your old website stays on while you test. Choose Node.js 22 or 24.",
        ],
        [
          "Add one environment variable before you press Deploy",
          <>
            Name: <code>DATABASE_URL</code>
            <br />
            Value:{" "}
            <code>
              mysql://{user ?? "USERNAME"}:PASSWORD@127.0.0.1:3306/{name ?? "DATABASE"}
            </code>
            <br />
            Put your database password in place of PASSWORD. Inside Hostinger the host is always 127.0.0.1.
          </>,
        ],
        ["Deploy", "Your website opens with all texts, posts, pictures and leads, and the same password."],
      ]}
    />
    <p className="hint">
      If the password has signs such as @ : / # or %, choose one with only letters and numbers. That is the
      easiest way.
    </p>
  </section>
);

export default async function DatabasePage() {
  await requireAdmin();
  const now = databaseInUse();
  if (!now)
    return (
      <>
        <PageHead title="Database" tag={<span className="tag contacted">Not connected</span>}>
          Now everything is in files on this computer. Move it to the MySQL database of your Hostinger plan,
          so the live website keeps its texts, posts, pictures and leads after every update.
        </PageHead>
        <div className="wide-and-side">
          <section className="panel">
            <h2>Connect your database</h2>
            <DatabaseForm />
          </section>
          <section className="panel">
            <h2>Where to find these in Hostinger</h2>
            <Steps
              list={[
                ["Open your databases", "Sign in to Hostinger. Go to Websites, Manage site, Databases."],
                [
                  "Make a database",
                  "Press Add database, then Create a new database. Choose a name, a username and a password. Save the password: Hostinger shows it only once.",
                ],
                [
                  "Let this computer in",
                  "Open the database. Under External connections press Allow IP and add your own IP address. The host name is in the same window.",
                ],
                ["Fill in the form here", "Press Connect and test. Nothing is moved until you say so."],
              ]}
            />
          </section>
        </div>
      </>
    );
  let facts = null;
  let problem = "";
  try {
    facts = await databaseFacts();
  } catch (error) {
    problem = databaseProblem(error);
  }
  const rows = facts && [
    ["Blog posts", facts.posts],
    ["Leads", facts.leads],
    ["Pictures", facts.pictures],
    ["Videos", facts.videos],
    ["Size", `${(facts.size / 1024 / 1024).toFixed(1)} MB`],
  ];
  return (
    <>
      <PageHead
        title="Database"
        tag={
          problem ? (
            <span className="tag bad-tag">No answer</span>
          ) : (
            <span className="tag won">Connected</span>
          )
        }
      >
        Every text, post, picture, video and lead is saved in your database.
      </PageHead>
      {problem && (
        <p className="problem" role="alert">
          {problem}
        </p>
      )}
      <div className="halves">
        <section className="panel">
          <h2>
            <Icon name="check" size={20} /> {now.name}
          </h2>
          <dl className="facts">
            {[["Server", now.host], ["Username", now.user], ...(rows ?? [])].map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{typeof value === "number" ? value.toLocaleString("en-US") : value}</dd>
              </div>
            ))}
          </dl>
          {now.from === "dashboard" ? (
            <LeaveDatabase />
          ) : (
            <p className="hint">This connection is set in the environment variables of your hosting.</p>
          )}
        </section>
        {now.from === "dashboard" && <GoLive name={now.name} user={now.user} />}
      </div>
      {now.from === "dashboard" && (
        <p className="hint">
          This computer and the live website share this database. What you change here also changes the live
          website.
        </p>
      )}
    </>
  );
}
