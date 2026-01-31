import { useState, useRef, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Briefcase, 
  MapPin, 
  GraduationCap, 
  Calendar,
  Search,
  Send,
  Bot,
  User,
  Building2,
  ExternalLink,
  Bookmark,
  Sparkles,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  jobs?: Job[];
  timestamp: Date;
}

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Remote';
  salary?: string;
  posted: string;
  description: string;
  skills: string[];
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Software Developer Intern',
    company: 'Google',
    location: 'Bangalore, India',
    type: 'Internship',
    salary: '₹50,000 - ₹80,000/month',
    posted: '2 days ago',
    description: 'Work on cutting-edge projects with the Google Cloud team.',
    skills: ['Python', 'JavaScript', 'Cloud Computing'],
  },
  {
    id: '2',
    title: 'Frontend Developer',
    company: 'Microsoft',
    location: 'Hyderabad, India',
    type: 'Full-time',
    salary: '₹12-18 LPA',
    posted: '1 week ago',
    description: 'Build user interfaces for Microsoft 365 products.',
    skills: ['React', 'TypeScript', 'CSS'],
  },
  {
    id: '3',
    title: 'Data Science Intern',
    company: 'Amazon',
    location: 'Remote',
    type: 'Internship',
    salary: '₹40,000 - ₹60,000/month',
    posted: '3 days ago',
    description: 'Work on ML models for recommendation systems.',
    skills: ['Python', 'Machine Learning', 'SQL'],
  },
  {
    id: '4',
    title: 'Backend Engineer',
    company: 'Flipkart',
    location: 'Bangalore, India',
    type: 'Full-time',
    salary: '₹15-25 LPA',
    posted: '5 days ago',
    description: 'Build scalable microservices for e-commerce platform.',
    skills: ['Java', 'Spring Boot', 'Microservices'],
  },
];

export default function JobFinderPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `👋 Hi! I'm your AI Job Search Assistant. I can help you find jobs and internships based on your preferences.

Tell me about:
• Your branch/field of study
• Preferred location
• Type of role (internship/full-time)
• Your skills

For example: "Find me frontend developer internships in Bangalore for a CSE student"`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const lowerInput = userMessage.content.toLowerCase();
      let responseText = '';
      let jobs: Job[] = [];

      if (lowerInput.includes('intern') || lowerInput.includes('frontend') || lowerInput.includes('developer')) {
        responseText = `Based on your requirements, here are some opportunities I found:`;
        jobs = mockJobs.filter(j => 
          j.type === 'Internship' || 
          j.title.toLowerCase().includes('developer') ||
          j.title.toLowerCase().includes('frontend')
        );
      } else if (lowerInput.includes('data') || lowerInput.includes('ml') || lowerInput.includes('machine learning')) {
        responseText = `Here are some data science and ML opportunities:`;
        jobs = mockJobs.filter(j => 
          j.skills.some(s => s.toLowerCase().includes('machine learning') || s.toLowerCase().includes('python'))
        );
      } else {
        responseText = `I found some relevant opportunities based on your search. Here are some jobs that might interest you:`;
        jobs = mockJobs.slice(0, 3);
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        jobs: jobs,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <DashboardLayout title="AI Job Finder">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
        {/* Chat Area */}
        <div className="lg:col-span-2 glass-card flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-border bg-secondary/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-semibold">AI Job Search</h3>
                <p className="text-xs text-muted-foreground">Tell me what you're looking for</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="space-y-3">
                  <div
                    className={cn(
                      "flex gap-3",
                      message.role === 'user' ? "flex-row-reverse" : ""
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                      message.role === 'user' 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-gradient-hero text-white"
                    )}>
                      {message.role === 'user' ? (
                        <User className="h-4 w-4" />
                      ) : (
                        <Bot className="h-4 w-4" />
                      )}
                    </div>
                    <div className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-3",
                      message.role === 'user'
                        ? "bg-primary text-primary-foreground rounded-tr-sm"
                        : "bg-secondary/50 rounded-tl-sm"
                    )}>
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {message.content}
                      </div>
                    </div>
                  </div>

                  {/* Job Cards */}
                  {message.jobs && message.jobs.length > 0 && (
                    <div className="ml-11 space-y-3">
                      {message.jobs.map((job) => (
                        <div 
                          key={job.id}
                          className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-medium">{job.title}</h4>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Building2 className="h-3 w-3" />
                                <span>{job.company}</span>
                              </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Bookmark className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mb-3">
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {job.location}
                            </span>
                            <span className={cn(
                              "px-2 py-0.5 rounded-full text-xs",
                              job.type === 'Internship' && "bg-accent/10 text-accent",
                              job.type === 'Full-time' && "bg-success/10 text-success",
                              job.type === 'Remote' && "bg-primary/10 text-primary"
                            )}>
                              {job.type}
                            </span>
                            {job.salary && (
                              <span className="text-xs text-muted-foreground">{job.salary}</span>
                            )}
                          </div>

                          <p className="text-xs text-muted-foreground mb-3">{job.description}</p>

                          <div className="flex flex-wrap gap-1 mb-3">
                            {job.skills.map((skill) => (
                              <span key={skill} className="px-2 py-0.5 rounded-full text-xs bg-secondary">
                                {skill}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">{job.posted}</span>
                            <Button size="sm" className="h-7 text-xs bg-gradient-hero text-white">
                              Apply Now
                              <ExternalLink className="h-3 w-3 ml-1" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-hero flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-secondary/50 rounded-2xl rounded-tl-sm px-4 py-3">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-border bg-secondary/20">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe what job you're looking for..."
                className="flex-1 bg-background/50"
                disabled={isLoading}
              />
              <Button 
                type="submit" 
                className="bg-gradient-hero text-white"
                disabled={!input.trim() || isLoading}
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Filters */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">Quick Search</h3>
            <div className="space-y-3">
              <button 
                onClick={() => setInput('Find me software developer internships in Bangalore')}
                className="w-full p-3 rounded-lg bg-secondary/50 hover:bg-secondary text-left text-sm transition-colors"
              >
                🚀 SDE Internships in Bangalore
              </button>
              <button 
                onClick={() => setInput('Remote frontend developer jobs')}
                className="w-full p-3 rounded-lg bg-secondary/50 hover:bg-secondary text-left text-sm transition-colors"
              >
                🏠 Remote Frontend Jobs
              </button>
              <button 
                onClick={() => setInput('Data science internships for freshers')}
                className="w-full p-3 rounded-lg bg-secondary/50 hover:bg-secondary text-left text-sm transition-colors"
              >
                📊 Data Science Internships
              </button>
              <button 
                onClick={() => setInput('Full-time backend developer positions in Hyderabad')}
                className="w-full p-3 rounded-lg bg-secondary/50 hover:bg-secondary text-left text-sm transition-colors"
              >
                💻 Backend Jobs in Hyderabad
              </button>
            </div>
          </div>

          {/* Search Tips */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">Search Tips</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Mention your skills for better matches
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Specify location preferences
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Include job type (intern/full-time)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Ask about salary expectations
              </li>
            </ul>
          </div>

          {/* Stats */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">Job Market</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Listings</span>
                <span className="font-bold">10,000+</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Companies Hiring</span>
                <span className="font-bold">500+</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Internships</span>
                <span className="font-bold">3,000+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
