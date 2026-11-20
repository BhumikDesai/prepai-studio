import { ExternalLink, FileText, Globe, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResourceLinkProps {
  id: string;
  title: string;
  description: string;
  url: string;
  type: 'article' | 'website' | 'guide' | 'tool';
}

export function ResourceLink({ id, title, description, url, type }: ResourceLinkProps) {
  const getTypeConfig = () => {
    switch (type) {
      case 'article':
        return { icon: FileText, color: 'text-primary', bgColor: 'bg-primary/10' };
      case 'website':
        return { icon: Globe, color: 'text-accent', bgColor: 'bg-accent/10' };
      case 'guide':
        return { icon: BookOpen, color: 'text-warning', bgColor: 'bg-warning/10' };
      case 'tool':
        return { icon: ExternalLink, color: 'text-success', bgColor: 'bg-success/10' };
    }
  };

  const config = getTypeConfig();
  const Icon = config.icon;

  return (
    <a 
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card-hover p-4 flex items-start gap-4 group"
    >
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0", config.bgColor)}>
        <Icon className={cn("h-5 w-5", config.color)} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm mb-1 group-hover:text-primary transition-colors">
          {title}
        </h4>
        <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
      </div>
      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
    </a>
  );
}
