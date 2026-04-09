import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { KeyRound, Mail, MapPin, Phone, Shield, User } from "lucide-react";
import { toast } from "sonner";

import type { AppDispatch, RootState } from "@/store/store";
import { fetchProfileThunk, updateProfileThunk, changePasswordThunk, clearError } from "@/store/profileSlice";

import PageHero from "@/components/dashboard/PageHero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

const Profile = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { profile, loading, actionLoading, error } = useSelector((s: RootState) => s.profile);

  const [form, setForm] = useState({
    firstName: "", lastName: "", phone: "",
    address: "", city: "", state: "", zipCode: "",
  });
  const [pwOpen, setPwOpen] = useState(false);
  const [pwForm, setPwForm] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });

  useEffect(() => {
    dispatch(fetchProfileThunk());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setForm({
        firstName: profile.firstName ?? "",
        lastName: profile.lastName ?? "",
        phone: profile.phone ?? "",
        address: profile.address ?? "",
        city: profile.city ?? "",
        state: profile.state ?? "",
        zipCode: profile.zipCode ?? "",
      });
    }
  }, [profile]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleUpdate = async () => {
    const result = await dispatch(updateProfileThunk(form));
    if (updateProfileThunk.fulfilled.match(result)) {
      const updated = result.payload;
      setForm({
        firstName: updated.firstName ?? "",
        lastName: updated.lastName ?? "",
        phone: updated.phone ?? "",
        address: updated.address ?? "",
        city: updated.city ?? "",
        state: updated.state ?? "",
        zipCode: updated.zipCode ?? "",
      });
      toast.success("Profile updated successfully");
    }
  };

  const handleChangePassword = async () => {
    const result = await dispatch(changePasswordThunk(pwForm));
    if (changePasswordThunk.fulfilled.match(result)) {
      toast.success("Password changed successfully");
      setPwOpen(false);
      setPwForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
    }
  };

  const displayName = [profile?.firstName, profile?.lastName].filter(Boolean).join(" ") || profile?.loginId || "Admin";

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Admin account"
        title="Profile"
        description="Manage your admin identity and access details."
        stats={[
          { label: "Role", value: profile?.roles ?? "—", icon: <Shield className="h-4 w-4" />, note: "Full AC-10 access" },
          { label: "Login ID", value: profile?.loginId ?? "—", icon: <User className="h-4 w-4" />, note: "Primary sign-in ID" },
          { label: "Status", value: profile?.status ?? "—", icon: <Shield className="h-4 w-4" />, note: "Account status" },
        ]}
      />

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
          {/* Account Details */}
          <Card className="panel-surface border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="h-5 w-5 text-primary" /> Account Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-muted/40 p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-xl font-bold text-primary">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold">{displayName}</p>
                  <p className="text-sm text-muted-foreground">{profile?.email ?? profile?.loginId}</p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label className="flex items-center gap-1 text-xs text-muted-foreground"><User className="h-3 w-3" /> First Name</Label>
                  <Input value={form.firstName} onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))} className="h-10 rounded-xl bg-background" />
                </div>
                <div className="space-y-1">
                  <Label className="flex items-center gap-1 text-xs text-muted-foreground"><User className="h-3 w-3" /> Last Name</Label>
                  <Input value={form.lastName} onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))} className="h-10 rounded-xl bg-background" />
                </div>
                <div className="space-y-1">
                  <Label className="flex items-center gap-1 text-xs text-muted-foreground"><Mail className="h-3 w-3" /> Email</Label>
                  <Input value={profile?.email ?? ""} disabled className="h-10 rounded-xl bg-background" />
                </div>
                <div className="space-y-1">
                  <Label className="flex items-center gap-1 text-xs text-muted-foreground"><Phone className="h-3 w-3" /> Phone</Label>
                  <Input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className="h-10 rounded-xl bg-background" placeholder="Add phone number" />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <Label className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> Address</Label>
                  <Input value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} className="h-10 rounded-xl bg-background" placeholder="Street address" />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">City</Label>
                  <Input value={form.city} onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} className="h-10 rounded-xl bg-background" />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">State</Label>
                  <Input value={form.state} onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))} className="h-10 rounded-xl bg-background" />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Zip Code</Label>
                  <Input value={form.zipCode} onChange={(e) => setForm((p) => ({ ...p, zipCode: e.target.value }))} className="h-10 rounded-xl bg-background" />
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <Button onClick={handleUpdate} disabled={actionLoading} className="flex-1 rounded-xl">
                  {actionLoading ? "Saving..." : "Update Profile"}
                </Button>
                <Button variant="outline" onClick={() => setPwOpen(true)} className="gap-2 rounded-xl">
                  <KeyRound className="h-4 w-4" /> Change Password
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Constituency Info */}
          <Card className="panel-surface border-0">
            <CardHeader>
              <CardTitle className="text-lg">Constituency Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                ["Constituency", "AC-10"],
                ["District", "Central District"],
                ["State", "Sample State"],
                ["Total Booths", "48"],
                ["Total Voters", "12,450"],
              ].map(([label, value]) => (
                <div key={label} className="panel-muted flex items-center justify-between p-3 text-sm">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-semibold text-foreground">{value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Change Password Dialog */}
      <Dialog open={pwOpen} onOpenChange={setPwOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>Change Password</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            {(["oldPassword", "newPassword", "confirmPassword"] as const).map((field) => (
              <div key={field} className="space-y-1">
                <Label className="text-xs capitalize">{field.replace(/([A-Z])/g, " $1")}</Label>
                <Input
                  type="password"
                  value={pwForm[field]}
                  onChange={(e) => setPwForm((p) => ({ ...p, [field]: e.target.value }))}
                  className="h-10 rounded-xl"
                />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPwOpen(false)}>Cancel</Button>
            <Button onClick={handleChangePassword} disabled={actionLoading}>
              {actionLoading ? "Changing..." : "Change Password"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Profile;
