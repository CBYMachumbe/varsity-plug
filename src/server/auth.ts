import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { getServerSession, type User, type NextAuthOptions } from "next-auth";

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
      async authorize(credentials): Promise<User | null> {
        return await authorize(credentials);
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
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
      return await jwtEncode(adapter, params);
    },
  },

  // pages: {
  //   signIn: "/authentication/login",
  // },
};

export const getServerAuthSession = () => getServerSession(authOptions);
