import AdminApp from "../../components/admin/AdminApp";
import { getContentFresh } from "../../lib/content";

export const metadata = {
  title: "Admin | Smartstarts Solutions",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const content = await getContentFresh();
  return <AdminApp initialContent={content} />;
}
