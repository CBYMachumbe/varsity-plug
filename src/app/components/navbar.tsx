import { ModeToggle } from "./mode-toggle";
import { Button } from "@/app/components/ui/button";
import { GraduationCap, User } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="border-b-2 py-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center text-xl font-bold md:text-2xl">
          <GraduationCap className="mr-2 size-6 md:size-8" />
          Varsity Plug
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="lg">
            <User className="mr-2 h-4 w-4" />
            Login
          </Button>
          <div className="hidden md:flex">
            <ModeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
};
