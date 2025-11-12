import { type DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string; // Or number, depending on your user ID type
    } & DefaultSession["user"];
  }
}
