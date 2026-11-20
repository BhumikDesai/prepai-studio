import { useState } from 'react';
import { Plus, X, Sparkles, Code2, Database, Palette, Terminal, Cloud } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface Skill {
  id: string;
  name: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

const categories = [
  { value: 'frontend', label: 'Frontend', icon: Code2, color: 'bg-blue-500/10 text-blue-500' },
  { value: 'backend', label: 'Backend', icon: Terminal, color: 'bg-green-500/10 text-green-500' },
  { value: 'database', label: 'Database', icon: Database, color: 'bg-orange-500/10 text-orange-500' },
  { value: 'design', label: 'Design', icon: Palette, color: 'bg-pink-500/10 text-pink-500' },
  { value: 'cloud', label: 'Cloud/DevOps', icon: Cloud, color: 'bg-purple-500/10 text-purple-500' },
  { value: 'other', label: 'Other', icon: Sparkles, color: 'bg-gray-500/10 text-gray-500' },
];

const levelColors = {
  beginner: 'bg-muted text-muted-foreground',
  intermediate: 'bg-warning/10 text-warning',
  advanced: 'bg-primary/10 text-primary',
  expert: 'bg-success/10 text-success',
};

interface SkillsSectionProps {
  onSkillsChange?: (skills: Skill[]) => void;
}

export function SkillsSection({ onSkillsChange }: SkillsSectionProps) {
  const [skills, setSkills] = useState<Skill[]>([
    { id: '1', name: 'React', category: 'frontend', level: 'advanced' },
    { id: '2', name: 'TypeScript', category: 'frontend', level: 'advanced' },
    { id: '3', name: 'Node.js', category: 'backend', level: 'intermediate' },
    { id: '4', name: 'PostgreSQL', category: 'database', level: 'intermediate' },
    { id: '5', name: 'Tailwind CSS', category: 'frontend', level: 'expert' },
    { id: '6', name: 'Figma', category: 'design', level: 'intermediate' },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newSkill, setNewSkill] = useState<{ name: string; category: string; level: Skill['level'] }>({ name: '', category: 'frontend', level: 'intermediate' });

  const handleAdd = () => {
    if (!newSkill.name.trim()) return;
    
    const skill: Skill = {
      id: Date.now().toString(),
      name: newSkill.name.trim(),
      category: newSkill.category,
      level: newSkill.level,
    };
    
    const newSkills = [...skills, skill];
    setSkills(newSkills);
    setNewSkill({ name: '', category: 'frontend', level: 'intermediate' });
    setIsAdding(false);
    onSkillsChange?.(newSkills);
  };

  const handleRemove = (id: string) => {
    const newSkills = skills.filter(s => s.id !== id);
    setSkills(newSkills);
    onSkillsChange?.(newSkills);
  };

  const groupedSkills = categories.map(cat => ({
    ...cat,
    skills: skills.filter(s => s.category === cat.value),
  })).filter(cat => cat.skills.length > 0);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Skills & Technologies
        </h3>
        {!isAdding && (
          <Button size="sm" onClick={() => setIsAdding(true)} className="bg-gradient-hero text-white">
            <Plus className="h-4 w-4 mr-1" /> Add Skill
          </Button>
        )}
      </div>

      {isAdding && (
        <div className="p-4 rounded-lg bg-secondary/30 mb-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Input
              placeholder="Skill name (e.g., Python)"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              className="bg-background"
            />
            <Select 
              value={newSkill.category} 
              onValueChange={(v) => setNewSkill({ ...newSkill, category: v })}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {categories.map(cat => (
                  <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select 
              value={newSkill.level} 
              onValueChange={(v) => setNewSkill({ ...newSkill, level: v as Skill['level'] })}
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
                <SelectItem value="expert">Expert</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAdd} size="sm" className="bg-gradient-hero text-white">
              Add
            </Button>
            <Button onClick={() => setIsAdding(false)} size="sm" variant="ghost">
              Cancel
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {groupedSkills.map((category) => {
          const Icon = category.icon;
          return (
            <div key={category.value}>
              <div className="flex items-center gap-2 mb-2">
                <div className={cn("p-1 rounded", category.color)}>
                  <Icon className="h-3 w-3" />
                </div>
                <span className="text-xs font-medium text-muted-foreground">{category.label}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill.id} 
                    variant="outline"
                    className={cn(
                      "px-3 py-1 flex items-center gap-2 group cursor-default",
                      levelColors[skill.level]
                    )}
                  >
                    <span>{skill.name}</span>
                    <button 
                      onClick={() => handleRemove(skill.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
