import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Sparkles } from "lucide-react";
import Link from "next/link";

type APScoreDisplayProps = {
  score: number;
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const APScoreDisplay = ({
  score,
  open,
  setOpen,
}: APScoreDisplayProps) => {
  //todo: fetch courses and varsities stats & display

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Your APS Score</DialogTitle>
          <DialogDescription>
            Here&apos;s your calculated Admission Point Score (APS).
          </DialogDescription>
        </DialogHeader>
        <div className="relative py-6 text-center">
          <p className="text-8xl font-bold text-primary">{score}</p>
          <p className="mt-2 text-sm text-muted-foreground">Your APS Score</p>
          <div className="absolute right-0 top-0">
            <Sparkles className="mx-2 size-12 text-secondary md:size-20" />
          </div>
        </div>
        <p className="text-md text-center">
          Ready to take the next step? Your impressive score qualifies you
          for&nbsp;
          <span className="!text-lg font-bold text-primary">62</span>&nbsp;
          courses at&nbsp;
          <span className="!text-lg font-bold text-primary">12</span>
          &nbsp;incredible varsities.
        </p>
        <div className="py-4 text-center">
          <Link href={"/api/auth/signin"}>
            <Button variant="default" size="lg">
              Log In now to discover your perfect fit
            </Button>
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
};
