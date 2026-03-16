import { ArrowRight, Building2, CheckCircle, Clock, MessageSquareMore, ShieldCheck, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import KpiGrid from "@/components/dashboard/KpiGrid";
import PageHero from "@/components/dashboard/PageHero";

const stats = [
  { label: "Total Voters", value: "12,450", icon: <Users className="h-5 w-5" />, helper: "+2.5% update" },
  { label: "Total Booths", value: "48", icon: <Building2 className="h-5 w-5" />, helper: "All tracked" },
  { label: "Polled", value: "8,320", icon: <CheckCircle className="h-5 w-5" />, helper: "66.8% turnout" },
  { label: "Upcoming", value: "4,130", icon: <Clock className="h-5 w-5" />, helper: "33.2% pending" },
];

const Home = () => (
  <div className="space-y-6">
    <PageHero
      eyebrow="Control room"
      title="Welcome back, Admin"
      description="Assembly Constituency 10 dashboard for coverage, booth performance, voter operations, and outreach from one original command center."
      aside={
        <div className="panel-muted space-y-2 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Today focus</p>
          <p className="text-xl font-semibold">Booth readiness review</p>
          <p className="text-sm text-muted-foreground">Coverage checks, voter slip readiness, and communication health are all live.</p>
        </div>
      }
    />

    <KpiGrid items={stats} />

    <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <Card className="panel-surface border-0">
        <CardHeader>
          <CardTitle className="text-lg">Operations feed</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              ["Booth 12 field data updated", "2m ago"],
              ["150 targeted SMS messages queued", "18m ago"],
              ["46 voter slips generated for Booth 05", "37m ago"],
              ["Coverage report exported by admin", "1h ago"],
            ].map(([item, time]) => (
              <div key={item} className="panel-muted flex items-center gap-3 p-4">
                <div className="h-2.5 w-2.5 rounded-full bg-success" />
                <span className="text-sm font-medium text-foreground">{item}</span>
                <span className="ml-auto text-xs text-muted-foreground">{time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="panel-surface border-0">
        <CardHeader>
          <CardTitle className="text-lg">Quick actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            ["Generate voter slips", <ArrowRight className="h-4 w-4" />],
            ["Send personalized SMS", <MessageSquareMore className="h-4 w-4" />],
            ["Review booth reports", <ShieldCheck className="h-4 w-4" />],
            ["Export coverage data", <ArrowRight className="h-4 w-4" />],
          ].map(([action, icon]) => (
            <button
              key={String(action)}
              className="panel-muted flex w-full items-center justify-between p-4 text-left text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <span>{action}</span>
              <span className="text-primary">{icon}</span>
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  </div>
);

export default Home;
