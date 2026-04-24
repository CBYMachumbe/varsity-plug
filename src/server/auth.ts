import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { getServerSession, type NextAuthOptions } from "next-auth";
import { type InferSelectModel } from "drizzle-orm";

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
import { authorize, jwtEncode } from "@/lib/helpers/auth";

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
      async authorize(
        credentials,
      ): Promise<InferSelectModel<typeof user> | null> {
        return await authorize(credentials);
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, user }) {
      if (account?.provider === "credentials") {
        token.credentials = true;
      }
      if (user) {
        token.plan = (user as { plan?: string }).plan ?? "free";
        token.role = (user as { role?: string }).role ?? "learner";
      }
      return token;
    },
    redirect({ url, baseUrl }) {
      // After sign-out, url will be baseUrl or "/" — let it through
      if (url === baseUrl || url === `${baseUrl}/`) return url;
      // For admin users, redirect to admin page
      // if (token?.role === "admin") {
      //   return `${baseUrl}/admin`;
      // }
      // For all other sign-in flows, land on dashboard
      return `${baseUrl}/dashboard` || url;
    },
    async session({ session, token, user }) {
      if (user) {
        session.user.id = user.id;
        session.user.plan = (user as { plan?: string }).plan ?? "free";
        session.user.role = (user as { role?: string }).role ?? "learner";
      } else if (token) {
        session.user.id = token.sub ?? (token.id as string | undefined) ?? "";
        session.user.plan = token.plan ?? "free";
        session.user.role = token.role ?? "learner";
      }
      return session;
    },
  },
  jwt: {
    encode: async function (params) {
      return await jwtEncode(adapter, params);
    },
  },

  pages: {
    signIn: "/authentication/login",
    newUser: "/authentication/register",
    signOut: "/",
  },
};

export const getServerAuthSession = () => getServerSession(authOptions);
