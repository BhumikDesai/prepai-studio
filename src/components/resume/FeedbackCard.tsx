import { CheckCircle, AlertCircle, XCircle, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeedbackItem {
  id: string;
  type: 'strength' | 'improvement' | 'weakness';
  title: string;
  description: string;
  suggestion?: string;
}

interface FeedbackCardProps {
  items: FeedbackItem[];
  type: 'strength' | 'improvement' | 'weakness';
  title: string;
}

export function FeedbackCard({ items, type, title }: FeedbackCardProps) {
  const getTypeConfig = () => {
    switch (type) {
      case 'strength':
        return {
          icon: CheckCircle,
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20',
        };
      case 'improvement':
        return {
          icon: AlertCircle,
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
        };
      case 'weakness':
        return {
          icon: XCircle,
          color: 'text-destructive',
          bgColor: 'bg-destructive/10',
          borderColor: 'border-destructive/20',
        };
    }
  };

  const config = getTypeConfig();
  const Icon = config.icon;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", config.bgColor)}>
          <Icon className={cn("w-5 h-5", config.color)} />
        </div>
        <div>
          <h3 className="font-display font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{items.length} items found</p>
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div 
            key={item.id}
            className={cn(
              "p-4 rounded-lg border transition-all cursor-pointer hover:shadow-md",
              config.bgColor,
              config.borderColor
            )}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-sm mb-1">{item.title}</h4>
                <p className="text-xs text-muted-foreground mb-2">{item.description}</p>
                {item.suggestion && (
                  <p className="text-xs text-primary flex items-center gap-1">
                    <ChevronRight className="w-3 h-3" />
                    {item.suggestion}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
