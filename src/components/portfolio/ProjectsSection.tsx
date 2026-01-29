import { useState } from 'react';
import { Plus, ExternalLink, Github, Trash2, Edit2, FolderGit2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

interface ProjectsSectionProps {
  onProjectsChange?: (projects: Project[]) => void;
}

export function ProjectsSection({ onProjectsChange }: ProjectsSectionProps) {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with payment integration and admin dashboard.',
      techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example/ecommerce',
    },
    {
      id: '2',
      title: 'Weather App',
      description: 'Real-time weather application with location-based forecasts.',
      techStack: ['React', 'TypeScript', 'OpenWeather API'],
      liveUrl: 'https://weather.example.com',
    },
  ]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    techStack: '',
    liveUrl: '',
    githubUrl: '',
  });

  const handleOpenAdd = () => {
    setEditingProject(null);
    setFormData({ title: '', description: '', techStack: '', liveUrl: '', githubUrl: '' });
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      techStack: project.techStack.join(', '),
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    const projectData: Project = {
      id: editingProject?.id || Date.now().toString(),
      title: formData.title,
      description: formData.description,
      techStack: formData.techStack.split(',').map(s => s.trim()).filter(Boolean),
      liveUrl: formData.liveUrl || undefined,
      githubUrl: formData.githubUrl || undefined,
    };

    let newProjects: Project[];
    if (editingProject) {
      newProjects = projects.map(p => p.id === editingProject.id ? projectData : p);
    } else {
      newProjects = [...projects, projectData];
    }
    
    setProjects(newProjects);
    setIsDialogOpen(false);
    onProjectsChange?.(newProjects);
  };

  const handleDelete = (id: string) => {
    const newProjects = projects.filter(p => p.id !== id);
    setProjects(newProjects);
    onProjectsChange?.(newProjects);
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <FolderGit2 className="h-5 w-5 text-primary" />
          My Projects
        </h3>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={handleOpenAdd} className="bg-gradient-hero text-white">
              <Plus className="h-4 w-4 mr-1" /> Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingProject ? 'Edit Project' : 'Add New Project'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Project Title</Label>
                <Input
                  placeholder="My Awesome Project"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Describe what your project does..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-secondary/50 min-h-20"
                />
              </div>
              <div className="space-y-2">
                <Label>Tech Stack (comma-separated)</Label>
                <Input
                  placeholder="React, Node.js, MongoDB"
                  value={formData.techStack}
                  onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                  className="bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>Live Demo URL (optional)</Label>
                <Input
                  placeholder="https://myproject.com"
                  value={formData.liveUrl}
                  onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                  className="bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>GitHub URL (optional)</Label>
                <Input
                  placeholder="https://github.com/username/repo"
                  value={formData.githubUrl}
                  onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                  className="bg-secondary/50"
                />
              </div>
              <Button onClick={handleSave} className="w-full bg-gradient-hero text-white">
                {editingProject ? 'Update Project' : 'Add Project'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all border border-border/50 group"
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-sm">{project.title}</h4>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => handleOpenEdit(project)}>
                  <Edit2 className="h-3 w-3" />
                </Button>
                <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => handleDelete(project.id)}>
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{project.description}</p>
            <div className="flex flex-wrap gap-1 mb-3">
              {project.techStack.slice(0, 4).map((tech) => (
                <Badge key={tech} variant="secondary" className="text-[10px] px-2 py-0">
                  {tech}
                </Badge>
              ))}
              {project.techStack.length > 4 && (
                <Badge variant="secondary" className="text-[10px] px-2 py-0">
                  +{project.techStack.length - 4}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  <ExternalLink className="h-3 w-3" /> Live
                </a>
              )}
              {project.githubUrl && (
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <Github className="h-3 w-3" /> Code
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
