import { useState, useEffect } from 'react';
import { GraduationCap, TrendingUp, Award } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CGPAWidgetProps {
  initialCgpa?: number;
  onCgpaChange?: (cgpa: number) => void;
  compact?: boolean;
}

export function CGPAWidget({
  initialCgpa = 0,
  onCgpaChange,
  compact = false,
}: CGPAWidgetProps) {
  const [cgpa, setCgpa] = useState(initialCgpa);
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(initialCgpa.toString());

  useEffect(() => {
    setCgpa(initialCgpa);
    setInputValue(initialCgpa.toString());
  }, [initialCgpa]);

  const getGradeColor = (value: number) => {
    if (value >= 9) return 'text-success';
    if (value >= 8) return 'text-primary';
    if (value >= 7) return 'text-warning';
    return 'text-destructive';
  };

  const getGradeLabel = (value: number) => {
    if (value >= 9) return 'Excellent';
    if (value >= 8) return 'Very Good';
    if (value >= 7) return 'Good';
    if (value >= 6) return 'Average';
    return 'Needs Improvement';
  };

  const handleSave = () => {
    const newValue = Math.min(
      10,
      Math.max(0, parseFloat(inputValue) || 0)
    );

    setCgpa(newValue);
    setIsEditing(false);

    onCgpaChange?.(newValue);
  };

  if (compact) {
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
        <div className="p-2 rounded-lg bg-primary/10">
          <GraduationCap className="h-5 w-5 text-primary" />
        </div>

        <div>
          <p className="text-xs text-muted-foreground">
            CGPA
          </p>

          <p
            className={cn(
              'text-lg font-bold',
              getGradeColor(cgpa)
            )}
          >
            {cgpa.toFixed(2)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-primary" />
          CGPA Tracker
        </h3>

        {!isEditing && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </Button>
        )}
      </div>

      <div className="flex flex-col items-center py-4">
        {isEditing ? (
          <div className="flex items-center gap-3">
            <Input
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={inputValue}
              onChange={(e) =>
                setInputValue(e.target.value)
              }
              className="w-24 text-center text-2xl font-bold bg-secondary/50"
            />

            <Button
              onClick={handleSave}
              className="bg-gradient-hero text-white"
            >
              Save
            </Button>
          </div>
        ) : (
          <>
            <div
              className={cn(
                'text-5xl font-bold mb-2',
                getGradeColor(cgpa)
              )}
            >
              {cgpa.toFixed(2)}
            </div>

            <span className="text-sm text-muted-foreground">
              out of 10.0
            </span>
          </>
        )}
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Award
            className={cn(
              'h-4 w-4',
              getGradeColor(cgpa)
            )}
          />

          <span
            className={cn(
              'text-sm font-medium',
              getGradeColor(cgpa)
            )}
          >
            {getGradeLabel(cgpa)}
          </span>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <TrendingUp className="h-3 w-3" />
          <span>Track your progress</span>
        </div>
      </div>
    </div>
  );
}