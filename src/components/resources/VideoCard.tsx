import { Play, Clock, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface VideoCardProps {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  channel: string;
  category: string;
  youtubeUrl: string;
}

export function VideoCard({ 
  id, 
  title, 
  thumbnail, 
  duration, 
  channel, 
  category,
  youtubeUrl 
}: VideoCardProps) {
  return (
    <div className="glass-card-hover overflow-hidden group">
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={thumbnail} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Button 
            size="icon" 
            className="w-14 h-14 rounded-full bg-white/90 hover:bg-white text-primary"
            onClick={() => window.open(youtubeUrl, '_blank')}
          >
            <Play className="h-6 w-6 ml-1" />
          </Button>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {duration}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <Badge variant="outline" className="mb-2 text-xs">
          {category}
        </Badge>
        <h3 className="font-medium text-sm mb-2 line-clamp-2 leading-relaxed">
          {title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{channel}</span>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-xs h-7"
            onClick={() => window.open(youtubeUrl, '_blank')}
          >
            Watch
            <ExternalLink className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
