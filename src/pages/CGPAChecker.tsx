import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { CGPAChecker as CGPACheckerComponent } from '@/components/cgpa/CGPAChecker';
import { Sparkles, TrendingUp, Building2, BookOpen } from 'lucide-react';

export default function CGPACheckerPage() {
  return (
    <DashboardLayout title="CGPA Eligibility Checker">
      <div className="space-y-6">
        {/* Header */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-lg">AI-Powered Eligibility Check</h2>
              <p className="text-sm text-muted-foreground">
                Find out which companies match your profile with AI analysis
              </p>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <TrendingUp className="h-6 w-6 text-primary mb-2" />
              <h4 className="font-medium text-sm">Real-time Analysis</h4>
              <p className="text-xs text-muted-foreground">Get instant eligibility results based on current company requirements</p>
            </div>
            <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
              <Building2 className="h-6 w-6 text-accent mb-2" />
              <h4 className="font-medium text-sm">500+ Companies</h4>
              <p className="text-xs text-muted-foreground">Database includes top tech companies and startups</p>
            </div>
            <div className="p-4 rounded-lg bg-success/5 border border-success/20">
              <BookOpen className="h-6 w-6 text-success mb-2" />
              <h4 className="font-medium text-sm">AI Suggestions</h4>
              <p className="text-xs text-muted-foreground">Get personalized tips to improve your eligibility</p>
            </div>
          </div>
        </div>

        {/* CGPA Checker Component */}
        <CGPACheckerComponent />
      </div>
    </DashboardLayout>
  );
}
