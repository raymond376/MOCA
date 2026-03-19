import { NextResponse } from "next/server";

// Note: shares the same in-memory store via module cache in dev
// In production each serverless invocation is isolated, so this is best-effort
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  // For a real app you'd query a database here
  return NextResponse.json({ message: `Result ${id} — connect a database for persistence` });
}
