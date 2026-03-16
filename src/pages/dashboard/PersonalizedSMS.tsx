import { useState } from "react";
import { MessageSquare, Send, Sparkles, UsersRound } from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageHero from "@/components/dashboard/PageHero";

const PersonalizedSMS = () => {
  const [booth, setBooth] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!booth || !message.trim()) {
      toast.error("Please select a booth and enter a message");
      return;
    }

    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    toast.success(`SMS sent to all voters of ${booth}`);
    setMessage("");
  };

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Outreach desk"
        title="Personalized SMS"
        description="Compose targeted booth-wise messaging from a cleaner communication workspace built for high-volume outreach."
        stats={[
          { label: "Message mode", value: "Personalized", icon: <Sparkles className="h-4 w-4" />, note: "Template tokens supported" },
          { label: "Recipient scope", value: booth || "Not selected", icon: <UsersRound className="h-4 w-4" />, note: booth ? "Target booth active" : "Choose booth first" },
          { label: "Delivery state", value: sending ? "Sending" : "Ready", icon: <Send className="h-4 w-4" />, note: sending ? "Dispatch in progress" : "Queue idle" },
        ]}
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
        <Card className="panel-surface border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageSquare className="h-5 w-5 text-primary" /> Compose Message
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Target Booth</Label>
              <Select value={booth} onValueChange={setBooth}>
                <SelectTrigger className="h-12 rounded-2xl bg-background">
                  <SelectValue placeholder="Select booth" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Booth 01">Booth 01</SelectItem>
                  <SelectItem value="Booth 02">Booth 02</SelectItem>
                  <SelectItem value="Booth 03">Booth 03</SelectItem>
                  <SelectItem value="Booth 04">Booth 04</SelectItem>
                  <SelectItem value="Booth 05">Booth 05</SelectItem>
                  <SelectItem value="All Booths">All Booths</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea
                placeholder="Dear {voter_name}, your polling booth is {booth_name}..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={7}
                className="rounded-[1.25rem] bg-background"
              />
              <p className="text-xs text-muted-foreground">Use {"{voter_name}"}, {"{booth_name}"}, and {"{serial_no}"} for personalization.</p>
            </div>

            <Button onClick={handleSend} disabled={sending} className="h-12 w-full gap-2 rounded-2xl">
              <Send className="h-4 w-4" />
              {sending ? "Sending..." : "Send SMS"}
            </Button>
          </CardContent>
        </Card>

        <Card className="panel-surface border-0">
          <CardHeader>
            <CardTitle className="text-lg">Recent message runs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { booth: "Booth 01", count: 312, date: "10 Mar 2026", status: "Delivered" },
              { booth: "All Booths", count: 1250, date: "08 Mar 2026", status: "Delivered" },
              { booth: "Booth 03", count: 340, date: "05 Mar 2026", status: "Delivered" },
            ].map((m, i) => (
              <div key={i} className="panel-muted flex items-center justify-between gap-4 p-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground">{m.booth}</p>
                  <p className="text-xs text-muted-foreground">{m.count} recipients • {m.date}</p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{m.status}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PersonalizedSMS;
