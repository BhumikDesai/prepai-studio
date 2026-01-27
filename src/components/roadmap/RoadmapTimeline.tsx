import { CheckCircle, Circle, Clock, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoadmapItem {
  id: string;
  week: number;
  title: string;
  description: string;
  tasks: string[];
  status: 'completed' | 'current' | 'upcoming' | 'locked';
}

interface RoadmapTimelineProps {
  items: RoadmapItem[];
}

export function RoadmapTimeline({ items }: RoadmapTimelineProps) {
  const getStatusConfig = (status: RoadmapItem['status']) => {
    switch (status) {
      case 'completed':
        return {
          icon: CheckCircle,
          dotColor: 'bg-success',
          textColor: 'text-success',
          cardClass: 'border-success/20 bg-success/5',
        };
      case 'current':
        return {
          icon: Clock,
          dotColor: 'bg-primary animate-pulse',
          textColor: 'text-primary',
          cardClass: 'border-primary/30 bg-primary/5 glow-primary',
        };
      case 'upcoming':
        return {
          icon: Circle,
          dotColor: 'bg-muted-foreground',
          textColor: 'text-muted-foreground',
          cardClass: 'border-border',
        };
      case 'locked':
        return {
          icon: Lock,
          dotColor: 'bg-muted',
          textColor: 'text-muted-foreground',
          cardClass: 'border-border opacity-60',
        };
    }
  };

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary via-accent to-muted" />

      <div className="space-y-6">
        {items.map((item, index) => {
          const config = getStatusConfig(item.status);
          const Icon = config.icon;

          return (
            <div key={item.id} className="relative pl-16">
              {/* Timeline Dot */}
              <div className={cn(
                "absolute left-4 w-5 h-5 rounded-full border-4 border-background",
                config.dotColor
              )} />

              {/* Card */}
              <div className={cn(
                "glass-card p-6 transition-all hover:shadow-lg",
                config.cardClass
              )}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("text-sm font-medium", config.textColor)}>
                        Week {item.week}
                      </span>
                      <Icon className={cn("h-4 w-4", config.textColor)} />
                    </div>
                    <h3 className="text-lg font-display font-semibold">{item.title}</h3>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>

                <div className="space-y-2">
                  {item.tasks.map((task, taskIndex) => (
                    <div 
                      key={taskIndex}
                      className="flex items-center gap-3 text-sm"
                    >
                      {item.status === 'completed' ? (
                        <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      )}
                      <span className={item.status === 'completed' ? 'line-through text-muted-foreground' : ''}>
                        {task}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
