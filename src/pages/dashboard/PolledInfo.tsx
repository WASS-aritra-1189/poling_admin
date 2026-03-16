import { Activity, BadgeCheck, Vote } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PageHero from "@/components/dashboard/PageHero";

const data = [
  { booth: "Booth 01", total: 312, polled: 280, percentage: 89.7, status: "High" },
  { booth: "Booth 02", total: 285, polled: 180, percentage: 63.2, status: "Medium" },
  { booth: "Booth 03", total: 340, polled: 310, percentage: 91.2, status: "High" },
  { booth: "Booth 04", total: 198, polled: 100, percentage: 50.5, status: "Low" },
  { booth: "Booth 05", total: 276, polled: 230, percentage: 83.3, status: "High" },
];

const PolledInfo = () => (
  <div className="space-y-6">
    <PageHero
      eyebrow="Booth statistics"
      title="Polled Info"
      description="Polling information by booth with a more readable turnout snapshot for fast decision making."
      stats={[
        { label: "Votes polled", value: "1,100", icon: <Vote className="h-4 w-4" />, note: "Current visible sample" },
        { label: "Best booth", value: "91.2%", icon: <BadgeCheck className="h-4 w-4" />, note: "Booth 03 leading" },
        { label: "Turnout pulse", value: "75.6%", icon: <Activity className="h-4 w-4" />, note: "Average in listed set" },
      ]}
    />

    <Card className="panel-surface border-0">
      <CardContent className="p-3 md:p-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Booth</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Polled</TableHead>
              <TableHead className="text-right">%</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((d) => (
              <TableRow key={d.booth}>
                <TableCell className="font-semibold">{d.booth}</TableCell>
                <TableCell className="text-right font-medium">{d.total}</TableCell>
                <TableCell className="text-right font-medium">{d.polled}</TableCell>
                <TableCell className="text-right font-semibold text-primary">{d.percentage}%</TableCell>
                <TableCell className="text-right">
                  <Badge variant={d.status === "High" ? "default" : d.status === "Medium" ? "secondary" : "destructive"}>
                    {d.status}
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

export default PolledInfo;
