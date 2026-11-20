import { GraduationCap, Building2, Calendar, Award } from 'lucide-react';

interface EducationCardProps {
  profile: any;
}

export function EducationCard({
  profile,
}: EducationCardProps) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-primary" />
          Education
        </h3>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-border/50">
          <div className="p-3 rounded-xl bg-primary/10">
            <Building2 className="h-6 w-6 text-primary" />
          </div>

          <div className="flex-1">
            <h4 className="font-semibold">
              {profile?.college || "College Not Added"}
            </h4>

            <p className="text-sm text-muted-foreground">
              {profile?.degree || "Degree Not Added"}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-2">
              <span className="flex items-center gap-1 text-xs bg-secondary px-2 py-1 rounded-full">
                <Calendar className="h-3 w-3" />
                Class of {profile?.graduationYear || "N/A"}
              </span>

              <span className="flex items-center gap-1 text-xs bg-success/10 text-success px-2 py-1 rounded-full">
                <Award className="h-3 w-3" />
                CGPA: {profile?.cgpa || "N/A"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}