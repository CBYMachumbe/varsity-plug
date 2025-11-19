import Link from "next/link";
import AuthButton from "./auth-button";
import { GraduationCap, School } from "lucide-react";
import UserMenu from "./user-menu";
import { Button } from "./ui/button";
import { getServerAuthSession } from "@/server/auth";

export const Navbar = async () => {
  const session = await getServerAuthSession();

  return (
    <nav className="border-b-2 py-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
        <Link
          href={session ? "/dashboard" : "/"}
          className="flex items-center text-xl font-bold md:text-2xl"
        >
          <GraduationCap className="mr-2 size-8" />
          <span className="hidden md:block">Varsity Plug</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link rel="noopener noreferrer" href="/varsities">
            <Button variant="secondary">
              <School className="mr-2 size-5" />
              Explore Universities
            </Button>
          </Link>
          <AuthButton />
          <UserMenu />
        </div>
      </div>
    </nav>
  );
};
