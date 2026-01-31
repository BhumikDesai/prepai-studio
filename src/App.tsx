import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import InterviewQuestions from "./pages/InterviewQuestions";
import CGPAChecker from "./pages/CGPAChecker";
import Roadmap from "./pages/Roadmap";
import Resources from "./pages/Resources";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Portfolio from "./pages/Portfolio";
import MockInterview from "./pages/MockInterview";
import AIChat from "./pages/AIChat";
import Aptitude from "./pages/Aptitude";
import JobFinder from "./pages/JobFinder";
import Attendance from "./pages/Attendance";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/resume-analysis" element={<ResumeAnalysis />} />
            <Route path="/interview-questions" element={<InterviewQuestions />} />
            <Route path="/cgpa-checker" element={<CGPAChecker />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/mock-interview" element={<MockInterview />} />
            <Route path="/ai-chat" element={<AIChat />} />
            <Route path="/aptitude" element={<Aptitude />} />
            <Route path="/job-finder" element={<JobFinder />} />
            <Route path="/attendance" element={<Attendance />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
