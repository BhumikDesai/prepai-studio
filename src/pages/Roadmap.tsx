import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { RoadmapTimeline } from '@/components/roadmap/RoadmapTimeline';
import { CGPAChecker } from '@/components/cgpa/CGPAChecker';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, GraduationCap, Sparkles, Download } from 'lucide-react';

const roadmapItems = [
  {
    id: '1',
    week: 1,
    title: 'Foundation & Resume',
    description: 'Start with the basics - polish your resume and set up your preparation environment.',
    tasks: [
      'Complete resume analysis and fix all issues',
      'Set up coding environment',
      'Review fundamental data structures',
      'Practice 5 easy array problems',
    ],
    status: 'completed' as const,
  },
  {
    id: '2',
    week: 2,
    title: 'Data Structures Deep Dive',
    description: 'Master essential data structures used in technical interviews.',
    tasks: [
      'Arrays and Strings (10 problems)',
      'Linked Lists (8 problems)',
      'Stacks and Queues (6 problems)',
      'Hash Tables (8 problems)',
    ],
    status: 'current' as const,
  },
  {
    id: '3',
    week: 3,
    title: 'Algorithms Fundamentals',
    description: 'Learn and practice core algorithmic techniques.',
    tasks: [
      'Sorting algorithms implementation',
      'Binary search variations',
      'Two pointers technique',
      'Sliding window problems',
    ],
    status: 'upcoming' as const,
  },
  {
    id: '4',
    week: 4,
    title: 'Trees and Graphs',
    description: 'Master tree and graph-based problems.',
    tasks: [
      'Binary tree traversals',
      'BST operations',
      'Graph BFS/DFS',
      'Shortest path algorithms',
    ],
    status: 'upcoming' as const,
  },
  {
    id: '5',
    week: 5,
    title: 'Dynamic Programming',
    description: 'Tackle the most challenging interview topic.',
    tasks: [
      'DP fundamentals and patterns',
      '1D DP problems',
      '2D DP problems',
      'Classic DP (Knapsack, LCS, etc.)',
    ],
    status: 'locked' as const,
  },
  {
    id: '6',
    week: 6,
    title: 'System Design Basics',
    description: 'Learn to design scalable systems.',
    tasks: [
      'Scalability fundamentals',
      'Database design',
      'Caching strategies',
      'Design a URL shortener',
    ],
    status: 'locked' as const,
  },
];

export default function Roadmap() {
  return (
    <DashboardLayout title="Prep Roadmap">
      <div className="space-y-6">
        {/* Header */}
        <div className="glass-card p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-lg">Your Personalized Roadmap</h2>
                <p className="text-sm text-muted-foreground">
                  AI-generated 6-week prep plan based on your resume and goals
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Sync Calendar
              </Button>
              <Button className="bg-gradient-hero text-white">
                <Download className="h-4 w-4 mr-2" />
                Export Plan
              </Button>
            </div>
          </div>

          {/* Progress Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-primary">Week 2</div>
              <div className="text-sm text-muted-foreground">Current Week</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-success">1/6</div>
              <div className="text-sm text-muted-foreground">Weeks Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-warning">33%</div>
              <div className="text-sm text-muted-foreground">Overall Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-accent">28 days</div>
              <div className="text-sm text-muted-foreground">Until Target</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="bg-secondary/50 p-1">
            <TabsTrigger value="roadmap" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Roadmap
            </TabsTrigger>
            <TabsTrigger value="cgpa" className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              CGPA Checker
            </TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap">
            <RoadmapTimeline items={roadmapItems} />
          </TabsContent>

          <TabsContent value="cgpa">
            <CGPAChecker />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
