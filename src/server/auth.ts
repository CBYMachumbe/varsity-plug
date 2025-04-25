import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { getServerSession, type User, type NextAuthOptions } from "next-auth";

import { encode as defaultEncode } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import DiscordProvider from "next-auth/providers/discord";
import GoogleProvider from "next-auth/providers/google";
import { env } from "@/env";
import db from "@/server/db";
import {
  account,
  sessions,
  user,
  verificationTokens,
} from "@/server/db/schema";
import { randomUUID } from "crypto";

const adapter = DrizzleAdapter(db, {
  usersTable: user,
  accountsTable: account,
  sessionsTable: sessions,
  verificationTokensTable: verificationTokens,
});

export const authOptions: NextAuthOptions = {
  adapter,
  secret: env.NEXTAUTH_SECRET!,
  providers: [
    DiscordProvider({
      clientId: env.DISCORD_CLIENT_ID!,
      clientSecret: env.DISCORD_CLIENT_SECRET!,
    }),
    GoogleProvider({
      clientId: env.GOOGLE_CLIENT_ID!,
      clientSecret: env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "text",
          placeholder: "email",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "password",
        },
      },
      async authorize(credentials): Promise<User | null> {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const dbUser = await db.query.user.findFirst({
          where: (user, { eq }) => eq(user.email, credentials.email),
        });

        if (!dbUser) {
          return null;
        }

        const isPasswordValid = credentials.password === dbUser.password;

        if (!isPasswordValid) {
          return null;
        }

        return dbUser ? { ...dbUser } : null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (account?.provider === "credentials") {
        token.credentials = true;
      }
      return token;
    },
    redirect() {
      return "/dashboard";
    },
  },
  jwt: {
    encode: async function (params) {
      if (params.token?.credentials) {
        const sessionToken = randomUUID();

        if (!params.token.sub) {
          throw new Error("No user ID found in token");
        }

        const createdSession = await adapter?.createSession?.({
          sessionToken: sessionToken,
          userId: params.token.sub,
          expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        });

        if (!createdSession) {
          throw new Error("Failed to create session");
        }

        return sessionToken;
      }
      return defaultEncode(params);
    },
  },

  // pages: {
  //   // signIn: "/authentication/login",
  // },
};

export const getServerAuthSession = () => getServerSession(authOptions);
