import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { AIInsightCard } from '@/components/dashboard/AIInsightCard';
import { ProgressChart } from '@/components/dashboard/ProgressChart';
import { ScoreRing } from '@/components/ScoreRing';
import {
  FileText,
  MessageSquare,
  Target,
  Clock,
  ArrowRight,
  Briefcase,
  Github,
  Linkedin,
  Video,
  Bot,
  Brain,
  Search,
  GraduationCap,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getLatestAnalysis } from '@/services/resumeservices';

//

const quickActions = [
  { icon: Video, label: 'Mock Interview', path: '/mock-interview', color: 'text-primary', bg: 'bg-primary/10' },
  { icon: Bot, label: 'AI Chat', path: '/ai-chat', color: 'text-accent', bg: 'bg-accent/10' },
  { icon: Brain, label: 'Aptitude', path: '/aptitude', color: 'text-success', bg: 'bg-success/10' },
  { icon: Search, label: 'Find Jobs', path: '/job-finder', color: 'text-warning', bg: 'bg-warning/10' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<any>(null);
  const dynamicInsights =
  analysis?.aiAnalysis?.suggestions?.slice(0, 3)
    ?.map((item: string, index: number) => ({
      id: String(index + 1),
      type: "improvement" as const,
      title: item,
      description: item,
    })) || [];
  const user = JSON.parse(
  localStorage.getItem("user") || "{}"
);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data =
          await getLatestAnalysis();

        setAnalysis(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);
  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="glass-card p-6 bg-gradient-to-r from-primary/10 via-accent/5 to-transparent">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-display font-bold mb-2">
  Welcome back, {user?.name || "User"}! 👋
</h2>
              <p className="text-muted-foreground">
                Your one-stop platform for placement preparation. Let's ace those interviews!
              </p>
            </div>
            <Button
              className="bg-gradient-hero text-white"
              onClick={() => navigate('/resume-analysis')}
            >
              Upload New Resume
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <button
              key={action.path}
              onClick={() => navigate(action.path)}
              className="glass-card p-4 hover:border-primary/30 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl ${action.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <action.icon className={`h-6 w-6 ${action.color}`} />
              </div>
              <p className="font-medium text-sm">{action.label}</p>
            </button>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Resume Score"
            value={`${analysis?.atsScore || 0}/100`}
            change="+5 this week"
            changeType="positive"
            icon={FileText}
            iconColor="text-primary"
            iconBgColor="bg-primary/10"
          />
          <StatCard
            title="Questions Practiced"
            value="42"
            change="+12 this week"
            changeType="positive"
            icon={MessageSquare}
            iconColor="text-accent"
            iconBgColor="bg-accent/10"
          />
          <StatCard
            title="Prep Completion"
            value="65%"
            change="On track"
            changeType="neutral"
            icon={Target}
            iconColor="text-success"
            iconBgColor="bg-success/10"
          />
          <StatCard
            title="Study Streak"
            value="7 days"
            change="Keep going!"
            changeType="positive"
            icon={Clock}
            iconColor="text-warning"
            iconBgColor="bg-warning/10"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Score & Chart */}
          <div className="lg:col-span-2 space-y-6">
            {/* Resume Score Card */}
            <div className="glass-card p-6">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <ScoreRing
                  score={analysis?.atsScore || 0}
                  size={140}
                  strokeWidth={10}
                />
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-display font-semibold mb-2">Your Resume Score</h3>
                  <p className="text-muted-foreground mb-4">
                    Good progress! Focus on adding more quantified achievements to boost your score.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    <span className="px-3 py-1 rounded-full text-xs bg-success/10 text-success border border-success/20">
                      +5 from last analysis
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs bg-primary/10 text-primary border border-primary/20">
                      3 suggestions pending
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Chart */}
            <ProgressChart />

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* CGPA Tools */}
              <div className="glass-card p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">CGPA Tools</h4>
                    <p className="text-xs text-muted-foreground">Calculate & check eligibility</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate('/cgpa-checker')}
                >
                  Open CGPA Tools
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              {/* Attendance */}
              <div className="glass-card p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Attendance</h4>
                    <p className="text-xs text-muted-foreground">Track your classes</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate('/attendance')}
                >
                  Track Attendance
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Portfolio Quick Access */}
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Your Portfolio
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Build your professional portfolio with projects, skills, and connect your profiles.
              </p>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-secondary">
                  <Github className="h-4 w-4" />
                </div>
                <div className="p-2 rounded-lg bg-secondary">
                  <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                </div>
                <span className="text-xs text-muted-foreground ml-2">Connect profiles</span>
              </div>
              <Button
                className="w-full bg-gradient-hero text-white"
                onClick={() => navigate('/portfolio')}
              >
                Build Portfolio
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* AI Insights */}
            <AIInsightCard insights={dynamicInsights} />

            {/* Interview Prep */}
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold mb-4">Start Preparing</h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/interview-questions')}
                  className="w-full p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors flex items-center gap-3"
                >
                  <MessageSquare className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <p className="text-sm font-medium">AI Interview Q&A</p>
                    <p className="text-xs text-muted-foreground">Practice with AI questions</p>
                  </div>
                </button>
                <button
                  onClick={() => navigate('/mock-interview')}
                  className="w-full p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors flex items-center gap-3"
                >
                  <Video className="h-5 w-5 text-accent" />
                  <div className="text-left">
                    <p className="text-sm font-medium">Live Mock Interview</p>
                    <p className="text-xs text-muted-foreground">Practice with real people</p>
                  </div>
                </button>
                <button
                  onClick={() => navigate('/aptitude')}
                  className="w-full p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors flex items-center gap-3"
                >
                  <Brain className="h-5 w-5 text-success" />
                  <div className="text-left">
                    <p className="text-sm font-medium">Aptitude Practice</p>
                    <p className="text-xs text-muted-foreground">Quant & reasoning tests</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
