import { useState, useMemo } from "react";
import { Search, Shield, UserCog, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PageHero from "@/components/dashboard/PageHero";

const users = [
  { id: "U001", name: "Arjun Mehta", email: "arjun.mehta@ac10.gov.in", role: "Admin", booth: "All Booths", lastLogin: "Today, 09:14", status: "Active" },
  { id: "U002", name: "Kavitha Nair", email: "kavitha.nair@ac10.gov.in", role: "Operator", booth: "Booth 01", lastLogin: "Today, 08:52", status: "Active" },
  { id: "U003", name: "Ravi Shankar", email: "ravi.shankar@ac10.gov.in", role: "Operator", booth: "Booth 02", lastLogin: "Yesterday", status: "Active" },
  { id: "U004", name: "Sunita Rao", email: "sunita.rao@ac10.gov.in", role: "Viewer", booth: "Booth 03", lastLogin: "2 days ago", status: "Inactive" },
  { id: "U005", name: "Deepak Pillai", email: "deepak.pillai@ac10.gov.in", role: "Operator", booth: "Booth 04", lastLogin: "Today, 10:30", status: "Active" },
  { id: "U006", name: "Meera Iyer", email: "meera.iyer@ac10.gov.in", role: "Viewer", booth: "Booth 05", lastLogin: "3 days ago", status: "Inactive" },
  { id: "U007", name: "Suresh Babu", email: "suresh.babu@ac10.gov.in", role: "Operator", booth: "Booth 01", lastLogin: "Today, 07:45", status: "Active" },
];

const roleVariant: Record<string, "default" | "secondary" | "destructive"> = {
  Admin: "default",
  Operator: "secondary",
  Viewer: "destructive",
};

const UsersPage = () => {
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  );

  const activeCount = users.filter((u) => u.status === "Active").length;

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Usage statistics"
        title="Users"
        description="All registered users with their roles, assigned booths, and last login activity."
        stats={[
          { label: "Total users", value: String(users.length), icon: <Users className="h-4 w-4" />, note: "Registered in system" },
          { label: "Active now", value: String(activeCount), icon: <UserCog className="h-4 w-4" />, note: "Logged in recently" },
          { label: "Admins", value: String(users.filter((u) => u.role === "Admin").length), icon: <Shield className="h-4 w-4" />, note: "Full access accounts" },
        ]}
      />

      <Card className="panel-surface border-0">
        <CardContent className="space-y-4 p-4">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, email or role"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12 rounded-2xl bg-background pl-11"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Assigned Booth</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-mono text-xs font-semibold">{u.id}</TableCell>
                  <TableCell className="font-semibold">{u.name}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{u.email}</TableCell>
                  <TableCell>
                    <Badge variant={roleVariant[u.role]}>{u.role}</Badge>
                  </TableCell>
                  <TableCell>{u.booth}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{u.lastLogin}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${u.status === "Active" ? "bg-green-500/10 text-green-600 dark:text-green-400" : "bg-muted text-muted-foreground"}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${u.status === "Active" ? "bg-green-500" : "bg-muted-foreground"}`} />
                      {u.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default UsersPage;
