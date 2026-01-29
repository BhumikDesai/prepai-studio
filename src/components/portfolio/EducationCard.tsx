import { useState } from 'react';
import { GraduationCap, Building2, Calendar, Award, Edit2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Education {
  college: string;
  degree: string;
  branch: string;
  cgpa: number;
  graduationYear: string;
  tier: string;
}

interface EducationCardProps {
  onEducationChange?: (education: Education) => void;
}

export function EducationCard({ onEducationChange }: EducationCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [education, setEducation] = useState<Education>({
    college: 'ABC University',
    degree: 'B.Tech',
    branch: 'Computer Science',
    cgpa: 8.5,
    graduationYear: '2024',
    tier: 'tier2',
  });

  const handleSave = () => {
    setIsEditing(false);
    onEducationChange?.(education);
  };

  const tierLabels: Record<string, string> = {
    tier1: 'Tier 1 (IITs, NITs, BITS)',
    tier2: 'Tier 2 (Good State/Private)',
    tier3: 'Tier 3 (Other)',
  };

  if (isEditing) {
    return (
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display font-semibold flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            Education Details
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>College/University</Label>
            <Input
              value={education.college}
              onChange={(e) => setEducation({ ...education, college: e.target.value })}
              className="bg-secondary/50"
            />
          </div>
          <div className="space-y-2">
            <Label>Degree</Label>
            <Input
              value={education.degree}
              onChange={(e) => setEducation({ ...education, degree: e.target.value })}
              className="bg-secondary/50"
            />
          </div>
          <div className="space-y-2">
            <Label>Branch/Major</Label>
            <Input
              value={education.branch}
              onChange={(e) => setEducation({ ...education, branch: e.target.value })}
              className="bg-secondary/50"
            />
          </div>
          <div className="space-y-2">
            <Label>CGPA</Label>
            <Input
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={education.cgpa}
              onChange={(e) => setEducation({ ...education, cgpa: parseFloat(e.target.value) || 0 })}
              className="bg-secondary/50"
            />
          </div>
          <div className="space-y-2">
            <Label>Graduation Year</Label>
            <Select value={education.graduationYear} onValueChange={(v) => setEducation({ ...education, graduationYear: v })}>
              <SelectTrigger className="bg-secondary/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {['2022', '2023', '2024', '2025', '2026', '2027'].map(year => (
                  <SelectItem key={year} value={year}>{year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>College Tier</Label>
            <Select value={education.tier} onValueChange={(v) => setEducation({ ...education, tier: v })}>
              <SelectTrigger className="bg-secondary/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="tier1">Tier 1 (IITs, NITs, BITS)</SelectItem>
                <SelectItem value="tier2">Tier 2 (Good State/Private)</SelectItem>
                <SelectItem value="tier3">Tier 3 (Other)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="flex gap-2 mt-4">
          <Button onClick={handleSave} className="bg-gradient-hero text-white">Save Changes</Button>
          <Button variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-primary" />
          Education
        </h3>
        <Button size="sm" variant="ghost" onClick={() => setIsEditing(true)}>
          <Edit2 className="h-4 w-4 mr-1" /> Edit
        </Button>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-border/50">
          <div className="p-3 rounded-xl bg-primary/10">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold">{education.college}</h4>
            <p className="text-sm text-muted-foreground">
              {education.degree} in {education.branch}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <span className="flex items-center gap-1 text-xs bg-secondary px-2 py-1 rounded-full">
                <Calendar className="h-3 w-3" />
                Class of {education.graduationYear}
              </span>
              <span className="flex items-center gap-1 text-xs bg-success/10 text-success px-2 py-1 rounded-full">
                <Award className="h-3 w-3" />
                CGPA: {education.cgpa.toFixed(2)}
              </span>
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                {tierLabels[education.tier]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
