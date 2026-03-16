import { useMemo, useState } from "react";
import { Search, Users, UserRoundSearch, Vote } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PageHero from "@/components/dashboard/PageHero";

const voters = [
  { id: "V001", name: "Rajesh Kumar", age: 45, gender: "M", booth: "Booth 01", status: "Active" },
  { id: "V002", name: "Priya Sharma", age: 32, gender: "F", booth: "Booth 01", status: "Active" },
  { id: "V003", name: "Mohammed Ali", age: 58, gender: "M", booth: "Booth 02", status: "Active" },
  { id: "V004", name: "Lakshmi Devi", age: 67, gender: "F", booth: "Booth 03", status: "Shifted" },
  { id: "V005", name: "Suresh Reddy", age: 40, gender: "M", booth: "Booth 02", status: "Active" },
  { id: "V006", name: "Anita Kumari", age: 29, gender: "F", booth: "Booth 04", status: "New" },
  { id: "V007", name: "Ramesh Verma", age: 52, gender: "M", booth: "Booth 05", status: "Active" },
];

const VoterInformation = () => {
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => voters.filter((v) => v.name.toLowerCase().includes(search.toLowerCase()) || v.id.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Voter records"
        title="Voter Information"
        description="Search and review voter records in a clearer internal table built for quick booth-level checks."
        stats={[
          { label: "Visible records", value: String(filtered.length), icon: <Users className="h-4 w-4" />, note: "Filtered in real time" },
          { label: "Active voters", value: String(voters.filter((v) => v.status === "Active").length), icon: <Vote className="h-4 w-4" />, note: "Ready for operations" },
          { label: "Search mode", value: search ? "Focused" : "Global", icon: <UserRoundSearch className="h-4 w-4" />, note: search ? `Query: ${search}` : "Showing all sample entries" },
        ]}
      />

      <Card className="panel-surface border-0">
        <CardContent className="space-y-4 p-4">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or voter ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12 rounded-2xl bg-background pl-11"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Voter ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Booth</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((v) => (
                <TableRow key={v.id}>
                  <TableCell className="font-mono text-xs font-semibold">{v.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-semibold">{v.name}</p>
                      <p className="text-xs text-muted-foreground">AC-10 verified list</p>
                    </div>
                  </TableCell>
                  <TableCell>{v.age}</TableCell>
                  <TableCell>{v.gender}</TableCell>
                  <TableCell>{v.booth}</TableCell>
                  <TableCell>
                    <Badge variant={v.status === "Active" ? "default" : v.status === "New" ? "secondary" : "destructive"}>
                      {v.status}
                    </Badge>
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

export default VoterInformation;
