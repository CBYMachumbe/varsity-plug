"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/trpc/react";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type University = {
  varsityId: string;
  name: string;
  alias: string;
  location: string;
  isPublic: boolean;
  courseCount: number;
  deletedAt: Date | null;
};

export default function UniversityListClient({
  universities,
}: {
  universities: University[];
}) {
  const router = useRouter();
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const softDelete = api.adminVarsities.softDelete.useMutation({
    onSuccess: () => {
      toast.success("University removed");
      setConfirmId(null);
      router.refresh();
    },
    onError: () => toast.error("Failed to remove university"),
  });

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Alias</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Courses</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {universities.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-muted-foreground py-8 text-center">
                  No universities yet. Add one to get started.
                </TableCell>
              </TableRow>
            )}
            {universities.map((u) => (
              <TableRow key={u.varsityId}>
                <TableCell className="font-medium">{u.name}</TableCell>
                <TableCell>
                  <code className="bg-muted rounded px-1.5 py-0.5 text-xs">
                    {u.alias.toUpperCase()}
                  </code>
                </TableCell>
                <TableCell>{u.location}</TableCell>
                <TableCell>
                  <Badge variant={u.isPublic ? "default" : "secondary"}>
                    {u.isPublic ? "Public" : "Private"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{u.courseCount}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/admin/universities/${u.varsityId}/courses`}>
                        Courses
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/admin/universities/${u.varsityId}`}>Edit</Link>
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setConfirmId(u.varsityId)}
                    >
                      Remove
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!confirmId} onOpenChange={() => setConfirmId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove university?</DialogTitle>
            <DialogDescription>
              This will hide the university and all its courses and faculties from
              learners. This action can be reversed from the database.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={softDelete.isPending}
              onClick={() => confirmId && softDelete.mutate({ varsityId: confirmId })}
            >
              {softDelete.isPending ? "Removing…" : "Remove"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
