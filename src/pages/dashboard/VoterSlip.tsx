import { useState } from "react";
import { FileText, Printer, ScanSearch, ShieldCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import PageHero from "@/components/dashboard/PageHero";

const VoterSlip = () => {
  const [voterId, setVoterId] = useState("");
  const [slip, setSlip] = useState<null | {
    name: string;
    id: string;
    booth: string;
    serialNo: string;
    address: string;
  }>(null);

  const generateSlip = () => {
    if (!voterId.trim()) return;
    setSlip({
      id: voterId.toUpperCase(),
      name: "Rajesh Kumar",
      booth: "Booth 01 - Govt Primary School",
      serialNo: "142",
      address: "Ward No. 5, Main Road, AC-10",
    });
  };

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Distribution desk"
        title="Voter Slip"
        description="Generate clean voter slip previews quickly for distribution teams and booth agents."
        stats={[
          { label: "Slip mode", value: "Ready", icon: <FileText className="h-4 w-4" />, note: "Instant preview after ID entry" },
          { label: "Lookup input", value: "Manual", icon: <ScanSearch className="h-4 w-4" />, note: "Search by voter ID" },
          { label: "Print state", value: slip ? "Available" : "Waiting", icon: <ShieldCheck className="h-4 w-4" />, note: slip ? "Slip preview loaded" : "Generate first" },
        ]}
      />

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="panel-surface border-0">
          <CardHeader>
            <CardTitle className="text-lg">Generate slip</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="voterId">Enter voter ID</Label>
              <div className="flex gap-2">
                <Input
                  id="voterId"
                  placeholder="e.g. V001"
                  value={voterId}
                  onChange={(e) => setVoterId(e.target.value)}
                  className="h-12 rounded-2xl bg-background"
                />
                <Button onClick={generateSlip} className="h-12 rounded-2xl px-5">Generate</Button>
              </div>
            </div>
            <div className="panel-muted p-4 text-sm text-muted-foreground">
              Use the voter ID to fetch a clean printable slip preview for booth handover and doorstep distribution.
            </div>
          </CardContent>
        </Card>

        <Card className="panel-surface border-0">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <FileText className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Slip preview</CardTitle>
          </CardHeader>
          <CardContent>
            {slip ? (
              <div className="space-y-4">
                <div className="rounded-[1.75rem] border border-dashed border-border bg-muted/35 p-5">
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-primary">Election copy</p>
                      <h2 className="mt-2 text-xl font-semibold">Election Commission of India</h2>
                    </div>
                    <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                      <Printer className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                    <div className="panel-muted p-3"><span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Voter ID</span><p className="mt-2 font-semibold">{slip.id}</p></div>
                    <div className="panel-muted p-3"><span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Serial No</span><p className="mt-2 font-semibold">{slip.serialNo}</p></div>
                    <div className="panel-muted p-3"><span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Name</span><p className="mt-2 font-semibold">{slip.name}</p></div>
                    <div className="panel-muted p-3"><span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Booth</span><p className="mt-2 font-semibold">{slip.booth}</p></div>
                    <div className="panel-muted p-3 sm:col-span-2"><span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Address</span><p className="mt-2 font-semibold">{slip.address}</p></div>
                  </div>
                </div>
                <Button variant="outline" className="h-12 w-full gap-2 rounded-2xl">
                  <Printer className="h-4 w-4" /> Print Slip
                </Button>
              </div>
            ) : (
              <div className="panel-muted flex min-h-[280px] items-center justify-center p-6 text-center text-sm text-muted-foreground">
                Enter a voter ID to generate the slip preview.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VoterSlip;
