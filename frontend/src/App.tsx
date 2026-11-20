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
import ProtectedRoute from "./components/protectedroute";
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

  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path="/resume-analysis"
    element={
      <ProtectedRoute>
        <ResumeAnalysis />
      </ProtectedRoute>
    }
  />

  <Route
    path="/interview-questions"
    element={
      <ProtectedRoute>
        <InterviewQuestions />
      </ProtectedRoute>
    }
  />

  <Route
    path="/cgpa-checker"
    element={
      <ProtectedRoute>
        <CGPAChecker />
      </ProtectedRoute>
    }
  />

  <Route
    path="/roadmap"
    element={
      <ProtectedRoute>
        <Roadmap />
      </ProtectedRoute>
    }
  />

  <Route
    path="/resources"
    element={
      <ProtectedRoute>
        <Resources />
      </ProtectedRoute>
    }
  />

  <Route
    path="/profile"
    element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    }
  />

  <Route
    path="/portfolio"
    element={
      <ProtectedRoute>
        <Portfolio />
      </ProtectedRoute>
    }
  />

  <Route
    path="/settings"
    element={
      <ProtectedRoute>
        <Settings />
      </ProtectedRoute>
    }
  />

  <Route
    path="/mock-interview"
    element={
      <ProtectedRoute>
        <MockInterview />
      </ProtectedRoute>
    }
  />

  <Route
    path="/ai-chat"
    element={
      <ProtectedRoute>
        <AIChat />
      </ProtectedRoute>
    }
  />

  <Route
    path="/aptitude"
    element={
      <ProtectedRoute>
        <Aptitude />
      </ProtectedRoute>
    }
  />

  <Route
    path="/job-finder"
    element={
      <ProtectedRoute>
        <JobFinder />
      </ProtectedRoute>
    }
  />

  <Route
    path="/attendance"
    element={
      <ProtectedRoute>
        <Attendance />
      </ProtectedRoute>
    }
  />

  <Route path="*" element={<NotFound />} />
</Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
