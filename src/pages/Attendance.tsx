import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { AttendanceTracker } from '@/components/attendance/AttendanceTracker';
import { Calendar, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

export default function AttendancePage() {
  return (
    <DashboardLayout title="Attendance Tracker">
      <div className="space-y-6">
        {/* Header */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
              <Calendar className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-lg">Attendance Management</h2>
              <p className="text-sm text-muted-foreground">
                Track your classes and maintain 75% attendance
              </p>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 rounded-lg bg-success/5 border border-success/20">
              <CheckCircle className="h-6 w-6 text-success mb-2" />
              <h4 className="font-medium text-sm">75%+ Safe Zone</h4>
              <p className="text-xs text-muted-foreground">Maintain above 75% to avoid attendance shortage</p>
            </div>
            <div className="p-4 rounded-lg bg-warning/5 border border-warning/20">
              <AlertTriangle className="h-6 w-6 text-warning mb-2" />
              <h4 className="font-medium text-sm">65-75% Warning</h4>
              <p className="text-xs text-muted-foreground">Attend more classes to stay safe</p>
            </div>
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <TrendingUp className="h-6 w-6 text-primary mb-2" />
              <h4 className="font-medium text-sm">Smart Tracking</h4>
              <p className="text-xs text-muted-foreground">Know exactly how many classes you can skip</p>
            </div>
          </div>
        </div>

        {/* Attendance Tracker Component */}
        <AttendanceTracker />
      </div>
    </DashboardLayout>
  );
}
