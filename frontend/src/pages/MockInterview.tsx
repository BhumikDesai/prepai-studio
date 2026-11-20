import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { MockInterviewVideo } from '@/components/mock-interview/MockInterviewVideo';
import { MockInterviewChat } from '@/components/mock-interview/MockInterviewChat';
import { CodeEditor } from '@/components/mock-interview/CodeEditor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Video, 
  Users, 
  Code, 
  MessageSquare, 
  Play,
  Copy,
  Share2,
  Clock,
  CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MockInterviewPage() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionCode, setSessionCode] = useState('');
  const [activeTab, setActiveTab] = useState<'video' | 'code'>('video');

  const startSession = () => {
    // Generate a random session code
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setSessionCode(code);
    setIsSessionActive(true);
  };

  const joinSession = () => {
    if (sessionCode.length >= 4) {
      setIsSessionActive(true);
    }
  };

  const endSession = () => {
    setIsSessionActive(false);
    setSessionCode('');
  };

  const copySessionCode = () => {
    navigator.clipboard.writeText(sessionCode);
  };

  if (!isSessionActive) {
    return (
      <DashboardLayout title="Mock Interview">
        <div className="space-y-6">
          {/* Header */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                <Video className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-lg">Live Mock Interview</h2>
                <p className="text-sm text-muted-foreground">
                  Practice with a real person via video call
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <Video className="h-6 w-6 text-primary mb-2" />
                <h4 className="font-medium text-sm">Video Call</h4>
                <p className="text-xs text-muted-foreground">Face-to-face interview experience</p>
              </div>
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                <Code className="h-6 w-6 text-accent mb-2" />
                <h4 className="font-medium text-sm">Live Coding</h4>
                <p className="text-xs text-muted-foreground">Write and run code in real-time</p>
              </div>
              <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                <MessageSquare className="h-6 w-6 text-success mb-2" />
                <h4 className="font-medium text-sm">Chat Support</h4>
                <p className="text-xs text-muted-foreground">Share links and notes instantly</p>
              </div>
            </div>
          </div>

          {/* Session Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Create Session */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Play className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold">Start New Session</h3>
                  <p className="text-sm text-muted-foreground">Create an interview room</p>
                </div>
              </div>
              
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>Generate unique session code</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>Share with your interviewer</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>Start when both are ready</span>
                </li>
              </ul>

              <Button 
                className="w-full bg-gradient-hero text-white"
                onClick={startSession}
              >
                <Video className="h-4 w-4 mr-2" />
                Create Interview Room
              </Button>
            </div>

            {/* Join Session */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold">Join Session</h3>
                  <p className="text-sm text-muted-foreground">Enter with a code</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4">
                Enter the session code shared by the interviewer to join the mock interview.
              </p>

              <div className="space-y-4">
                <Input
                  placeholder="Enter session code (e.g., ABC123)"
                  value={sessionCode}
                  onChange={(e) => setSessionCode(e.target.value.toUpperCase())}
                  className="text-center text-lg font-mono tracking-widest uppercase"
                  maxLength={6}
                />
                <Button 
                  variant="outline"
                  className="w-full"
                  onClick={joinSession}
                  disabled={sessionCode.length < 4}
                >
                  <Users className="h-4 w-4 mr-2" />
                  Join Interview
                </Button>
              </div>
            </div>
          </div>

          {/* How it works */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">How It Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 font-bold">
                  1
                </div>
                <h4 className="font-medium text-sm mb-1">Create/Join</h4>
                <p className="text-xs text-muted-foreground">Start or join a session</p>
              </div>
              <div className="text-center p-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 font-bold">
                  2
                </div>
                <h4 className="font-medium text-sm mb-1">Connect</h4>
                <p className="text-xs text-muted-foreground">Enable video & audio</p>
              </div>
              <div className="text-center p-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 font-bold">
                  3
                </div>
                <h4 className="font-medium text-sm mb-1">Interview</h4>
                <p className="text-xs text-muted-foreground">Practice with live coding</p>
              </div>
              <div className="text-center p-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 font-bold">
                  4
                </div>
                <h4 className="font-medium text-sm mb-1">Review</h4>
                <p className="text-xs text-muted-foreground">Get feedback & improve</p>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Mock Interview - Live Session">
      <div className="space-y-4">
        {/* Session Header */}
        <div className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />
              <span className="font-medium">Live Session</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary">
              <span className="text-sm text-muted-foreground">Code:</span>
              <span className="font-mono font-bold">{sessionCode}</span>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={copySessionCode}>
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="destructive" size="sm" onClick={endSession}>
              End Session
            </Button>
          </div>
        </div>

        {/* Tab Toggle for Mobile */}
        <div className="flex gap-2 md:hidden">
          <Button
            variant={activeTab === 'video' ? 'default' : 'outline'}
            className="flex-1"
            onClick={() => setActiveTab('video')}
          >
            <Video className="h-4 w-4 mr-2" />
            Video
          </Button>
          <Button
            variant={activeTab === 'code' ? 'default' : 'outline'}
            className="flex-1"
            onClick={() => setActiveTab('code')}
          >
            <Code className="h-4 w-4 mr-2" />
            Code
          </Button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" style={{ minHeight: '600px' }}>
          {/* Video + Chat Column */}
          <div className={cn(
            "lg:col-span-2 flex flex-col gap-4",
            activeTab === 'code' && "hidden md:flex"
          )}>
            <div className="flex-1 min-h-[400px]">
              <MockInterviewVideo isConnected={true} onEndCall={endSession} />
            </div>
          </div>

          {/* Code Editor + Chat Column */}
          <div className={cn(
            "flex flex-col gap-4",
            activeTab === 'video' && "hidden md:flex"
          )}>
            <div className="flex-1 min-h-[300px]">
              <CodeEditor />
            </div>
            <div className="h-[250px]">
              <MockInterviewChat />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
