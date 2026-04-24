import { redirect } from "next/navigation";
import { getServerAuthSession } from "@/server/auth";

export default async function AuthCallbackPage() {
  const session = await getServerAuthSession();

  if (!session) {
    redirect("/authentication/login");
  }

  if (session?.user?.role === "admin") {
    redirect("/admin");
  }

  redirect("/dashboard");
}
