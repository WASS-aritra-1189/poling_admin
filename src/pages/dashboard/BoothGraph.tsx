import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BarChart3, Building2, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PageHero from "@/components/dashboard/PageHero";

const data = [
  { booth: "B-01", total: 312, covered: 280 },
  { booth: "B-02", total: 285, covered: 210 },
  { booth: "B-03", total: 340, covered: 320 },
  { booth: "B-04", total: 198, covered: 150 },
  { booth: "B-05", total: 276, covered: 250 },
  { booth: "B-06", total: 310, covered: 290 },
  { booth: "B-07", total: 245, covered: 200 },
  { booth: "B-08", total: 330, covered: 305 },
];

const BoothGraph = () => (
  <div className="space-y-6">
    <PageHero
      eyebrow="Booth statistics"
      title="Coverage Graph"
      description="A sharper visual read on total voters versus field coverage across the most active booths."
      stats={[
        { label: "Booths graphed", value: "8", icon: <Building2 className="h-4 w-4" />, note: "Top monitored booths" },
        { label: "Total voters", value: "2,296", icon: <Users className="h-4 w-4" />, note: "Visible in current chart" },
        { label: "Coverage rate", value: "87.7%", icon: <BarChart3 className="h-4 w-4" />, note: "Average for graphed set" },
      ]}
    />

    <Card className="panel-surface border-0">
      <CardHeader>
        <CardTitle className="text-lg">Booth-wise Coverage Chart</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[420px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={10}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="booth" axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
              <Tooltip cursor={{ fill: "hsl(var(--muted) / 0.35)" }} contentStyle={{ borderRadius: 16, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Legend />
              <Bar dataKey="total" fill="hsl(var(--primary))" name="Total Voters" radius={[10, 10, 0, 0]} />
              <Bar dataKey="covered" fill="hsl(var(--success))" name="Covered" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  </div>
);

export default BoothGraph;
