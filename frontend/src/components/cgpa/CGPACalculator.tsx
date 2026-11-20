import { useState } from 'react';
import { Plus, Trash2, Calculator, GraduationCap, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface Subject {
  id: string;
  name: string;
  credits: number;
  grade: string;
}

const gradePoints: Record<string, number> = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'D': 4,
  'F': 0,
};

const gradeOptions = Object.keys(gradePoints);

export function CGPACalculator() {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: '1', name: '', credits: 3, grade: '' },
    { id: '2', name: '', credits: 3, grade: '' },
    { id: '3', name: '', credits: 3, grade: '' },
  ]);
  const [calculatedCGPA, setCalculatedCGPA] = useState<number | null>(null);

  const addSubject = () => {
    const newId = Date.now().toString();
    setSubjects([...subjects, { id: newId, name: '', credits: 3, grade: '' }]);
  };

  const removeSubject = (id: string) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter(s => s.id !== id));
    }
  };

  const updateSubject = (id: string, field: keyof Subject, value: string | number) => {
    setSubjects(subjects.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  const calculateCGPA = () => {
    const validSubjects = subjects.filter(s => s.grade && s.credits > 0);
    if (validSubjects.length === 0) return;

    let totalCredits = 0;
    let totalPoints = 0;

    validSubjects.forEach(subject => {
      const points = gradePoints[subject.grade] || 0;
      totalCredits += subject.credits;
      totalPoints += points * subject.credits;
    });

    const cgpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    setCalculatedCGPA(Math.round(cgpa * 100) / 100);
  };

  const resetCalculator = () => {
    setSubjects([
      { id: '1', name: '', credits: 3, grade: '' },
      { id: '2', name: '', credits: 3, grade: '' },
      { id: '3', name: '', credits: 3, grade: '' },
    ]);
    setCalculatedCGPA(null);
  };

  const getGradeColor = (cgpa: number) => {
    if (cgpa >= 9) return 'text-success';
    if (cgpa >= 8) return 'text-primary';
    if (cgpa >= 7) return 'text-warning';
    if (cgpa >= 5) return 'text-accent';
    return 'text-destructive';
  };

  const getGradeLabel = (cgpa: number) => {
    if (cgpa >= 9) return 'Outstanding';
    if (cgpa >= 8) return 'Excellent';
    if (cgpa >= 7) return 'Very Good';
    if (cgpa >= 6) return 'Good';
    if (cgpa >= 5) return 'Average';
    return 'Below Average';
  };

  return (
    <div className="space-y-6">
      {/* Calculator Card */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calculator className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold">CGPA Calculator</h3>
              <p className="text-sm text-muted-foreground">Enter your subjects and grades</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={resetCalculator}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>

        {/* Subjects Table */}
        <div className="space-y-3">
          {/* Header */}
          <div className="grid grid-cols-12 gap-3 px-2 text-sm font-medium text-muted-foreground">
            <div className="col-span-5">Subject Name</div>
            <div className="col-span-3">Credits</div>
            <div className="col-span-3">Grade</div>
            <div className="col-span-1"></div>
          </div>

          {/* Subject Rows */}
          {subjects.map((subject, index) => (
            <div 
              key={subject.id} 
              className="grid grid-cols-12 gap-3 items-center p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <div className="col-span-5">
                <Input
                  placeholder={`Subject ${index + 1}`}
                  value={subject.name}
                  onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                  className="bg-background/50"
                />
              </div>
              <div className="col-span-3">
                <Input
                  type="number"
                  min="1"
                  max="10"
                  placeholder="Credits"
                  value={subject.credits || ''}
                  onChange={(e) => updateSubject(subject.id, 'credits', parseInt(e.target.value) || 0)}
                  className="bg-background/50"
                />
              </div>
              <div className="col-span-3">
                <Select 
                  value={subject.grade} 
                  onValueChange={(value) => updateSubject(subject.id, 'grade', value)}
                >
                  <SelectTrigger className="bg-background/50">
                    <SelectValue placeholder="Grade" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {gradeOptions.map((grade) => (
                      <SelectItem key={grade} value={grade}>
                        {grade} ({gradePoints[grade]} pts)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-1 flex justify-center">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeSubject(subject.id)}
                  disabled={subjects.length === 1}
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Subject Button */}
        <Button
          variant="outline"
          className="w-full mt-4 border-dashed"
          onClick={addSubject}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Subject
        </Button>

        {/* Calculate Button */}
        <Button
          className="w-full mt-4 bg-gradient-hero text-white"
          onClick={calculateCGPA}
          disabled={subjects.every(s => !s.grade)}
        >
          <Calculator className="h-4 w-4 mr-2" />
          Calculate CGPA
        </Button>
      </div>

      {/* Result Card */}
      {calculatedCGPA !== null && (
        <div className="glass-card p-6 animate-fade-in">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-32 h-32 rounded-full bg-gradient-hero p-1 flex-shrink-0">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <div className="text-center">
                  <span className={cn("text-4xl font-bold font-display", getGradeColor(calculatedCGPA))}>
                    {calculatedCGPA.toFixed(2)}
                  </span>
                  <p className="text-xs text-muted-foreground mt-1">out of 10</p>
                </div>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                <GraduationCap className={cn("h-6 w-6", getGradeColor(calculatedCGPA))} />
                <span className={cn("text-xl font-semibold", getGradeColor(calculatedCGPA))}>
                  {getGradeLabel(calculatedCGPA)}
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                Based on {subjects.filter(s => s.grade).length} subjects with{' '}
                {subjects.filter(s => s.grade).reduce((sum, s) => sum + s.credits, 0)} total credits
              </p>
              <div className="mt-4 grid grid-cols-3 gap-4">
                <div className="p-3 rounded-lg bg-secondary/50 text-center">
                  <p className="text-2xl font-bold">{subjects.filter(s => s.grade).length}</p>
                  <p className="text-xs text-muted-foreground">Subjects</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary/50 text-center">
                  <p className="text-2xl font-bold">
                    {subjects.filter(s => s.grade).reduce((sum, s) => sum + s.credits, 0)}
                  </p>
                  <p className="text-xs text-muted-foreground">Total Credits</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary/50 text-center">
                  <p className="text-2xl font-bold">
                    {subjects.filter(s => s.grade).reduce((sum, s) => sum + (gradePoints[s.grade] || 0) * s.credits, 0)}
                  </p>
                  <p className="text-xs text-muted-foreground">Grade Points</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grade Reference */}
      <div className="glass-card p-6">
        <h4 className="font-display font-semibold mb-4">Grade Reference</h4>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {gradeOptions.map((grade) => (
            <div 
              key={grade}
              className="p-3 rounded-lg bg-secondary/50 text-center"
            >
              <p className="font-bold text-lg">{grade}</p>
              <p className="text-xs text-muted-foreground">{gradePoints[grade]} pts</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
