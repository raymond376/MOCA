import { NextResponse } from "next/server";

// In-memory store (resets on redeploy — sufficient for screening tool)
const results: Array<{
  id: string;
  scores: Record<string, number>;
  total: number;
  education: string;
  timestamp: string;
}> = [];

export async function POST(request: Request) {
  const body = await request.json();
  const entry = {
    id: crypto.randomUUID(),
    scores: body.scores,
    total: body.total,
    education: body.education,
    timestamp: new Date().toISOString(),
  };
  results.push(entry);
  return NextResponse.json(entry, { status: 201 });
}

export async function GET() {
  return NextResponse.json(results);
}
