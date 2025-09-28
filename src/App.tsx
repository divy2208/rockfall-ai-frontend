
import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";

import Dashboard from "./pages/Dashboard";
import Forecasts from "./pages/Forecasts";
import Alerts from "./pages/Alerts";
import RecentRockfall from "./pages/RecentRockfall";
import RecentLandslide from "./pages/RecentLandslide";
import Team from "./pages/Team";
import NotFound from "./pages/NotFound";
import SMSPage from "./pages/SMSPage";
import RiskAnalysis from "./pages/RiskAnalysis";
import LoginPage from "./pages/LoginPage";
import RockfallPredictorPage from "./pages/RockfallPredictor";
import VideoPredictor from "./pages/VideoPredictor";

import { LocationProvider } from "./context/LocationContext";

const queryClient = new QueryClient();

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem("isLoggedIn") === "true";
  });

  const handleLogin = () => {
    sessionStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        {!isLoggedIn ? (
          <LoginPage onLogin={handleLogin} />
        ) : (
          <BrowserRouter>
            <LocationProvider>
              <Layout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/risk-analysis" element={<RiskAnalysis />} />
                  <Route path="/rockfall-predictor" element={<RockfallPredictorPage />} />
                  <Route path="/video-predictor" element={<VideoPredictor />} />
                  <Route path="/sms" element={<SMSPage />} />
                  <Route path="/forecasts" element={<Forecasts />} />
                  <Route path="/alerts" element={<Alerts />} />
                  <Route path="/recent-rockfall" element={<RecentRockfall />} />
                  <Route path="/recent-landslide" element={<RecentLandslide />} />
                  <Route path="/team" element={<Team />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Layout>
            </LocationProvider>
          </BrowserRouter>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
