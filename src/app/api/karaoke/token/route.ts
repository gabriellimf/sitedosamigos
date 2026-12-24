import type { NextRequest } from "next/server";
import { createRoomToken, type TokenError } from "@/tools/karaoke/createRoomToken";

const statusByError: Record<TokenError, number> = {
  "invalid-request": 400,
  "token-unavailable": 503,
  "token-failed": 502,
};

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const outcome = await createRoomToken(params.get("role"), params.get("id"));
  return Response.json(outcome, {
    status: "error" in outcome ? statusByError[outcome.error] : 200,
    headers: { "Cache-Control": "no-store" },
  });
}
