import type { JWTEncodeParams } from "next-auth/jwt";
import { encode as defaultEncode } from "next-auth/jwt";
import { randomUUID } from "crypto";
import { type DrizzleAdapter } from "@auth/drizzle-adapter";

export const jwtEncode = async (
  adapter: ReturnType<typeof DrizzleAdapter>,
  params: JWTEncodeParams,
) => {
  if (params.token?.credentials) {
    const sessionToken = randomUUID();

    if (!params.token.sub) {
      throw new Error("No user ID found in token");
    }

    const createdSession = await adapter.createSession?.({
      sessionToken,
      userId: params.token.sub,
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    });

    if (!createdSession) {
      throw new Error("Failed to create session");
    }

    return sessionToken;
  }
  return defaultEncode(params);
};
