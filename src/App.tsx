import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { ThemeProvider } from "@/hooks/useTheme";
import Login from "./pages/Login";
import DashboardLayout from "./components/DashboardLayout";
import Home from "./pages/dashboard/Home";
import BoothCoverage from "./pages/dashboard/BoothCoverage";
import BoothGraph from "./pages/dashboard/BoothGraph";
import PreloadedInfo from "./pages/dashboard/PreloadedInfo";
import PolledInfo from "./pages/dashboard/PolledInfo";
import UsageStatistics from "./pages/dashboard/UsageStatistics";
import UsersPage from "./pages/dashboard/Users";
import VoterInformation from "./pages/dashboard/VoterInformation";
import UpcomingVoters from "./pages/dashboard/UpcomingVoters";
import ResultAnalysis from "./pages/dashboard/ResultAnalysis";
import VoterSlip from "./pages/dashboard/VoterSlip";
import PersonalizedSMS from "./pages/dashboard/PersonalizedSMS";
import Profile from "./pages/dashboard/Profile";
import NotFound from "./pages/NotFound";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
    </div>
  );
  if (!user) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const App = () => (
  <ThemeProvider>
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Routes>
                    <Route index element={<Home />} />
                    <Route path="booth-statistics/coverage" element={<BoothCoverage />} />
                    <Route path="booth-statistics/graph" element={<BoothGraph />} />
                    <Route path="booth-statistics/preloaded" element={<PreloadedInfo />} />
                    <Route path="booth-statistics/polled" element={<PolledInfo />} />
                    <Route path="usage-statistics" element={<UsageStatistics />} />
                    <Route path="usage-statistics/users" element={<UsersPage />} />
                    <Route path="voter-information" element={<VoterInformation />} />
                    <Route path="upcoming-voters" element={<UpcomingVoters />} />
                    <Route path="result-analysis" element={<ResultAnalysis />} />
                    <Route path="voter-slip" element={<VoterSlip />} />
                    <Route path="personalized-sms" element={<PersonalizedSMS />} />
                    <Route path="profile" element={<Profile />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </TooltipProvider>
  </ThemeProvider>
);

export default App;
