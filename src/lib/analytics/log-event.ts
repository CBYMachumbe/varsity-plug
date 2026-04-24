import geoip from "geoip-lite";
import db from "@/server/db";
import { userEvents, type UserEventType } from "@/server/db/schema";

export function extractIp(headers: Headers): string | undefined {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim();
  return headers.get("x-real-ip") ?? undefined;
}

function resolveGeo(ip: string | undefined) {
  if (!ip) return {};
  const geo = geoip.lookup(ip);
  if (!geo) return {};
  return {
    country: geo.country || undefined,
    region: geo.region || undefined,
    city: geo.city || undefined,
  };
}

export async function logEvent(params: {
  userId: string;
  eventType: UserEventType;
  metadata?: Record<string, unknown>;
  ip?: string;
}): Promise<void> {
  try {
    await db.insert(userEvents).values({
      userId: params.userId,
      eventType: params.eventType,
      metadata: params.metadata ?? null,
      ipAddress: params.ip ?? null,
      ...resolveGeo(params.ip),
    });
  } catch (err) {
    // Analytics failures must not break the main request
    console.error("[analytics] logEvent failed", err);
  }
}
