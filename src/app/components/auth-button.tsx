import { getServerAuthSession } from "@/server/auth";
import { Button } from "@/app/components/ui/button";
import Link from "next/link";
import { User } from "lucide-react";

const AuthButton = async () => {
  const session = await getServerAuthSession();
  return (
    <Link href={session ? "/api/auth/signout" : "/api/auth/signin"}>
      <Button variant="outline" size="lg">
        <User className="mr-2 h-4 w-4" />
        Login
      </Button>
    </Link>
  );
};

export default AuthButton;
