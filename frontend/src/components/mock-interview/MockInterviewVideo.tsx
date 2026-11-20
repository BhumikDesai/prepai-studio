import { useState, useRef, useEffect } from 'react';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  MessageSquare, 
  Code, 
  Settings,
  Maximize2,
  Users,
  Clock,
  Circle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface MockInterviewVideoProps {
  isConnected: boolean;
  onEndCall: () => void;
}

export function MockInterviewVideo({ isConnected, onEndCall }: MockInterviewVideoProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (isConnected) {
      const timer = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isConnected]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-card overflow-hidden h-full flex flex-col">
      {/* Video Area */}
      <div className="relative flex-1 bg-secondary/30 min-h-[300px]">
        {/* Main Video (Interviewer) */}
        <div className="absolute inset-0 flex items-center justify-center">
          {isConnected ? (
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-gradient-hero flex items-center justify-center mx-auto mb-4">
                <Users className="h-16 w-16 text-white" />
              </div>
              <p className="text-lg font-medium">Interviewer</p>
              <p className="text-sm text-muted-foreground">Connected</p>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <Video className="h-16 w-16 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">Waiting for interviewer to join...</p>
            </div>
          )}
        </div>

        {/* Self Video (Picture-in-Picture) */}
        <div className="absolute bottom-4 right-4 w-40 h-28 rounded-lg bg-card border-2 border-primary overflow-hidden shadow-lg">
          {isVideoOn ? (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </div>
          ) : (
            <div className="w-full h-full bg-secondary flex items-center justify-center">
              <VideoOff className="h-6 w-6 text-muted-foreground" />
            </div>
          )}
          <div className="absolute bottom-1 left-2 text-xs text-foreground bg-background/80 px-1 rounded">
            You
          </div>
        </div>

        {/* Status Indicators */}
        <div className="absolute top-4 left-4 flex items-center gap-3">
          {isConnected && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive/90 text-destructive-foreground">
              <Circle className="h-2 w-2 fill-current animate-pulse" />
              <span className="text-xs font-medium">LIVE</span>
            </div>
          )}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/80">
            <Clock className="h-3 w-3" />
            <span className="text-xs font-medium">{formatDuration(duration)}</span>
          </div>
        </div>

        {/* Fullscreen Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 bg-background/50 hover:bg-background/80"
        >
          <Maximize2 className="h-4 w-4" />
        </Button>
      </div>

      {/* Controls */}
      <div className="p-4 bg-secondary/30 border-t border-border">
        <div className="flex items-center justify-center gap-3">
          <Button
            variant={isMicOn ? "secondary" : "destructive"}
            size="icon"
            className="h-12 w-12 rounded-full"
            onClick={() => setIsMicOn(!isMicOn)}
          >
            {isMicOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
          </Button>
          
          <Button
            variant={isVideoOn ? "secondary" : "destructive"}
            size="icon"
            className="h-12 w-12 rounded-full"
            onClick={() => setIsVideoOn(!isVideoOn)}
          >
            {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
          </Button>

          <Button
            variant="destructive"
            size="icon"
            className="h-12 w-12 rounded-full"
            onClick={onEndCall}
          >
            <Phone className="h-5 w-5 rotate-[135deg]" />
          </Button>

          <Button
            variant="secondary"
            size="icon"
            className="h-12 w-12 rounded-full"
          >
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
