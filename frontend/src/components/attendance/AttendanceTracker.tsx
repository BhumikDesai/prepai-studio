import { useState } from 'react';
import { Plus, Trash2, Calendar, CheckCircle, XCircle, AlertTriangle, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface Subject {
  id: string;
  name: string;
  totalClasses: number;
  attendedClasses: number;
}

export function AttendanceTracker() {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: '1', name: 'Data Structures', totalClasses: 30, attendedClasses: 27 },
    { id: '2', name: 'Database Systems', totalClasses: 25, attendedClasses: 20 },
    { id: '3', name: 'Operating Systems', totalClasses: 28, attendedClasses: 25 },
  ]);

  const addSubject = () => {
    const newId = Date.now().toString();
    setSubjects([...subjects, { id: newId, name: '', totalClasses: 0, attendedClasses: 0 }]);
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const updateSubject = (id: string, field: keyof Subject, value: string | number) => {
    setSubjects(subjects.map(s => {
      if (s.id === id) {
        const updated = { ...s, [field]: value };
        // Ensure attended doesn't exceed total
        if (field === 'totalClasses' && updated.attendedClasses > updated.totalClasses) {
          updated.attendedClasses = updated.totalClasses;
        }
        return updated;
      }
      return s;
    }));
  };

  const incrementAttendance = (id: string) => {
    setSubjects(subjects.map(s => {
      if (s.id === id && s.attendedClasses < s.totalClasses) {
        return { ...s, attendedClasses: s.attendedClasses + 1 };
      }
      return s;
    }));
  };

  const decrementAttendance = (id: string) => {
    setSubjects(subjects.map(s => {
      if (s.id === id && s.attendedClasses > 0) {
        return { ...s, attendedClasses: s.attendedClasses - 1 };
      }
      return s;
    }));
  };

  const incrementTotal = (id: string) => {
    setSubjects(subjects.map(s => {
      if (s.id === id) {
        return { ...s, totalClasses: s.totalClasses + 1 };
      }
      return s;
    }));
  };

  const getAttendancePercentage = (attended: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((attended / total) * 100);
  };

  const getStatusColor = (percentage: number) => {
    if (percentage >= 75) return 'text-success';
    if (percentage >= 65) return 'text-warning';
    return 'text-destructive';
  };

  const getStatusBg = (percentage: number) => {
    if (percentage >= 75) return 'bg-success';
    if (percentage >= 65) return 'bg-warning';
    return 'bg-destructive';
  };

  const getClassesNeeded = (attended: number, total: number, targetPercentage: number = 75) => {
    const currentPercentage = getAttendancePercentage(attended, total);
    if (currentPercentage >= targetPercentage) return 0;
    
    // Calculate classes needed to reach target
    // (attended + x) / (total + x) >= targetPercentage/100
    // attended + x >= targetPercentage/100 * (total + x)
    // attended + x >= 0.75 * total + 0.75 * x
    // 0.25 * x >= 0.75 * total - attended
    // x >= (0.75 * total - attended) / 0.25
    const needed = Math.ceil((targetPercentage / 100 * total - attended) / (1 - targetPercentage / 100));
    return Math.max(0, needed);
  };

  const getClassesCanSkip = (attended: number, total: number, targetPercentage: number = 75) => {
    const currentPercentage = getAttendancePercentage(attended, total);
    if (currentPercentage < targetPercentage) return 0;
    
    // Calculate how many classes can be skipped
    let canSkip = 0;
    let tempTotal = total;
    let tempAttended = attended;
    
    while (getAttendancePercentage(tempAttended, tempTotal + 1) >= targetPercentage) {
      tempTotal++;
      canSkip++;
    }
    
    return canSkip;
  };

  // Overall stats
  const totalAttended = subjects.reduce((sum, s) => sum + s.attendedClasses, 0);
  const totalClasses = subjects.reduce((sum, s) => sum + s.totalClasses, 0);
  const overallPercentage = getAttendancePercentage(totalAttended, totalClasses);

  return (
    <div className="space-y-6">
      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-6 col-span-1 md:col-span-2">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-hero p-1 flex-shrink-0">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <span className={cn("text-2xl font-bold font-display", getStatusColor(overallPercentage))}>
                  {overallPercentage}%
                </span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-display font-semibold text-lg">Overall Attendance</h3>
              <p className="text-sm text-muted-foreground">
                {totalAttended} / {totalClasses} classes attended
              </p>
              <Progress 
                value={overallPercentage} 
                className="mt-2 h-2"
              />
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="h-5 w-5 text-success" />
            <span className="text-sm text-muted-foreground">Present</span>
          </div>
          <p className="text-3xl font-bold font-display">{totalAttended}</p>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <XCircle className="h-5 w-5 text-destructive" />
            <span className="text-sm text-muted-foreground">Absent</span>
          </div>
          <p className="text-3xl font-bold font-display">{totalClasses - totalAttended}</p>
        </div>
      </div>

      {/* Subject List */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold">Subject-wise Attendance</h3>
              <p className="text-sm text-muted-foreground">Track each subject individually</p>
            </div>
          </div>
          <Button onClick={addSubject} className="bg-gradient-hero text-white">
            <Plus className="h-4 w-4 mr-2" />
            Add Subject
          </Button>
        </div>

        <div className="space-y-4">
          {subjects.map((subject) => {
            const percentage = getAttendancePercentage(subject.attendedClasses, subject.totalClasses);
            const classesNeeded = getClassesNeeded(subject.attendedClasses, subject.totalClasses);
            const canSkip = getClassesCanSkip(subject.attendedClasses, subject.totalClasses);
            
            return (
              <div 
                key={subject.id}
                className="p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Subject Name */}
                  <div className="flex-1">
                    <Input
                      placeholder="Subject Name"
                      value={subject.name}
                      onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                      className="bg-background/50 mb-3"
                    />
                    <div className="flex items-center gap-2">
                      <Progress 
                        value={percentage} 
                        className="flex-1 h-2"
                      />
                      <span className={cn("text-sm font-bold min-w-[3rem]", getStatusColor(percentage))}>
                        {percentage}%
                      </span>
                    </div>
                  </div>

                  {/* Attendance Controls */}
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Attended</p>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => decrementAttendance(subject.id)}
                          disabled={subject.attendedClasses === 0}
                        >
                          -
                        </Button>
                        <span className="w-10 text-center font-bold">{subject.attendedClasses}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => incrementAttendance(subject.id)}
                          disabled={subject.attendedClasses >= subject.totalClasses}
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Total</p>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateSubject(subject.id, 'totalClasses', Math.max(0, subject.totalClasses - 1))}
                          disabled={subject.totalClasses === 0}
                        >
                          -
                        </Button>
                        <span className="w-10 text-center font-bold">{subject.totalClasses}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => incrementTotal(subject.id)}
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeSubject(subject.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Status Message */}
                <div className="mt-3 flex items-center gap-2">
                  {percentage >= 75 ? (
                    <>
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span className="text-sm text-success">
                        Safe! You can skip {canSkip} more {canSkip === 1 ? 'class' : 'classes'}
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-4 w-4 text-warning" />
                      <span className="text-sm text-warning">
                        Attend {classesNeeded} consecutive {classesNeeded === 1 ? 'class' : 'classes'} to reach 75%
                      </span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {subjects.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No subjects added yet. Click "Add Subject" to start tracking.</p>
          </div>
        )}
      </div>
    </div>
  );
}
