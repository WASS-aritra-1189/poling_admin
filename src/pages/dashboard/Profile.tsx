import { Mail, Phone, Shield, User } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/dashboard/PageHero";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Admin account"
        title="Profile"
        description="Manage your internal admin identity and constituency access details from a more premium account panel."
        stats={[
          { label: "Role", value: "Administrator", icon: <Shield className="h-4 w-4" />, note: "Full AC-10 access" },
          { label: "Account email", value: user?.email ?? "-", icon: <Mail className="h-4 w-4" />, note: "Primary sign-in ID" },
        ]}
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
        <Card className="panel-surface border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="h-5 w-5 text-primary" /> Account Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4 rounded-[1.5rem] border border-border/70 bg-muted/40 p-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-primary/10 text-xl font-bold text-primary">
                {user?.email?.charAt(0).toUpperCase() ?? "A"}
              </div>
              <div>
                <p className="text-lg font-semibold">Administrator</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-xs text-muted-foreground"><Mail className="h-3 w-3" /> Email</Label>
                <Input value={user?.email ?? ""} disabled className="h-12 rounded-2xl bg-background" />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-xs text-muted-foreground"><Shield className="h-3 w-3" /> Role</Label>
                <Input value="Admin" disabled className="h-12 rounded-2xl bg-background" />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-1 text-xs text-muted-foreground"><Phone className="h-3 w-3" /> Phone</Label>
                <Input placeholder="Add phone number" className="h-12 rounded-2xl bg-background" />
              </div>
            </div>

            <Button className="h-12 w-full rounded-2xl">Update Profile</Button>
          </CardContent>
        </Card>

        <Card className="panel-surface border-0">
          <CardHeader>
            <CardTitle className="text-lg">Constituency Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              ["Constituency", "AC-10"],
              ["District", "Central District"],
              ["State", "Sample State"],
              ["Total Booths", "48"],
              ["Total Voters", "12,450"],
            ].map(([label, value]) => (
              <div key={label} className="panel-muted flex items-center justify-between p-4 text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-semibold text-foreground">{value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
