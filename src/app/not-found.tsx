import Link from "next/link";
import { GraduationCap, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function NotFound() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

      <Badge variant="secondary" className="mb-6 gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
        <GraduationCap className="size-3" /> Page not found
      </Badge>

      <p className="mb-2 text-8xl font-extrabold tracking-tight text-primary sm:text-9xl">
        404
      </p>

      <h1 className="mb-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
        This page didn&apos;t make the cut
      </h1>

      <p className="mx-auto mb-10 max-w-md text-base text-muted-foreground sm:text-lg">
        Looks like this URL doesn&apos;t meet the entry requirements. Let&apos;s get you back on track.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/">
          <Button size="lg" className="h-12 gap-2 px-8 text-base font-semibold">
            <Home className="size-4" />
            Back to home
          </Button>
        </Link>
        <Link href="/varsities">
          <Button variant="outline" size="lg" className="h-12 gap-2 px-8 text-base font-semibold">
            <Search className="size-4" />
            Browse universities
          </Button>
        </Link>
      </div>
    </main>
  );
}
