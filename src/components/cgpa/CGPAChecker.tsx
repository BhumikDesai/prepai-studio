import { useState } from 'react';
import { GraduationCap, Building2, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';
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

interface EligibilityResult {
  company: string;
  minCGPA: number;
  eligible: boolean;
  role: string;
}

export function CGPAChecker() {
  const [cgpa, setCgpa] = useState('');
  const [branch, setBranch] = useState('');
  const [collegeTier, setCollegeTier] = useState('');
  const [results, setResults] = useState<EligibilityResult[] | null>(null);

  const checkEligibility = () => {
    // Mock eligibility data - will be replaced with AI API
    const cgpaNum = parseFloat(cgpa);
    const mockResults: EligibilityResult[] = [
      { company: 'Google', minCGPA: 8.0, eligible: cgpaNum >= 8.0, role: 'SDE' },
      { company: 'Microsoft', minCGPA: 7.5, eligible: cgpaNum >= 7.5, role: 'SDE' },
      { company: 'Amazon', minCGPA: 7.0, eligible: cgpaNum >= 7.0, role: 'SDE' },
      { company: 'TCS', minCGPA: 6.0, eligible: cgpaNum >= 6.0, role: 'Systems Engineer' },
      { company: 'Infosys', minCGPA: 6.5, eligible: cgpaNum >= 6.5, role: 'Systems Engineer' },
      { company: 'Wipro', minCGPA: 6.0, eligible: cgpaNum >= 6.0, role: 'Project Engineer' },
    ];
    setResults(mockResults);
  };

  const eligibleCount = results?.filter(r => r.eligible).length || 0;
  const totalCount = results?.length || 0;

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-display font-semibold">CGPA Eligibility Checker</h3>
            <p className="text-sm text-muted-foreground">Find companies matching your profile</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="space-y-2">
            <Label>CGPA (out of 10)</Label>
            <Input 
              type="number" 
              step="0.1" 
              min="0" 
              max="10"
              placeholder="e.g., 7.5"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              className="bg-secondary/50"
            />
          </div>
          <div className="space-y-2">
            <Label>Branch</Label>
            <Select value={branch} onValueChange={setBranch}>
              <SelectTrigger className="bg-secondary/50">
                <SelectValue placeholder="Select branch" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="cse">Computer Science</SelectItem>
                <SelectItem value="it">Information Technology</SelectItem>
                <SelectItem value="ece">Electronics & Communication</SelectItem>
                <SelectItem value="ee">Electrical Engineering</SelectItem>
                <SelectItem value="me">Mechanical Engineering</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>College Tier</Label>
            <Select value={collegeTier} onValueChange={setCollegeTier}>
              <SelectTrigger className="bg-secondary/50">
                <SelectValue placeholder="Select tier" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="tier1">Tier 1 (IIT/NIT/IIIT)</SelectItem>
                <SelectItem value="tier2">Tier 2</SelectItem>
                <SelectItem value="tier3">Tier 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button 
          onClick={checkEligibility}
          className="w-full bg-gradient-hero text-white"
          disabled={!cgpa || !branch || !collegeTier}
        >
          Check Eligibility
        </Button>
      </div>

      {/* Results */}
      {results && (
        <div className="space-y-4 animate-fade-in">
          {/* Summary */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center">
                  <Building2 className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold">
                    {eligibleCount} / {totalCount}
                  </h3>
                  <p className="text-sm text-muted-foreground">Companies you're eligible for</p>
                </div>
              </div>
              <TrendingUp className={cn(
                "h-8 w-8",
                eligibleCount > totalCount / 2 ? "text-success" : "text-warning"
              )} />
            </div>
          </div>

          {/* Company List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((result) => (
              <div 
                key={result.company}
                className={cn(
                  "glass-card p-4 flex items-center justify-between",
                  result.eligible ? "border-success/20 bg-success/5" : "border-destructive/20 bg-destructive/5"
                )}
              >
                <div>
                  <h4 className="font-medium">{result.company}</h4>
                  <p className="text-sm text-muted-foreground">
                    {result.role} • Min CGPA: {result.minCGPA}
                  </p>
                </div>
                {result.eligible ? (
                  <CheckCircle className="h-6 w-6 text-success" />
                ) : (
                  <AlertCircle className="h-6 w-6 text-destructive" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
