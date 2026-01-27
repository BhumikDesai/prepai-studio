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

export default function Profile() {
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
              <h2 className="text-2xl font-display font-bold">John Doe</h2>
              <p className="text-muted-foreground">john.doe@email.com</p>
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
              <Input defaultValue="John" className="bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>Last Name</Label>
              <Input defaultValue="Doe" className="bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="john.doe@email.com" type="email" className="bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input defaultValue="+91 9876543210" className="bg-secondary/50" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Bio</Label>
              <Textarea 
                defaultValue="Aspiring software developer with a passion for building scalable web applications."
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
              <Input placeholder="Enter company name" className="bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>LinkedIn Profile</Label>
              <Input placeholder="https://linkedin.com/in/username" className="bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>GitHub Profile</Label>
              <Input placeholder="https://github.com/username" className="bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>Portfolio Website</Label>
              <Input placeholder="https://yourportfolio.com" className="bg-secondary/50" />
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-lg mb-6">Education</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>College/University</Label>
              <Input defaultValue="ABC University" className="bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>Degree</Label>
              <Input defaultValue="B.Tech in Computer Science" className="bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>CGPA</Label>
              <Input defaultValue="8.5" type="number" step="0.1" className="bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>Graduation Year</Label>
              <Select defaultValue="2024">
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
          <Button className="bg-gradient-hero text-white px-8">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
