"use client";

import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  LogOut,
  HelpCircle,
  SlidersHorizontal,
  Sparkles,
  Receipt,
  Trash2,
  UserPen,
} from "lucide-react";
import { ModeToggle } from "./mode-toggle";
import { Badge } from "@/components/ui/badge";
import { api } from "@/trpc/react";

export default function UserMenu() {
  const router = useRouter();
  const session = useSession();

  // Edit profile dialog
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  // Delete dialog
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [confirmEmail, setConfirmEmail] = useState("");

  const updateProfile = api.auth.updateProfile.useMutation({
    onSuccess: async () => {
      await session.update({ name: editName });
      toast.success("Name updated.");
    },
    onError: () => toast.error("Failed to update name. Please try again."),
  });

  const updateEmail = api.auth.updateEmail.useMutation({
    onSuccess: async () => {
      await session.update({ email: editEmail });
      toast.success("Email updated.");
    },
    onError: (err) => toast.error(err.message),
  });

  const updatePassword = api.auth.updatePassword.useMutation({
    onSuccess: () => {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      toast.success("Password updated.");
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteAccount = api.auth.deleteAccount.useMutation({
    onSuccess: async () => {
      await signOut({ callbackUrl: "/" });
    },
    onError: () => {
      toast.error("Failed to delete account. Please try again.");
    },
  });

  if (!session) return null;
  const user = session.data?.user;
  if (!user) return null;

  const getInitials = () => {
    if (user.name) {
      return user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .substring(0, 2);
    }
    return user.email?.substring(0, 2).toUpperCase() ?? "U";
  };

  const openEditProfile = () => {
    setEditName(user.name ?? "");
    setEditEmail(user.email ?? "");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    setEditProfileOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (confirmEmail !== user.email) {
      toast.error("Email does not match. Please try again.");
      return;
    }
    deleteAccount.mutate();
  };

  const handlePasswordSave = () => {
    if (newPassword !== confirmNewPassword) {
      toast.error("New passwords don't match.");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    updatePassword.mutate({ currentPassword, newPassword });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className="focus:outline-none">
          <Avatar className="h-9 w-9 cursor-pointer transition-opacity hover:opacity-80">
            <AvatarImage src={user.image ?? ""} alt={user.name ?? "User"} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {getInitials()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="mt-2 w-56">
          <DropdownMenuLabel>
            <div className="flex flex-col space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium leading-none">
                  {user.name ?? "User"}
                </p>
                {user.plan === "premium" ? (
                  <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-900/40 dark:text-amber-400">
                    <Sparkles className="mr-1 size-2.5" />
                    Premium
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="text-xs">
                    Free
                  </Badge>
                )}
              </div>
              <p className="text-xs leading-none text-muted-foreground">
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="flex cursor-pointer items-center gap-2"
            onSelect={(e) => {
              e.preventDefault();
              openEditProfile();
            }}
          >
            <UserPen className="h-4 w-4" />
            <span>Edit profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="flex cursor-pointer items-center gap-2"
            onClick={() => router.push("/preferences")}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Preferences</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <ModeToggle />
          </DropdownMenuItem>
          <DropdownMenuItem
            className="flex cursor-pointer items-center gap-2"
            onClick={() => router.push("/billing")}
          >
            <Receipt className="h-4 w-4" />
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="flex cursor-pointer items-center gap-2"
            onClick={() => router.push("/help")}
          >
            <HelpCircle className="h-4 w-4" />
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="flex cursor-pointer items-center gap-2 text-red-600 focus:text-red-600"
            onSelect={(e) => {
              e.preventDefault();
              setDeleteDialogOpen(true);
            }}
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete account</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="flex cursor-pointer items-center gap-2"
            onClick={async () => await signOut({ callbackUrl: "/" })}
          >
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Edit Profile Dialog */}
      <Dialog open={editProfileOpen} onOpenChange={setEditProfileOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Update your name, email address, or password.
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="name" className="mt-2">
            <TabsList className="w-full">
              <TabsTrigger value="name" className="flex-1">Name</TabsTrigger>
              <TabsTrigger value="email" className="flex-1">Email</TabsTrigger>
              <TabsTrigger value="password" className="flex-1">Password</TabsTrigger>
            </TabsList>

            {/* Name tab */}
            <TabsContent value="name" className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Display name</Label>
                <Input
                  id="edit-name"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    editName.trim() &&
                    updateProfile.mutate({ name: editName.trim() })
                  }
                  placeholder="Your name"
                />
              </div>
              <Button
                className="w-full"
                disabled={!editName.trim() || updateProfile.isPending}
                onClick={() => updateProfile.mutate({ name: editName.trim() })}
              >
                {updateProfile.isPending ? "Saving…" : "Save name"}
              </Button>
            </TabsContent>

            {/* Email tab */}
            <TabsContent value="email" className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="edit-email">Email address</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    editEmail.trim() &&
                    updateEmail.mutate({ email: editEmail.trim() })
                  }
                  placeholder="you@example.com"
                />
              </div>
              <Button
                className="w-full"
                disabled={
                  !editEmail.trim() ||
                  editEmail === user.email ||
                  updateEmail.isPending
                }
                onClick={() =>
                  updateEmail.mutate({ email: editEmail.trim() })
                }
              >
                {updateEmail.isPending ? "Saving…" : "Save email"}
              </Button>
            </TabsContent>

            {/* Password tab */}
            <TabsContent value="password" className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current password</Label>
                <Input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-new-password">
                  Confirm new password
                </Label>
                <Input
                  id="confirm-new-password"
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handlePasswordSave()}
                  placeholder="••••••••"
                />
              </div>
              <Button
                className="w-full"
                disabled={
                  !currentPassword ||
                  !newPassword ||
                  !confirmNewPassword ||
                  updatePassword.isPending
                }
                onClick={handlePasswordSave}
              >
                {updatePassword.isPending ? "Saving…" : "Save password"}
              </Button>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setEditProfileOpen(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Account Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onOpenChange={(open) => {
          setDeleteDialogOpen(open);
          if (!open) setConfirmEmail("");
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete your account</DialogTitle>
            <DialogDescription>
              This will permanently remove your personal information. Your
              academic records and subscription history are retained for audit
              purposes but will no longer be linked to your identity.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-2">
            <p className="text-sm text-muted-foreground">
              Type{" "}
              <span className="font-medium text-foreground">{user.email}</span>{" "}
              to confirm.
            </p>
            <Input
              placeholder="Enter your email"
              value={confirmEmail}
              onChange={(e) => setConfirmEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleDeleteConfirm()}
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDeleteDialogOpen(false);
                setConfirmEmail("");
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={confirmEmail !== user.email || deleteAccount.isPending}
              onClick={handleDeleteConfirm}
            >
              {deleteAccount.isPending ? "Deleting…" : "Delete account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
