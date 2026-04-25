"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/trpc/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type Faculty = { facultyId: string; name: string };

export default function FacultyManagerClient({
  varsityId,
  initialFaculties,
}: {
  varsityId: string;
  initialFaculties: Faculty[];
}) {
  const router = useRouter();
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const create = api.adminFaculties.create.useMutation({
    onSuccess: () => {
      toast.success("Faculty added");
      setNewName("");
      router.refresh();
    },
    onError: () => toast.error("Failed to add faculty"),
  });

  const update = api.adminFaculties.update.useMutation({
    onSuccess: () => {
      toast.success("Faculty updated");
      setEditingId(null);
      router.refresh();
    },
    onError: () => toast.error("Failed to update faculty"),
  });

  const softDelete = api.adminFaculties.softDelete.useMutation({
    onSuccess: () => {
      toast.success("Faculty removed");
      router.refresh();
    },
    onError: () => toast.error("Failed to remove faculty"),
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {initialFaculties.map((f) =>
          editingId === f.facultyId ? (
            <form
              key={f.facultyId}
              className="flex items-center gap-1"
              onSubmit={(e) => {
                e.preventDefault();
                if (editName.trim()) update.mutate({ facultyId: f.facultyId, name: editName.trim() });
              }}
            >
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="h-7 w-40 text-sm"
                autoFocus
              />
              <Button type="submit" size="sm" className="h-7 px-2 text-xs" disabled={update.isPending}>
                Save
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-xs"
                onClick={() => setEditingId(null)}
              >
                Cancel
              </Button>
            </form>
          ) : (
            <div key={f.facultyId} className="group flex items-center gap-1">
              <Badge variant="secondary" className="text-sm">
                {f.name}
              </Badge>
              <button
                className="text-muted-foreground hover:text-foreground hidden text-xs group-hover:inline"
                onClick={() => {
                  setEditingId(f.facultyId);
                  setEditName(f.name);
                }}
              >
                edit
              </button>
              <button
                className="text-destructive hidden text-xs group-hover:inline"
                onClick={() => softDelete.mutate({ facultyId: f.facultyId })}
              >
                ×
              </button>
            </div>
          ),
        )}
      </div>

      <form
        className="flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (newName.trim()) create.mutate({ name: newName.trim(), varsityId });
        }}
      >
        <Input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New faculty name…"
          className="h-8 w-56 text-sm"
        />
        <Button type="submit" size="sm" className="h-8" disabled={create.isPending || !newName.trim()}>
          Add
        </Button>
      </form>
    </div>
  );
}
