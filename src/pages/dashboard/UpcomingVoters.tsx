import { CalendarClock, UserPlus, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PageHero from "@/components/dashboard/PageHero";

const upcoming = [
  { id: "V101", name: "Arun Patel", age: 18, booth: "Booth 01", dob: "15-Mar-2008", turnsEligible: "15-Mar-2026" },
  { id: "V102", name: "Sneha Gupta", age: 18, booth: "Booth 02", dob: "22-Apr-2008", turnsEligible: "22-Apr-2026" },
  { id: "V103", name: "Vikram Singh", age: 18, booth: "Booth 03", dob: "10-Jun-2008", turnsEligible: "10-Jun-2026" },
  { id: "V104", name: "Meena Rao", age: 18, booth: "Booth 01", dob: "05-Jul-2008", turnsEligible: "05-Jul-2026" },
  { id: "V105", name: "Deepak Joshi", age: 18, booth: "Booth 04", dob: "18-Aug-2008", turnsEligible: "18-Aug-2026" },
];

const UpcomingVoters = () => (
  <div className="space-y-6">
    <PageHero
      eyebrow="Voter readiness"
      title="Upcoming Voters"
      description="Track citizens turning eligible soon so field teams can plan outreach and enrolment support earlier."
      stats={[
        { label: "Upcoming entries", value: "5", icon: <Users className="h-4 w-4" />, note: "Visible in sample set" },
        { label: "Next eligibility", value: "15 Mar 2026", icon: <CalendarClock className="h-4 w-4" />, note: "Earliest activation" },
        { label: "Enrolment pulse", value: "On track", icon: <UserPlus className="h-4 w-4" />, note: "No immediate delays" },
      ]}
    />

    <Card className="panel-surface border-0">
      <CardContent className="p-3 md:p-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>DOB</TableHead>
              <TableHead>Booth</TableHead>
              <TableHead>Eligible Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {upcoming.map((v) => (
              <TableRow key={v.id}>
                <TableCell className="font-mono text-xs font-semibold">{v.id}</TableCell>
                <TableCell className="font-semibold">{v.name}</TableCell>
                <TableCell>{v.dob}</TableCell>
                <TableCell>{v.booth}</TableCell>
                <TableCell>{v.turnsEligible}</TableCell>
                <TableCell>
                  <Badge variant="secondary">Upcoming</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
);

export default UpcomingVoters;
