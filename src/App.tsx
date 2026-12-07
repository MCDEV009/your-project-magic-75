import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense } from "react";
import { CompassLoader, NavigationLoader } from "@/components/common/CompassLoader";
import { AuthProvider } from "@/hooks/useAuth";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import Index from "./pages/Index";
import AIHub from "./pages/AIHub";
import TestEntry from "./pages/TestEntry";
import TestInterface from "./pages/TestInterface";
import Results from "./pages/Results";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import TestEditor from "./pages/TestEditor";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Forbidden from "./pages/Forbidden";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Wallet from "./pages/Wallet";
import LiveJoin from "./pages/live/LiveJoin";
import LiveLobby from "./pages/live/LiveLobby";
import LiveResults from "./pages/live/LiveResults";
import OAuthConsent from "./pages/OAuthConsent";
import Connect from "./pages/Connect";
import { Helmet } from "react-helmet-async";
import { LanguageProvider } from "@/hooks/useLanguage";
import { CookieBanner } from "@/components/common/CookieBanner";
import { FeedbackWidget } from "@/components/common/FeedbackWidget";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <Helmet>
        <link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;600;700&family=Onest:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </Helmet>
      <AuthProvider>
        <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <NavigationLoader />
            <Suspense fallback={<CompassLoader inline />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/tests" element={<Navigate to="/ai" replace />} />
              <Route path="/ai" element={<AIHub />} />
              <Route path="/enter/:testId" element={<TestEntry />} />
              <Route path="/test/:attemptId" element={<TestInterface />} />
              <Route path="/results/:attemptId" element={<Results />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/about" element={<About />} />
              <Route path="/wallet" element={
                <ProtectedRoute>
                  <Wallet />
                </ProtectedRoute>
              } />
              <Route path="/live" element={<LiveJoin />} />
              <Route path="/live/:code/lobby" element={<LiveLobby />} />
              <Route path="/live/:code/results" element={<LiveResults />} />
              <Route path="/403" element={<Forbidden />} />
              <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
              <Route path="/connect" element={<Connect />} />
              <Route path="/urecheater" element={
                <ProtectedRoute requireAdmin>
                  <Admin />
                </ProtectedRoute>
              } />
              <Route path="/urecheater/test/:testId" element={
                <ProtectedRoute requireAdmin>
                  <TestEditor />
                </ProtectedRoute>
              } />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
            <CookieBanner />
            <FeedbackWidget />
          </BrowserRouter>
        </TooltipProvider>
        </LanguageProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
