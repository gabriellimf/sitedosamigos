import { createHttpClient, type capabilityOp, type TokenRequest } from "@ably/pubsub-server";
import { roomChannel, type RoomRole } from "./room";

export type TokenError = "invalid-request" | "token-unavailable" | "token-failed";

const operations: Record<RoomRole, capabilityOp[]> = {
  stage: ["subscribe"],
  jury: ["publish"],
};

const lifetime = 10 * 60 * 1000;

export async function createRoomToken(
  role: string | null,
  id: string | null,
): Promise<TokenRequest | { error: TokenError }> {
  if ((role !== "stage" && role !== "jury") || !id || !/^[0-9a-f]{16}$/.test(id)) {
    return { error: "invalid-request" };
  }

  const key = process.env.ABLY_API_KEY;
  if (!key) return { error: "token-unavailable" };

  try {
    // The library logs to the console by default, and its error texts can hold the key name.
    return await createHttpClient({ key, logLevel: 0 }).auth.createTokenRequest({
      capability: { [roomChannel]: operations[role] },
      clientId: `${role}-${id}`,
      ttl: lifetime,
    });
  } catch {
    return { error: "token-failed" };
  }
}
