import db from "@/server/db";
import { compare } from "bcrypt";

export const authorize = async (
  credentials: Record<"email" | "password", string> | undefined,
) => {
  if (!credentials?.email || !credentials?.password) {
    return null;
  }

  const dbUser = await db.query.user.findFirst({
    where: (user, { eq }) => eq(user.email, credentials.email),
  });

  if (!dbUser) {
    return null;
  }

  if (dbUser.deletedAt) {
    return null;
  }

  const isPasswordValid = await compare(
    credentials?.password || "",
    dbUser?.password ?? "",
  );

  if (!isPasswordValid) {
    return null;
  }

  return dbUser ? { ...dbUser } : null;
};
