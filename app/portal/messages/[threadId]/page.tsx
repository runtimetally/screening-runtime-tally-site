import { ThreadDetailPage } from "@/components/portal-pages";

export default async function PortalThreadPage({
  params
}: {
  params: Promise<{ threadId: string }>;
}) {
  const { threadId } = await params;
  return <ThreadDetailPage threadId={threadId} />;
}
