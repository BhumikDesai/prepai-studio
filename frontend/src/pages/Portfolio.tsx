import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { CGPAWidget } from '@/components/portfolio/CGPAWidget';
import { SocialConnections } from '@/components/portfolio/SocialConnections';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { SkillsSection } from '@/components/portfolio/SkillsSection';
import { EducationCard } from '@/components/portfolio/EducationCard';
import { Button } from '@/components/ui/button';
import { Eye, Download, Share2, User, Mail, MapPin, Briefcase } from 'lucide-react';
import { useEffect, useState } from "react";
import { getProfile } from "@/services/userservice";

export default function Portfolio() {
  const [profile, setProfile] =
    useState<any>({});
  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <DashboardLayout title="My Portfolio">
      <div className="space-y-6">
        {/* Header Card */}
        <div className="glass-card p-6 bg-gradient-to-r from-primary/10 via-accent/5 to-transparent">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-hero flex items-center justify-center shadow-lg">
                <User className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold">
                  {profile?.name || "User"}
                </h2>
                <p className="text-muted-foreground flex items-center gap-2">
                  <Briefcase className="h-4 w-4" />
                  {profile?.headline || "Aspiring Software Developer"}
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Mail className="h-3 w-3" /> {profile?.email || "No Email"}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {profile?.location || "India"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2">
                <Eye className="h-4 w-4" /> Preview
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" /> Export PDF
              </Button>
              <Button className="bg-gradient-hero text-white gap-2">
                <Share2 className="h-4 w-4" /> Share Portfolio
              </Button>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <CGPAWidget
              initialCgpa={
                Number(profile?.cgpa) || 0
              }
            />
            <SocialConnections
              profile={profile}
            />
          </div>

          {/* Right Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            <EducationCard profile={profile} />
            <SkillsSection />
            <ProjectsSection />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
