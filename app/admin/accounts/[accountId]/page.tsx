import { AdminAccountDetailPage } from "@/components/admin-pages";

export default async function AdminAccountDetailRoute({
  params
}: {
  params: Promise<{ accountId: string }>;
}) {
  const { accountId } = await params;
  return <AdminAccountDetailPage accountId={accountId} />;
}
