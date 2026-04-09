import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/hooks/useTheme";
import { store } from "@/store/store";
import { useAuth } from "@/hooks/useAuth";
import Login from "./pages/Login";
import DashboardLayout from "./components/DashboardLayout";
import Home from "./pages/dashboard/Home";
import BoothCoverage from "./pages/dashboard/BoothCoverage";
import BoothGraph from "./pages/dashboard/BoothGraph";
import PreloadedInfo from "./pages/dashboard/PreloadedInfo";
import PolledInfo from "./pages/dashboard/PolledInfo";
import UsageStatistics from "./pages/dashboard/UsageStatistics";
import VoterInformation from "./pages/dashboard/VoterInformation";
import UpcomingVoters from "./pages/dashboard/UpcomingVoters";
import ResultAnalysis from "./pages/dashboard/ResultAnalysis";
import VoterSlip from "./pages/dashboard/VoterSlip";
import PersonalizedSMS from "./pages/dashboard/PersonalizedSMS";
import Profile from "./pages/dashboard/Profile";
import PollingAgents from "./pages/dashboard/PollingAgents";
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

const AppRoutes = () => (
  <BrowserRouter>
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
                <Route path="voter-information" element={<VoterInformation />} />
                <Route path="upcoming-voters" element={<UpcomingVoters />} />
                <Route path="result-analysis" element={<ResultAnalysis />} />
                <Route path="voter-slip" element={<VoterSlip />} />
                <Route path="personalized-sms" element={<PersonalizedSMS />} />
                <Route path="profile" element={<Profile />} />
                <Route path="polling-agents" element={<PollingAgents />} />
              </Routes>
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

const App = () => (
  <Provider store={store}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AppRoutes />
      </TooltipProvider>
    </ThemeProvider>
  </Provider>
);

export default App;
