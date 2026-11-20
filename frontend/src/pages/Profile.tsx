import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { User, Camera, Save, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import {
  getProfile,
  updateProfile
} from "@/services/userservice";

import { useEffect, useState } from "react";

export default function Profile() {
  const [profile, setProfile] = useState<any>({
    name: "",
    email: "",
    phone: "",
    bio: "",
    college: "",
    degree: "",
    cgpa: "",
    graduationYear: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
  });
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

  const handleSave = async () => {
    try {
      await updateProfile(profile);

      alert("Profile Updated Successfully");
    } catch (error) {
      console.log(error);

      alert("Failed To Update");
    }
  };
  return (
    <DashboardLayout title="Profile">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className="glass-card p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-hero flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
              <Button
                size="icon"
                className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-secondary border border-border"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-display font-bold">
                {profile.name}
              </h2>
              <p className="text-muted-foreground">
                {profile.email}
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3">
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  Software Developer
                </span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <GraduationCap className="h-4 w-4" />
                  B.Tech CSE
                </span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  Bangalore, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-lg mb-6">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>First Name</Label>
              <Input
                value={profile.name || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    name: e.target.value,
                  })
                }
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Last Name</Label>
              <Input
                value={profile.name || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    name: e.target.value,
                  })
                }
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                value={profile.email || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    email: e.target.value,
                  })
                }
                type="email"
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input
                value={profile.phone || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    phone: e.target.value,
                  })
                }
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Bio</Label>
              <Textarea
                value={profile.bio || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    bio: e.target.value,
                  })
                }
                className="bg-secondary/50 min-h-24"
              />
            </div>
          </div>
        </div>

        {/* Professional Information */}
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-lg mb-6">Professional Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Target Role</Label>
              <Select defaultValue="frontend">
                <SelectTrigger className="bg-secondary/50">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="frontend">Frontend Developer</SelectItem>
                  <SelectItem value="backend">Backend Developer</SelectItem>
                  <SelectItem value="fullstack">Full Stack Developer</SelectItem>
                  <SelectItem value="ml">ML Engineer</SelectItem>
                  <SelectItem value="devops">DevOps Engineer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Experience Level</Label>
              <Select defaultValue="fresher">
                <SelectTrigger className="bg-secondary/50">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="fresher">Fresher (0-1 years)</SelectItem>
                  <SelectItem value="junior">Junior (1-3 years)</SelectItem>
                  <SelectItem value="mid">Mid (3-5 years)</SelectItem>
                  <SelectItem value="senior">Senior (5+ years)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Current Company</Label>
              <Input
                value={profile.company || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    company: e.target.value,
                  })
                }
                placeholder="Enter company name"
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>LinkedIn Profile</Label>
              <Input
                value={profile.linkedin || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    linkedin: e.target.value,
                  })
                }
                placeholder="https://linkedin.com/in/username"
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>GitHub Profile</Label>
              <Input
                value={profile.github || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    github: e.target.value,
                  })
                }
                placeholder="https://github.com/username"
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Portfolio Website</Label>
              <Input
                value={profile.portfolio || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    portfolio: e.target.value,
                  })
                }
                placeholder="https://yourportfolio.com"
                className="bg-secondary/50"
              />
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-lg mb-6">Education</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>College/University</Label>
              <Input
                value={profile.college || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    college: e.target.value,
                  })
                }
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Degree</Label>
              <Input
                value={profile.degree || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    degree: e.target.value,
                  })
                }
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>CGPA</Label>
              <Input
                value={profile.cgpa || ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    cgpa: e.target.value,
                  })
                }
                type="number"
                step="0.1"
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Graduation Year</Label>
              <Select
                value={profile.graduationYear || "2024"}
                onValueChange={(value) =>
                  setProfile({
                    ...profile,
                    graduationYear: value,
                  })
                }
              >
                <SelectTrigger className="bg-secondary/50">
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2025">2025</SelectItem>
                  <SelectItem value="2026">2026</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            className="bg-gradient-hero text-white px-8"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
