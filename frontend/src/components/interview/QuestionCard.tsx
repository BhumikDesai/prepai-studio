import { useState } from 'react';
import { ChevronDown, ChevronUp, Bookmark, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  id: string;
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  isBookmarked?: boolean;
}

export function QuestionCard({ 
  id, 
  question, 
  answer, 
  difficulty, 
  category,
  isBookmarked = false 
}: QuestionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [bookmarked, setBookmarked] = useState(isBookmarked);

  const getDifficultyStyles = () => {
    switch (difficulty) {
      case 'easy':
        return 'badge-easy';
      case 'medium':
        return 'badge-medium';
      case 'hard':
        return 'badge-hard';
    }
  };

  return (
    <div className="question-card">
      <div 
        className="flex items-start justify-between gap-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge variant="outline" className={getDifficultyStyles()}>
              {difficulty}
            </Badge>
            <Badge variant="outline" className="bg-secondary/50">
              {category}
            </Badge>
          </div>
          <h3 className="font-medium text-base leading-relaxed">{question}</h3>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              setBookmarked(!bookmarked);
            }}
          >
            <Bookmark className={cn(
              "h-4 w-4",
              bookmarked ? "fill-primary text-primary" : "text-muted-foreground"
            )} />
          </Button>
          <div className="h-8 w-8 flex items-center justify-center">
            {isExpanded ? (
              <ChevronUp className="h-5 w-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border animate-fade-in">
          <div className="bg-secondary/30 rounded-lg p-4">
            <h4 className="text-sm font-medium text-primary mb-2">Model Answer</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{answer}</p>
          </div>
          <div className="flex items-center justify-end gap-2 mt-4">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button size="sm" className="bg-gradient-hero text-white">
              Practice This
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
