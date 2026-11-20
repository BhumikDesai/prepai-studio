import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QuestionCard } from '@/components/interview/QuestionCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter, Sparkles, RefreshCw } from 'lucide-react';
import {
  generateQuestions
} from "@/services/interviewservice";



const mockQuestions = [
  {
    id: '1',
    question: 'Explain how JWT authentication works in your e-commerce project. How do you handle token refresh?',
    answer: 'JWT (JSON Web Token) authentication works by generating a signed token when a user logs in. The token contains encoded user information and is sent with each request. In my e-commerce project, I implemented access tokens (15min expiry) and refresh tokens (7 days). When the access token expires, the client uses the refresh token to get a new access token without requiring re-login.',
    difficulty: 'medium' as const,
    category: 'Security',
  },
  {
    id: '2',
    question: 'What is the difference between SQL and NoSQL databases? When would you use each?',
    answer: 'SQL databases are relational, use structured schemas, and support ACID transactions - ideal for complex queries and data integrity (e.g., banking). NoSQL databases are non-relational, schema-flexible, and horizontally scalable - great for large-scale, rapidly changing data (e.g., social media). Choose SQL for structured data with relationships, NoSQL for flexible schemas and high scalability.',
    difficulty: 'easy' as const,
    category: 'Database',
  },
  {
    id: '3',
    question: 'Design a URL shortener like bit.ly. How would you handle billions of URLs and ensure high availability?',
    answer: 'I would use a microservices architecture with: 1) URL generation service using base62 encoding of unique IDs from a distributed ID generator, 2) Key-value store (Redis) for fast lookups with database backup (Cassandra for scale), 3) CDN for geographic distribution, 4) Load balancers for traffic distribution, 5) Caching layer for popular URLs, 6) Analytics service for click tracking. For availability, implement database replication and auto-scaling.',
    difficulty: 'hard' as const,
    category: 'System Design',
  },
  {
    id: '4',
    question: 'What is the Virtual DOM in React and how does it improve performance?',
    answer: 'The Virtual DOM is a lightweight JavaScript representation of the actual DOM. When state changes, React creates a new Virtual DOM tree, compares it with the previous one (diffing), and calculates the minimal set of changes needed. Only these specific changes are applied to the real DOM (reconciliation). This batching and minimizing of DOM operations significantly improves performance.',
    difficulty: 'easy' as const,
    category: 'React',
  },
  {
    id: '5',
    question: 'Explain the concept of closures in JavaScript with a practical example from your projects.',
    answer: 'A closure is a function that has access to variables from its outer scope even after the outer function has returned. In my projects, I used closures for creating private variables (module pattern), event handlers that remember context, and debounce/throttle implementations. Example: a counter factory function that returns increment/decrement functions while keeping the count variable private.',
    difficulty: 'medium' as const,
    category: 'JavaScript',
  },
  {
    id: '6',
    question: 'How would you optimize a React application that is experiencing performance issues?',
    answer: 'Key optimization strategies: 1) Use React.memo() for pure components, 2) Implement useMemo/useCallback for expensive computations, 3) Code splitting with React.lazy(), 4) Virtualize long lists (react-window), 5) Optimize images and assets, 6) Use React DevTools Profiler to identify bottlenecks, 7) Avoid inline functions in render, 8) Implement proper key props, 9) Use production builds, 10) Consider server-side rendering for initial load.',
    difficulty: 'hard' as const,
    category: 'React',
  },
];

export default function InterviewQuestions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [category, setCategory] = useState('all');

  const [aiQuestions, setAiQuestions] =
    useState<any[]>([]);
  const generateNewQuestions = async () => {
    try {
      const data = await generateQuestions(
        "MERN Stack Developer"
      );

      setAiQuestions(data.questions);

      console.log(data);
    } catch (error) {
      console.log(error);
      alert("Failed to generate questions");
    }
  };

  const filteredQuestions = mockQuestions.filter((q) => {
    const matchesSearch = q.question.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = difficulty === 'all' || q.difficulty === difficulty;
    const matchesCategory = category === 'all' || q.category === category;
    return matchesSearch && matchesDifficulty && matchesCategory;
  });

  const categories = [...new Set(mockQuestions.map(q => q.category))];

  return (
    <DashboardLayout title="Interview Questions">
      <div className="space-y-6">
        {/* Header */}
        <div className="glass-card p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-lg">AI-Generated Questions</h2>
                <p className="text-sm text-muted-foreground">
                  Based on your resume and target role
                </p>
              </div>
            </div>
           <Button
  className="bg-gradient-hero text-white"
  onClick={generateNewQuestions}
> 
  <RefreshCw className="h-4 w-4 mr-2" />
  Generate New Questions
</Button>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search questions..."
                className="pl-10 bg-secondary/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger className="w-full md:w-40 bg-secondary/50">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full md:w-40 bg-secondary/50">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Questions Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="bg-secondary/50 p-1">
            <TabsTrigger value="all">All ({mockQuestions.length})</TabsTrigger>
            <TabsTrigger value="easy" className="text-success">Easy ({mockQuestions.filter(q => q.difficulty === 'easy').length})</TabsTrigger>
            <TabsTrigger value="medium" className="text-warning">Medium ({mockQuestions.filter(q => q.difficulty === 'medium').length})</TabsTrigger>
            <TabsTrigger value="hard" className="text-destructive">Hard ({mockQuestions.filter(q => q.difficulty === 'hard').length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {filteredQuestions.map((question) => (
              <QuestionCard key={question.id} {...question} />
            ))}
          </TabsContent>

          <TabsContent value="easy" className="space-y-4">
            {filteredQuestions.filter(q => q.difficulty === 'easy').map((question) => (
              <QuestionCard key={question.id} {...question} />
            ))}
          </TabsContent>

          <TabsContent value="medium" className="space-y-4">
            {filteredQuestions.filter(q => q.difficulty === 'medium').map((question) => (
              <QuestionCard key={question.id} {...question} />
            ))}
          </TabsContent>

          <TabsContent value="hard" className="space-y-4">
            {filteredQuestions.filter(q => q.difficulty === 'hard').map((question) => (
              <QuestionCard key={question.id} {...question} />
            ))}
          </TabsContent>
        </Tabs>

        {filteredQuestions.length === 0 && (
          <div className="glass-card p-12 text-center">
            <p className="text-muted-foreground">No questions found matching your filters.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
