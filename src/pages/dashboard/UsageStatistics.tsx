import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Clock3, FileBarChart, LogIn, MessageSquareText } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import KpiGrid from "@/components/dashboard/KpiGrid";
import PageHero from "@/components/dashboard/PageHero";

const pieData = [
  { name: "SMS Sent", value: 3200, fill: "hsl(var(--primary))" },
  { name: "Slips Generated", value: 1800, fill: "hsl(var(--success))" },
  { name: "Reports Viewed", value: 950, fill: "hsl(var(--accent))" },
  { name: "Data Exports", value: 420, fill: "hsl(var(--muted-foreground))" },
];

const usageMetrics = [
  { label: "Total Logins", value: "342", icon: <LogIn className="h-5 w-5" />, helper: "Steady admin usage" },
  { label: "SMS Credits Used", value: "3,200 / 5,000", icon: <MessageSquareText className="h-5 w-5" />, helper: "64% allocation used" },
  { label: "Reports Generated", value: "156", icon: <FileBarChart className="h-5 w-5" />, helper: "Export and review mix" },
  { label: "Avg Session Time", value: "12m 30s", icon: <Clock3 className="h-5 w-5" />, helper: "Healthy engagement" },
];

const UsageStatistics = () => (
  <div className="space-y-6">
    <PageHero
      eyebrow="System analytics"
      title="Usage Statistics"
      description="Platform activity and operator patterns presented in a tighter, more useful admin analytics layout."
    />

    <KpiGrid items={usageMetrics} />

    <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
      <Card className="panel-surface border-0">
        <CardHeader>
          <CardTitle className="text-lg">Usage Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={122} innerRadius={72} dataKey="value" paddingAngle={4}>
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="panel-surface border-0">
        <CardHeader>
          <CardTitle className="text-lg">Activity notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            ["Peak login window", "09:00–11:00", "Strong morning coordination"],
            ["Most used tool", "SMS composer", "Outreach remains highest action"],
            ["Export behavior", "156 reports", "Heavy reporting before polling"],
            ["Operator rhythm", "12m avg", "Sessions are task-focused"],
          ].map(([label, value, note]) => (
            <div key={label} className="panel-muted p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
              <p className="mt-2 text-lg font-semibold">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{note}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </div>
);

export default UsageStatistics;
