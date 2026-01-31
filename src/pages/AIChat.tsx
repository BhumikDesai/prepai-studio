import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { AICareerChat } from '@/components/chat/AICareerChat';
import { MessageSquare, Sparkles, BookOpen, Target } from 'lucide-react';

export default function AIChatPage() {
  return (
    <DashboardLayout title="AI Career Assistant">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chat */}
        <div className="lg:col-span-2">
          <AICareerChat />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* About */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-display font-semibold">AI-Powered Guidance</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Get personalized career advice, interview tips, and job search strategies 
              from our AI assistant trained on industry best practices.
            </p>
          </div>

          {/* Topics */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">What I Can Help With</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Interview Prep</p>
                  <p className="text-xs text-muted-foreground">Mock questions & strategies</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                <BookOpen className="h-5 w-5 text-accent mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Resume Review</p>
                  <p className="text-xs text-muted-foreground">Tips to improve your CV</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                <Target className="h-5 w-5 text-success mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Career Planning</p>
                  <p className="text-xs text-muted-foreground">Roadmaps & skill development</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">Pro Tips</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Be specific about your target role and company
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Ask for mock interview questions
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Request feedback on your answers
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Ask about industry-specific trends
              </li>
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
