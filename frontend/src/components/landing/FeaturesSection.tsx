import { 
  FileSearch, 
  Brain, 
  Target, 
  TrendingUp, 
  GraduationCap, 
  MessageSquare,
  BarChart3,
  Zap
} from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: FileSearch,
      title: 'Resume Analysis',
      description: 'Get instant AI feedback on your resume with strengths, weaknesses, and a score out of 100.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Brain,
      title: 'AI Interview Questions',
      description: 'Practice with personalized questions generated from your resume and target role.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Target,
      title: 'CGPA Eligibility Check',
      description: 'Find out which companies you\'re eligible for based on your CGPA and profile.',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
    {
      icon: TrendingUp,
      title: 'Prep Roadmap',
      description: 'Get a personalized 30/60/90 day preparation plan based on your goals.',
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      icon: GraduationCap,
      title: 'Learning Resources',
      description: 'Access curated YouTube videos and articles for resume building and interviews.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: MessageSquare,
      title: 'AI Chat Support',
      description: 'Ask any interview-related questions and get instant AI-powered answers.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: BarChart3,
      title: 'Progress Tracking',
      description: 'Track your preparation progress with visual charts and analytics.',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
    {
      icon: Zap,
      title: 'Real-time Feedback',
      description: 'Get instant suggestions to improve your resume and interview answers.',
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
  ];

  return (
    <section id="features" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Everything You Need to
            <span className="gradient-text"> Ace Your Interview</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From resume analysis to personalized interview prep, we've got you covered with AI-powered tools.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="feature-card group"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
