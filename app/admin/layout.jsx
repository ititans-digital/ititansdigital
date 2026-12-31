import "./admin.css";

export const dynamic = "force-dynamic";

export const metadata = { title: "Dashboard", robots: { index: false, follow: false } };

export default function AdminLayout({ children }) {
  return <div className="adm">{children}</div>;
}
