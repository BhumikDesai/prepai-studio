import { ArrowRight, FileText, Brain, Target, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export function HeroSection() {
  const navigate = useNavigate();

  const features = [
    { icon: FileText, text: 'AI Resume Analysis' },
    { icon: Brain, text: 'Smart Interview Prep' },
    { icon: Target, text: 'Personalized Roadmap' },
  ];

  return (
    <div className="relative min-h-screen flex">
      {/* Left Content */}
      <div className="relative z-10 w-full lg:w-1/2 flex flex-col justify-center px-6 lg:px-16 py-20">
        <div className="max-w-xl stagger-children">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Interview Prep</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
            Ace Your Next
            <br />
            <span className="gradient-text">Interview</span>
            <br />
            With AI
          </h1>

          {/* Subheadline */}
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Upload your resume, get AI-powered feedback, practice with personalized questions, 
            and land your dream job with confidence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-hero hover:opacity-90 text-white glow-primary group"
              onClick={() => navigate('/dashboard')}
            >
              <FileText className="mr-2 h-5 w-5" />
              Upload Resume
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-border hover:bg-secondary"
              onClick={() => navigate('/interview-questions')}
            >
              <Brain className="mr-2 h-5 w-5" />
              Start Interview Prep
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border"
              >
                <feature.icon className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-border">
            <div>
              <div className="text-3xl font-display font-bold gradient-text">10K+</div>
              <div className="text-sm text-muted-foreground">Resumes Analyzed</div>
            </div>
            <div>
              <div className="text-3xl font-display font-bold gradient-text">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-display font-bold gradient-text">500+</div>
              <div className="text-sm text-muted-foreground">Companies</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Video Section */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-1/2">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80"
        >
          <source 
            src="https://cdn.coverr.co/videos/coverr-typing-on-computer-keyboard-7170/1080p.mp4" 
            type="video/mp4" 
          />
          {/* Fallback image if video doesn't load */}
        </video>
        
        {/* Floating Cards */}
        <div className="absolute top-1/4 right-8 z-20 animate-float">
          <div className="glass-card p-4 max-w-[200px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                <Target className="h-5 w-5 text-success" />
              </div>
              <div>
                <div className="text-sm font-semibold">Resume Score</div>
                <div className="text-2xl font-bold text-success">85/100</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-1/4 right-16 z-20 animate-float" style={{ animationDelay: '1s' }}>
          <div className="glass-card p-4 max-w-[220px]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">AI Suggestion</span>
            </div>
            <p className="text-xs text-muted-foreground">
              "Add quantified achievements to increase your chances by 40%"
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Video Overlay */}
      <div className="absolute inset-0 lg:hidden -z-10">
        <div className="video-overlay" />
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80"
          alt="Interview preparation"
          className="w-full h-full object-cover opacity-30"
        />
      </div>
    </div>
  );
}
