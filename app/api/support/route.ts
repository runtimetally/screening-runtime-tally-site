import { NextResponse, type NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;

  // Future integration point: create a verified account support ticket in a
  // CRM/helpdesk system after session and account authorization checks.
  return NextResponse.json(
    {
      id: `ticket_${Date.now()}`,
      status: "open",
      receivedTopic: body.topic ?? "general"
    },
    { status: 202 }
  );
}
