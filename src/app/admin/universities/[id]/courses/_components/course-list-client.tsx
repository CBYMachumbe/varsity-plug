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
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Course = {
  courseId: string;
  name: string;
  programType: string;
  qualificationType: string;
  nqfLevel: string;
  yearsOfStudy: number;
  minimumAPS: string;
  faculty: { name: string } | null;
};

export default function CourseListClient({
  varsityId,
  courses,
}: {
  varsityId: string;
  courses: Course[];
}) {
  const router = useRouter();
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const softDelete = api.adminCourses.softDelete.useMutation({
    onSuccess: () => {
      toast.success("Course removed");
      setConfirmId(null);
      router.refresh();
    },
    onError: () => toast.error("Failed to remove course"),
  });

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Faculty</TableHead>
              <TableHead>Program type</TableHead>
              <TableHead>NQF</TableHead>
              <TableHead>Years</TableHead>
              <TableHead className="text-right">Min APS</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courses.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-muted-foreground py-8 text-center">
                  No courses yet. Add one to get started.
                </TableCell>
              </TableRow>
            )}
            {courses.map((c) => (
              <TableRow key={c.courseId}>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell>{c.faculty?.name ?? "—"}</TableCell>
                <TableCell>{c.programType}</TableCell>
                <TableCell>{c.nqfLevel}</TableCell>
                <TableCell>{c.yearsOfStudy}</TableCell>
                <TableCell className="text-right">{c.minimumAPS}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href={`/admin/universities/${varsityId}/courses/${c.courseId}`}
                      >
                        Edit
                      </Link>
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setConfirmId(c.courseId)}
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
            <DialogTitle>Remove course?</DialogTitle>
            <DialogDescription>
              This will hide the course from learners. This action can be reversed
              from the database.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={softDelete.isPending}
              onClick={() => confirmId && softDelete.mutate({ courseId: confirmId })}
            >
              {softDelete.isPending ? "Removing…" : "Remove"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
