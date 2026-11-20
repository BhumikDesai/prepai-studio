import { Sparkles, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Insight {
  id: string;
  type: 'improvement' | 'warning' | 'success';
  title: string;
  description: string;
}

interface AIInsightCardProps {
  insights: Insight[];
}

export function AIInsightCard({ insights }: AIInsightCardProps) {
  const getTypeStyles = (type: Insight['type']) => {
    switch (type) {
      case 'improvement':
        return 'border-l-primary bg-primary/5';
      case 'warning':
        return 'border-l-warning bg-warning/5';
      case 'success':
        return 'border-l-success bg-success/5';
    }
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-gradient-hero flex items-center justify-center">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
        <h3 className="font-display font-semibold">AI Insights</h3>
      </div>

      <div className="space-y-3">
        {insights.map((insight) => (
          <div 
            key={insight.id}
            className={`p-4 rounded-lg border-l-4 ${getTypeStyles(insight.type)}`}
          >
            <h4 className="font-medium text-sm mb-1">{insight.title}</h4>
            <p className="text-xs text-muted-foreground">{insight.description}</p>
          </div>
        ))}
      </div>

      <Button variant="ghost" className="w-full mt-4 text-primary hover:bg-primary/10">
        View All Insights
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}
