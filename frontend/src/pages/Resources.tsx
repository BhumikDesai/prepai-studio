import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { VideoCard } from '@/components/resources/VideoCard';
import { ResourceLink } from '@/components/resources/ResourceLink';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Search, Video, Link2, BookOpen } from 'lucide-react';
import { useState } from 'react';

const videos = [
  {
    id: '1',
    title: 'How to Write a Resume That Gets Interviews',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&q=80',
    duration: '12:45',
    channel: 'Career Guidance',
    category: 'Resume Building',
    youtubeUrl: 'https://youtube.com',
  },
  {
    id: '2',
    title: 'Top 10 Data Structures for Coding Interviews',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&q=80',
    duration: '25:30',
    channel: 'Tech Interview Pro',
    category: 'DSA',
    youtubeUrl: 'https://youtube.com',
  },
  {
    id: '3',
    title: 'System Design Interview: Complete Guide',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80',
    duration: '45:00',
    channel: 'System Design',
    category: 'System Design',
    youtubeUrl: 'https://youtube.com',
  },
  {
    id: '4',
    title: 'Behavioral Interview Questions and Answers',
    thumbnail: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
    duration: '18:20',
    channel: 'HR Insights',
    category: 'Behavioral',
    youtubeUrl: 'https://youtube.com',
  },
  {
    id: '5',
    title: 'React Interview Questions 2024',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80',
    duration: '32:15',
    channel: 'Frontend Masters',
    category: 'React',
    youtubeUrl: 'https://youtube.com',
  },
  {
    id: '6',
    title: 'JavaScript Concepts Every Developer Should Know',
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&q=80',
    duration: '28:40',
    channel: 'JS Academy',
    category: 'JavaScript',
    youtubeUrl: 'https://youtube.com',
  },
];

const resources = [
  {
    id: '1',
    title: 'LeetCode',
    description: 'Practice coding problems from top tech companies',
    url: 'https://leetcode.com',
    type: 'tool' as const,
  },
  {
    id: '2',
    title: 'Pramp',
    description: 'Free mock interviews with peers',
    url: 'https://pramp.com',
    type: 'tool' as const,
  },
  {
    id: '3',
    title: 'Grokking the System Design Interview',
    description: 'Comprehensive system design course',
    url: 'https://www.educative.io',
    type: 'guide' as const,
  },
  {
    id: '4',
    title: 'STAR Method for Interviews',
    description: 'How to structure behavioral interview answers',
    url: 'https://example.com',
    type: 'article' as const,
  },
  {
    id: '5',
    title: 'Glassdoor Interview Questions',
    description: 'Real interview questions from companies',
    url: 'https://glassdoor.com',
    type: 'website' as const,
  },
  {
    id: '6',
    title: 'Tech Interview Handbook',
    description: 'Free curated interview preparation materials',
    url: 'https://techinterviewhandbook.org',
    type: 'guide' as const,
  },
  {
    id: '7',
    title: 'NeetCode Roadmap',
    description: 'Structured path to master coding interviews',
    url: 'https://neetcode.io',
    type: 'guide' as const,
  },
  {
    id: '8',
    title: 'Resume Worded',
    description: 'AI-powered resume feedback tool',
    url: 'https://resumeworded.com',
    type: 'tool' as const,
  },
];

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVideos = videos.filter(v => 
    v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredResources = resources.filter(r =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout title="Resources">
      <div className="space-y-6">
        {/* Search Header */}
        <div className="glass-card p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-lg">Learning Resources</h2>
                <p className="text-sm text-muted-foreground">
                  Curated videos and links to boost your preparation
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search videos, articles, and tools..." 
              className="pl-10 bg-secondary/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="videos" className="space-y-6">
          <TabsList className="bg-secondary/50 p-1">
            <TabsTrigger value="videos" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              Videos ({filteredVideos.length})
            </TabsTrigger>
            <TabsTrigger value="links" className="flex items-center gap-2">
              <Link2 className="h-4 w-4" />
              Resources ({filteredResources.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="videos">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => (
                <VideoCard key={video.id} {...video} />
              ))}
            </div>
            {filteredVideos.length === 0 && (
              <div className="glass-card p-12 text-center">
                <p className="text-muted-foreground">No videos found matching your search.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="links">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredResources.map((resource) => (
                <ResourceLink key={resource.id} {...resource} />
              ))}
            </div>
            {filteredResources.length === 0 && (
              <div className="glass-card p-12 text-center">
                <p className="text-muted-foreground">No resources found matching your search.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
