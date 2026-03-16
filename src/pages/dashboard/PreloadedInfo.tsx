import { Database, FolderInput, ShieldCheck } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PageHero from "@/components/dashboard/PageHero";

const data = [
  { booth: "Booth 01", preloaded: 312, verified: 305, pending: 7 },
  { booth: "Booth 02", preloaded: 285, verified: 270, pending: 15 },
  { booth: "Booth 03", preloaded: 340, verified: 338, pending: 2 },
  { booth: "Booth 04", preloaded: 198, verified: 190, pending: 8 },
  { booth: "Booth 05", preloaded: 276, verified: 270, pending: 6 },
];

const PreloadedInfo = () => (
  <div className="space-y-6">
    <PageHero
      eyebrow="Booth statistics"
      title="Preloaded Info"
      description="Preloaded voter records and verification progress across booths in a cleaner operational view."
      stats={[
        { label: "Records loaded", value: "1,411", icon: <Database className="h-4 w-4" />, note: "Prepared for field use" },
        { label: "Verified", value: "1,373", icon: <ShieldCheck className="h-4 w-4" />, note: "Cross-checked entries" },
        { label: "Pending", value: "38", icon: <FolderInput className="h-4 w-4" />, note: "Needs manual review" },
      ]}
    />

    <Card className="panel-surface border-0">
      <CardContent className="p-3 md:p-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Booth</TableHead>
              <TableHead className="text-right">Preloaded</TableHead>
              <TableHead className="text-right">Verified</TableHead>
              <TableHead className="text-right">Pending</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((d) => (
              <TableRow key={d.booth}>
                <TableCell className="font-semibold">{d.booth}</TableCell>
                <TableCell className="text-right font-medium">{d.preloaded}</TableCell>
                <TableCell className="text-right font-medium text-success">{d.verified}</TableCell>
                <TableCell className="text-right font-medium">{d.pending}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
);

export default PreloadedInfo;
