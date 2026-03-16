import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BadgeIndianRupee, Landmark, TrendingUp } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PageHero from "@/components/dashboard/PageHero";

const chartData = [
  { booth: "B-01", partyA: 180, partyB: 120, partyC: 50 },
  { booth: "B-02", partyA: 140, partyB: 150, partyC: 40 },
  { booth: "B-03", partyA: 200, partyB: 100, partyC: 60 },
  { booth: "B-04", partyA: 90, partyB: 100, partyC: 30 },
  { booth: "B-05", partyA: 170, partyB: 130, partyC: 45 },
];

const summary = [
  { party: "Party A", votes: 780, percentage: 47.3, seats: "Leading" },
  { party: "Party B", votes: 600, percentage: 36.4, seats: "Trailing" },
  { party: "Party C", votes: 225, percentage: 13.6, seats: "Third" },
  { party: "NOTA", votes: 44, percentage: 2.7, seats: "-" },
];

const ResultAnalysis = () => (
  <div className="space-y-6">
    <PageHero
      eyebrow="Election analytics"
      title="Result Analysis"
      description="Compare booth-wise result patterns and summary positions from a more editorial, easier-to-scan results panel."
      stats={[
        { label: "Leading bloc", value: "Party A", icon: <TrendingUp className="h-4 w-4" />, note: "47.3% vote share" },
        { label: "Total counted", value: "1,649", icon: <BadgeIndianRupee className="h-4 w-4" />, note: "Across sample booths" },
        { label: "Booths compared", value: "5", icon: <Landmark className="h-4 w-4" />, note: "Result comparison active" },
      ]}
    />

    <Card className="panel-surface border-0">
      <CardHeader>
        <CardTitle className="text-lg">Booth-wise Result Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barGap={10}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="booth" axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Legend />
              <Bar dataKey="partyA" fill="hsl(var(--primary))" name="Party A" radius={[10, 10, 0, 0]} />
              <Bar dataKey="partyB" fill="hsl(var(--destructive))" name="Party B" radius={[10, 10, 0, 0]} />
              <Bar dataKey="partyC" fill="hsl(var(--accent))" name="Party C" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>

    <Card className="panel-surface border-0">
      <CardHeader>
        <CardTitle className="text-lg">Summary</CardTitle>
      </CardHeader>
      <CardContent className="p-3 md:p-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Party</TableHead>
              <TableHead className="text-right">Votes</TableHead>
              <TableHead className="text-right">%</TableHead>
              <TableHead className="text-right">Position</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {summary.map((s) => (
              <TableRow key={s.party}>
                <TableCell className="font-semibold">{s.party}</TableCell>
                <TableCell className="text-right">{s.votes}</TableCell>
                <TableCell className="text-right text-primary">{s.percentage}%</TableCell>
                <TableCell className="text-right font-medium">{s.seats}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
);

export default ResultAnalysis;
