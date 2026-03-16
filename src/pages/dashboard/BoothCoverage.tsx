import { Activity, Building2, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PageHero from "@/components/dashboard/PageHero";

const boothData = [
  { id: 1, name: "Booth 01 - Govt School", total: 312, covered: 280, percentage: 89.7 },
  { id: 2, name: "Booth 02 - Community Hall", total: 285, covered: 210, percentage: 73.7 },
  { id: 3, name: "Booth 03 - Panchayat Office", total: 340, covered: 320, percentage: 94.1 },
  { id: 4, name: "Booth 04 - Temple Ground", total: 198, covered: 150, percentage: 75.8 },
  { id: 5, name: "Booth 05 - Primary School", total: 276, covered: 250, percentage: 90.6 },
];

const BoothCoverage = () => (
  <div className="space-y-6">
    <PageHero
      eyebrow="Booth statistics"
      title="Coverage Statistics"
      description="Booth-wise voter coverage with quick status reading for field teams and polling coordination."
      stats={[
        { label: "Total booths", value: "48", icon: <Building2 className="h-4 w-4" />, note: "Tracked in AC-10" },
        { label: "Covered voters", value: "1,210", icon: <Users className="h-4 w-4" />, note: "Current visible sample" },
        { label: "Average coverage", value: "84.8%", icon: <Activity className="h-4 w-4" />, note: "Healthy field pace" },
      ]}
    />

    <Card className="panel-surface border-0">
      <CardContent className="p-3 md:p-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Booth</TableHead>
              <TableHead className="text-right">Total Voters</TableHead>
              <TableHead className="text-right">Covered</TableHead>
              <TableHead className="text-right">Coverage %</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {boothData.map((b) => (
              <TableRow key={b.id}>
                <TableCell>
                  <div>
                    <p className="font-semibold text-foreground">{b.name}</p>
                    <p className="text-xs text-muted-foreground">Constituency AC-10</p>
                  </div>
                </TableCell>
                <TableCell className="text-right font-medium">{b.total}</TableCell>
                <TableCell className="text-right font-medium">{b.covered}</TableCell>
                <TableCell className="text-right font-semibold text-primary">{b.percentage}%</TableCell>
                <TableCell className="text-right">
                  <Badge variant={b.percentage > 85 ? "default" : b.percentage > 70 ? "secondary" : "destructive"}>
                    {b.percentage > 85 ? "Good" : b.percentage > 70 ? "Moderate" : "Low"}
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

export default BoothCoverage;
