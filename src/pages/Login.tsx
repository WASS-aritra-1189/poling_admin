import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, RefreshCw, Eye, EyeOff, LockKeyhole, Sparkles, Sun, Moon } from "lucide-react";
import { toast } from "sonner";

const generateCaptcha = () => {
  const a = Math.floor(Math.random() * 20) + 1;
  const b = Math.floor(Math.random() * 20) + 1;
  const ops = ["+", "-"] as const;
  const op = ops[Math.floor(Math.random() * ops.length)];
  const answer = op === "+" ? a + b : a - b;
  return { question: `${a} ${op} ${b} = ?`, answer };
};

const Login = () => {
  const { signIn, user, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate("/dashboard");
  }, [user, loading, navigate]);

  const refreshCaptcha = useCallback(() => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (parseInt(captchaInput) !== captcha.answer) {
      toast.error("Incorrect CAPTCHA answer. Please try again.");
      refreshCaptcha();
      return;
    }

    setSubmitting(true);
    const { error } = await signIn(email.trim(), password);
    setSubmitting(false);

    if (error) {
      toast.error(error);
      refreshCaptcha();
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <button
        onClick={toggleTheme}
        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-card text-muted-foreground hover:text-foreground transition-colors z-10"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.16),transparent_28%),radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.16),transparent_24%)]" />
      <Card className="panel-surface relative w-full max-w-5xl overflow-hidden border-0 bg-card/90">
        <CardContent className="grid p-0 md:grid-cols-[1.1fr_0.9fr]">
          <div className="relative hidden overflow-hidden border-r border-border/70 bg-primary/10 px-8 py-10 text-foreground dark:bg-sidebar-background dark:text-sidebar-foreground md:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.18),transparent_32%),radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.14),transparent_28%)]" />
            <div className="relative flex h-full flex-col justify-between gap-12">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-foreground dark:border-sidebar-border dark:bg-sidebar-accent/70 dark:text-sidebar-foreground">
                  <Sparkles className="h-3.5 w-3.5" />
                  Secure Election Desk
                </div>
                <div className="space-y-4">
                  <h1 className="max-w-md text-4xl font-bold leading-tight text-foreground dark:text-sidebar-foreground">
                    AC-10 command center for booth, voter, and outreach operations.
                  </h1>
                  <p className="max-w-lg text-sm leading-6 text-foreground/70 dark:text-sidebar-foreground/90">
                    Track coverage, review booth intelligence, manage voter slips, and monitor polling progress from one refined admin workspace.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Coverage Live", value: "48 Booths" },
                  { label: "Secure Access", value: "Captcha + Password" },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-border bg-primary/10 p-4 backdrop-blur-sm dark:border-sidebar-border dark:bg-sidebar-accent/60">
                    <p className="text-xs uppercase tracking-[0.22em] text-foreground/60 dark:text-sidebar-foreground/80">{item.label}</p>
                    <p className="mt-2 text-lg font-bold text-foreground dark:text-sidebar-foreground">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative px-5 py-8 sm:px-8 md:px-10 md:py-10">
            <div className="mx-auto max-w-md space-y-6">
              <div className="space-y-4 text-center md:text-left">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-primary text-primary-foreground shadow-[var(--shadow-glow)] md:mx-0">
                  <Shield className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Admin access</p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight">Voting Pool Manager</h2>
                  <p className="mt-2 text-sm text-muted-foreground">Login with your admin ID, password, and the security challenge below.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">Admin ID</Label>
                  <Input
                    id="email"
                    name="email"
                    type="text"
                    inputMode="email"
                    autoComplete="username"
                    placeholder="admin@ac10.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 rounded-2xl bg-background/70"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-12 rounded-2xl bg-background/70 pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Security Check</Label>
                    <div className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                      <LockKeyhole className="h-3 w-3" />
                      Required
                    </div>
                  </div>
                  <div className="rounded-[1.35rem] border border-border bg-muted/70 p-3">
                    <div className="flex items-center gap-3 rounded-2xl bg-background/80 px-4 py-3">
                      <span className="font-mono text-xl font-bold tracking-[0.28em] text-foreground">{captcha.question}</span>
                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        aria-label="Refresh captcha"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </button>
                    </div>
                    <Input
                      type="number"
                      placeholder="Enter answer"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                      required
                      className="mt-3 h-12 rounded-2xl bg-background/80"
                    />
                  </div>
                </div>

                <Button type="submit" className="h-12 w-full rounded-2xl text-base shadow-[var(--shadow-glow)]" size="lg" disabled={submitting}>
                  {submitting ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
