"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Ban,
  CreditCard,
  KeyRound,
  LogOut,
  Pencil,
  ShieldCheck,
  Trash2,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFetch } from "@/hooks/use-api";
import { adminApi } from "@/lib/api";
import { formatNaira, formatDateTime, formatDate } from "@/lib/utils";
import type { ApiUser } from "@/lib/api";

export function AdminUserDetailView({ userId }: { userId: number }) {
  const router = useRouter();
  const { data: user, loading, refetch } = useFetch<ApiUser>(`/api/v1/admin/users/${userId}/`);

  const [editOpen, setEditOpen] = React.useState(false);
  const [walletOpen, setWalletOpen] = React.useState(false);
  const [resetPasswordOpen, setResetPasswordOpen] = React.useState(false);
  const [resetPinOpen, setResetPinOpen] = React.useState(false);
  const [suspendOpen, setSuspendOpen] = React.useState(false);
  const [clearLoginsOpen, setClearLoginsOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-40 w-full rounded-2xl" />
        <div className="grid gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="User not found"
          action={
            <Button asChild variant="outline" size="sm">
              <Link href="/dashboard/admin/users">
                <ArrowLeft className="h-4 w-4" />
                Back to users
              </Link>
            </Button>
          }
        />
        <Card className="p-8 text-center text-muted-foreground">
          The requested user could not be found.
        </Card>
      </div>
    );
  }

  const initials = (user.name || user.username || "U")
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleAccessToggle = async (field: "has_atm_access" | "has_web_access" | "has_app_access", value: boolean) => {
    try {
      const token = (await import("@/lib/api")).getClientToken();
      if (!token) throw new Error("Not authenticated");
      await adminApi.updateUserLimits(token, userId, { [field]: value });
      refetch();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to update access";
      toast.error(msg);
    }
  };

  const handleSuspend = async () => {
    try {
      const token = (await import("@/lib/api")).getClientToken();
      if (!token) throw new Error("Not authenticated");
      await adminApi.suspendUser(token, userId);
      toast.success("User suspended");
      setSuspendOpen(false);
      refetch();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to suspend user";
      toast.error(msg);
    }
  };

  const handleClearLogins = async () => {
    try {
      const token = (await import("@/lib/api")).getClientToken();
      if (!token) throw new Error("Not authenticated");
      await adminApi.clearLogins(token, userId);
      toast.success("All sessions cleared");
      setClearLoginsOpen(false);
      refetch();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to clear logins";
      toast.error(msg);
    }
  };

  const handleDelete = async () => {
    try {
      const token = (await import("@/lib/api")).getClientToken();
      if (!token) throw new Error("Not authenticated");
      await adminApi.deleteUser(token, userId);
      toast.success("User deleted");
      setDeleteOpen(false);
      router.push("/dashboard/admin/users");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to delete user";
      toast.error(msg);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={user.name || user.username}
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/admin/users">
              <ArrowLeft className="h-4 w-4" />
              Back to users
            </Link>
          </Button>
        }
      />

      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="text-lg">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-foreground">{user.name || user.username}</h2>
              <Badge variant={user.role === "ADMIN" ? "teal" : "outline"}>
                {user.role === "ADMIN" ? "Admin" : "User"}
              </Badge>
              <Badge variant={user.status === "active" || !user.status ? "success" : "warning"}>
                {user.status || "Active"}
              </Badge>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              {user.email && <span>{user.email}</span>}
              {user.phone && <span>{user.phone}</span>}
              <span>Joined {formatDate(user.date_joined)}</span>
              {user.last_login && <span>Last login {formatDateTime(user.last_login)}</span>}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Balance</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{formatNaira(Number(user.balance))}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Airtime limit</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{formatNaira(Number(user.airtime_limit))}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Payment gateway limit</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{formatNaira(Number(user.payment_gateway_limit))}</p>
        </Card>
      </div>

      <Card className="p-5">
        <h3 className="mb-4 font-semibold text-foreground">Access</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">ATM access</p>
              <p className="text-xs text-muted-foreground">Allow ATM card transactions</p>
            </div>
            <Switch
              checked={user.has_atm_access}
              onCheckedChange={(v) => handleAccessToggle("has_atm_access", v)}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Web access</p>
              <p className="text-xs text-muted-foreground">Allow web platform access</p>
            </div>
            <Switch
              checked={user.has_web_access}
              onCheckedChange={(v) => handleAccessToggle("has_web_access", v)}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">App access</p>
              <p className="text-xs text-muted-foreground">Allow mobile app access</p>
            </div>
            <Switch
              checked={user.has_app_access}
              onCheckedChange={(v) => handleAccessToggle("has_app_access", v)}
            />
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="mb-4 font-semibold text-foreground">Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
            <Pencil className="h-4 w-4" />
            Edit user
          </Button>
          <Button variant="outline" size="sm" onClick={() => setWalletOpen(true)}>
            <Wallet className="h-4 w-4" />
            Adjust wallet
          </Button>
          <Button variant="outline" size="sm" onClick={() => setResetPasswordOpen(true)}>
            <KeyRound className="h-4 w-4" />
            Reset password
          </Button>
          <Button variant="outline" size="sm" onClick={() => setResetPinOpen(true)}>
            <ShieldCheck className="h-4 w-4" />
            Reset PIN
          </Button>
          <Button variant="outline" size="sm" onClick={() => setSuspendOpen(true)}>
            <Ban className="h-4 w-4" />
            Suspend user
          </Button>
          <Button variant="outline" size="sm" onClick={() => setClearLoginsOpen(true)}>
            <LogOut className="h-4 w-4" />
            Clear logins
          </Button>
          <Button variant="destructive" size="sm" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" />
            Delete user
          </Button>
        </div>
      </Card>

      <EditUserDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        user={user}
        onSuccess={refetch}
      />

      <WalletTransactionDialog
        open={walletOpen}
        onOpenChange={setWalletOpen}
        userId={userId}
        onSuccess={refetch}
      />

      <ResetPasswordDialog
        open={resetPasswordOpen}
        onOpenChange={setResetPasswordOpen}
        userId={userId}
      />

      <ResetPinDialog
        open={resetPinOpen}
        onOpenChange={setResetPinOpen}
        userId={userId}
      />

      <SuspendConfirmationDialog
        open={suspendOpen}
        onOpenChange={setSuspendOpen}
        onConfirm={handleSuspend}
        userName={user.name || user.username}
      />

      <ClearLoginsConfirmationDialog
        open={clearLoginsOpen}
        onOpenChange={setClearLoginsOpen}
        onConfirm={handleClearLogins}
        userName={user.name || user.username}
      />

      <DeleteConfirmationDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={handleDelete}
        userName={user.name || user.username}
      />
    </div>
  );
}

function EditUserDialog({
  open,
  onOpenChange,
  user,
  onSuccess,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  user: ApiUser;
  onSuccess: () => void;
}) {
  const [firstName, setFirstName] = React.useState(user.first_name);
  const [lastName, setLastName] = React.useState(user.last_name);
  const [email, setEmail] = React.useState(user.email);
  const [phone, setPhone] = React.useState(user.phone);
  const [role, setRole] = React.useState<string>(user.role);
  const [isActive, setIsActive] = React.useState(user.status === "active" || !user.status);
  const [saving, setSaving] = React.useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setFirstName(user.first_name);
      setLastName(user.last_name);
      setEmail(user.email);
      setPhone(user.phone);
      setRole(user.role);
      setIsActive(user.status === "active" || !user.status);
    }
    onOpenChange(nextOpen);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = (await import("@/lib/api")).getClientToken();
      if (!token) throw new Error("Not authenticated");
      await adminApi.updateUser(token, user.id, {
        first_name: firstName,
        last_name: lastName,
        email,
        phone,
        role,
        is_active: isActive,
      });
      toast.success("User updated");
      onOpenChange(false);
      onSuccess();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to update user";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit user</DialogTitle>
          <DialogDescription>Update profile information and role.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>First name</Label>
            <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Last name</Label>
            <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Phone</Label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USER">User</SelectItem>
                <SelectItem value="ADMIN">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Active</p>
              <p className="text-xs text-muted-foreground">User can log in when active</p>
            </div>
            <Switch checked={isActive} onCheckedChange={setIsActive} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="accent" size="sm" loading={saving} onClick={handleSave}>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function WalletTransactionDialog({
  open,
  onOpenChange,
  userId,
  onSuccess,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  userId: number;
  onSuccess: () => void;
}) {
  const [amount, setAmount] = React.useState("");
  const [action, setAction] = React.useState<"credit" | "debit">("credit");
  const [description, setDescription] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setAmount("");
      setAction("credit");
      setDescription("");
    }
    onOpenChange(nextOpen);
  };

  const handleSubmit = async () => {
    if (!amount || Number(amount) <= 0) {
      toast.error("Enter a valid amount");
      return;
    }
    setSaving(true);
    try {
      const token = (await import("@/lib/api")).getClientToken();
      if (!token) throw new Error("Not authenticated");
      await adminApi.walletTransaction(token, userId, {
        amount,
        action,
        description: description || undefined,
      });
      toast.success(`Wallet ${action === "credit" ? "credited" : "debited"} successfully`);
      onOpenChange(false);
      onSuccess();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Transaction failed";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adjust wallet</DialogTitle>
          <DialogDescription>Credit or debit the user&apos;s wallet balance.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Action</Label>
            <Select value={action} onValueChange={(v) => setAction(v as "credit" | "debit")}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="credit">Credit (add funds)</SelectItem>
                <SelectItem value="debit">Debit (remove funds)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Amount (NGN)</Label>
            <Input
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Description (optional)</Label>
            <Input
              placeholder="e.g. Wallet adjustment"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant={action === "credit" ? "teal" : "destructive"}
            size="sm"
            loading={saving}
            onClick={handleSubmit}
          >
            <CreditCard className="h-4 w-4" />
            {action === "credit" ? "Credit" : "Debit"} wallet
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ResetPasswordDialog({
  open,
  onOpenChange,
  userId,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  userId: number;
}) {
  const [password, setPassword] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setPassword("");
    onOpenChange(nextOpen);
  };

  const handleReset = async () => {
    if (!password || password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    setSaving(true);
    try {
      const token = (await import("@/lib/api")).getClientToken();
      if (!token) throw new Error("Not authenticated");
      const result = await adminApi.resetUserPassword(token, userId, password);
      toast.success("Password reset successfully");
      if (result.new_password) {
        toast.info(`New password: ${result.new_password}`);
      }
      onOpenChange(false);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to reset password";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reset password</DialogTitle>
          <DialogDescription>Set a new password for this user.</DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label>New password</Label>
          <PasswordInput
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="accent" size="sm" loading={saving} onClick={handleReset}>
            <KeyRound className="h-4 w-4" />
            Reset password
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ResetPinDialog({
  open,
  onOpenChange,
  userId,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  userId: number;
}) {
  const [pin, setPin] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setPin("");
    onOpenChange(nextOpen);
  };

  const handleReset = async () => {
    if (!pin || pin.length < 4 || pin.length > 6 || !/^\d+$/.test(pin)) {
      toast.error("PIN must be 4-6 digits");
      return;
    }
    setSaving(true);
    try {
      const token = (await import("@/lib/api")).getClientToken();
      if (!token) throw new Error("Not authenticated");
      await adminApi.resetUserPin(token, userId, pin);
      toast.success("PIN reset successfully");
      onOpenChange(false);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to reset PIN";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reset PIN</DialogTitle>
          <DialogDescription>Set a new 4-6 digit PIN for this user.</DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label>New PIN</Label>
          <Input
            type="password"
            inputMode="numeric"
            maxLength={6}
            placeholder="e.g. 1234"
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="accent" size="sm" loading={saving} onClick={handleReset}>
            <ShieldCheck className="h-4 w-4" />
            Reset PIN
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SuspendConfirmationDialog({
  open,
  onOpenChange,
  onConfirm,
  userName,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onConfirm: () => void;
  userName: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Suspend user</DialogTitle>
          <DialogDescription>
            Are you sure you want to suspend <strong>{userName}</strong>? They will not be able to
            log in until their account is reactivated.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" size="sm" onClick={onConfirm}>
            <Ban className="h-4 w-4" />
            Suspend user
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ClearLoginsConfirmationDialog({
  open,
  onOpenChange,
  onConfirm,
  userName,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onConfirm: () => void;
  userName: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Clear logins</DialogTitle>
          <DialogDescription>
            This will sign <strong>{userName}</strong> out of all active sessions. They will need to
            log in again on all devices.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="accent" size="sm" onClick={onConfirm}>
            <LogOut className="h-4 w-4" />
            Clear all sessions
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DeleteConfirmationDialog({
  open,
  onOpenChange,
  onConfirm,
  userName,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onConfirm: () => void;
  userName: string;
}) {
  const [confirmName, setConfirmName] = React.useState("");

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setConfirmName("");
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete user</DialogTitle>
          <DialogDescription>
            This action is irreversible. All data associated with <strong>{userName}</strong> will
            be permanently deleted.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label>Type the username to confirm</Label>
          <Input
            placeholder={userName}
            value={confirmName}
            onChange={(e) => setConfirmName(e.target.value)}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            size="sm"
            disabled={confirmName !== userName}
            onClick={onConfirm}
          >
            <Trash2 className="h-4 w-4" />
            Delete permanently
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
