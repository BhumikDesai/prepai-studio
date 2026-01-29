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
      {/* Background Video - Full Screen */}
      <div className="absolute inset-0 -z-10">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source 
            src="https://cdn.coverr.co/videos/coverr-typing-on-computer-keyboard-7170/1080p.mp4" 
            type="video/mp4" 
          />
        </video>
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-background/80 dark:bg-background/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col justify-center items-center px-6 lg:px-16 py-20">
        <div className="max-w-3xl text-center stagger-children">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Interview Prep</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
            Ace Your Next
            <span className="gradient-text"> Interview</span>
            <br />
            With AI
          </h1>

          {/* Subheadline */}
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
            Upload your resume, get AI-powered feedback, practice with personalized questions, 
            and land your dream job with confidence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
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
          <div className="flex flex-wrap gap-3 justify-center">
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
          <div className="flex gap-8 justify-center mt-12 pt-8 border-t border-border">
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
    </div>
  );
}
