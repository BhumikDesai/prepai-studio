import { Sparkles } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: { icon: 20, text: 'text-lg' },
    md: { icon: 28, text: 'text-2xl' },
    lg: { icon: 36, text: 'text-3xl' },
  };

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-hero blur-lg opacity-50" />
        <div className="relative bg-gradient-hero p-2 rounded-xl">
          <Sparkles size={sizes[size].icon} className="text-white" />
        </div>
      </div>
      {showText && (
        <span className={`font-display font-bold ${sizes[size].text}`}>
          <span className="text-foreground">Prep</span>
          <span className="gradient-text">AI</span>
        </span>
      )}
    </div>
  );
}
