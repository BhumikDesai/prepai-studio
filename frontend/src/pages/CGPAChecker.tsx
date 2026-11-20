import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { CGPAChecker as CGPACheckerComponent } from '@/components/cgpa/CGPAChecker';
import { CGPACalculator } from '@/components/cgpa/CGPACalculator';
import { Sparkles, TrendingUp, Building2, BookOpen, Calculator, CheckCircle } from 'lucide-react';

export default function CGPACheckerPage() {
  return (
    <DashboardLayout title="CGPA Tools">
      <div className="space-y-6">
        {/* Header */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-lg">CGPA Tools</h2>
              <p className="text-sm text-muted-foreground">
                Calculate your CGPA and check company eligibility
              </p>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <Calculator className="h-6 w-6 text-primary mb-2" />
              <h4 className="font-medium text-sm">CGPA Calculator</h4>
              <p className="text-xs text-muted-foreground">Calculate CGPA from subject marks and credits</p>
            </div>
            <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
              <Building2 className="h-6 w-6 text-accent mb-2" />
              <h4 className="font-medium text-sm">500+ Companies</h4>
              <p className="text-xs text-muted-foreground">Check eligibility for top tech companies</p>
            </div>
            <div className="p-4 rounded-lg bg-success/5 border border-success/20">
              <CheckCircle className="h-6 w-6 text-success mb-2" />
              <h4 className="font-medium text-sm">AI Suggestions</h4>
              <p className="text-xs text-muted-foreground">Get tips to improve your eligibility</p>
            </div>
          </div>
        </div>

        {/* Tabs for Calculator and Eligibility Checker */}
        <Tabs defaultValue="calculator" className="space-y-6">
          <TabsList className="bg-secondary/50 p-1 w-full md:w-auto">
            <TabsTrigger value="calculator" className="flex-1 md:flex-none">
              <Calculator className="h-4 w-4 mr-2" />
              CGPA Calculator
            </TabsTrigger>
            <TabsTrigger value="eligibility" className="flex-1 md:flex-none">
              <Building2 className="h-4 w-4 mr-2" />
              Eligibility Checker
            </TabsTrigger>
          </TabsList>

          <TabsContent value="calculator">
            <CGPACalculator />
          </TabsContent>

          <TabsContent value="eligibility">
            <CGPACheckerComponent />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
