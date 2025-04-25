import { getServerAuthSession } from "@/server/auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { LogIn } from "lucide-react";

const AuthButton = async () => {
  const session = await getServerAuthSession();

  if (session) return null; // Don't show the button if the user is logged in

  return (
    <Link href={"/api/auth/signin"}>
      <Button variant="outline" size="lg">
        <LogIn className="mr-2 h-4 w-4" />
        Sign In
      </Button>
    </Link>
  );
};

export default AuthButton;
