import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { AIInsightCard } from '@/components/dashboard/AIInsightCard';
import { ProgressChart } from '@/components/dashboard/ProgressChart';
import { ScoreRing } from '@/components/ScoreRing';
import { CGPAWidget } from '@/components/portfolio/CGPAWidget';
import { FileText, MessageSquare, Target, Clock, ArrowRight, Briefcase, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const insights = [
  {
    id: '1',
    type: 'improvement' as const,
    title: 'Add quantified achievements',
    description: 'Your resume lacks measurable results. Add metrics like "increased sales by 40%".',
  },
  {
    id: '2',
    type: 'warning' as const,
    title: 'Skills section needs work',
    description: 'Your skills are too generic. Be specific about technologies and tools.',
  },
  {
    id: '3',
    type: 'success' as const,
    title: 'Strong project section',
    description: 'Your projects demonstrate practical experience. Keep it up!',
  },
];

const recentQuestions = [
  { id: '1', question: 'Explain REST API design principles', difficulty: 'medium' },
  { id: '2', question: 'What is JWT authentication?', difficulty: 'easy' },
  { id: '3', question: 'Design a URL shortener system', difficulty: 'hard' },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="glass-card p-6 bg-gradient-to-r from-primary/10 via-accent/5 to-transparent">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-display font-bold mb-2">Welcome back, John! 👋</h2>
              <p className="text-muted-foreground">
                You're making great progress. Keep up the momentum!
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

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Resume Score"
            value="78/100"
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
                <ScoreRing score={78} size={140} strokeWidth={10} />
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-display font-semibold mb-2">Your Resume Score</h3>
                  <p className="text-muted-foreground mb-4">
                    Good progress! Focus on adding more quantified achievements to boost your score.
                  </p>
                  <div className="flex flex-wrap gap-2">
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
          </div>

          {/* Right Column - AI Insights & Portfolio */}
          <div className="space-y-6">
            {/* CGPA Quick View */}
            <CGPAWidget initialCgpa={8.5} compact={false} />

            {/* Portfolio Quick Access */}
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Your Portfolio
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Build your professional portfolio with projects, skills, and connect your GitHub & LinkedIn.
              </p>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-secondary">
                  <Github className="h-4 w-4" />
                </div>
                <div className="p-2 rounded-lg bg-secondary">
                  <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                </div>
                <span className="text-xs text-muted-foreground ml-2">Connect your profiles</span>
              </div>
              <Button 
                className="w-full bg-gradient-hero text-white"
                onClick={() => navigate('/portfolio')}
              >
                Build Portfolio
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <AIInsightCard insights={insights} />

            {/* Recent Questions */}
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold mb-4">Recent Questions</h3>
              <div className="space-y-3">
                {recentQuestions.map((q) => (
                  <div 
                    key={q.id}
                    className="p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <p className="text-sm font-medium line-clamp-1">{q.question}</p>
                    <span className={`text-xs capitalize ${
                      q.difficulty === 'easy' ? 'text-success' :
                      q.difficulty === 'medium' ? 'text-warning' : 'text-destructive'
                    }`}>
                      {q.difficulty}
                    </span>
                  </div>
                ))}
              </div>
              <Button 
                variant="ghost" 
                className="w-full mt-4 text-primary"
                onClick={() => navigate('/interview-questions')}
              >
                View All Questions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
