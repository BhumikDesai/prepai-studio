import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  "How should I prepare for a software developer interview?",
  "What skills are in demand for 2024 tech jobs?",
  "How can I improve my resume for FAANG companies?",
  "What questions are commonly asked in system design rounds?",
  "How to negotiate salary as a fresher?",
];

// Mock AI responses - will be replaced with actual AI integration
const mockResponses: Record<string, string> = {
  default: `I'm your AI Career Assistant! I can help you with:

🎯 **Interview Preparation**
- Mock interview questions
- Behavioral interview tips
- Technical round strategies

📄 **Resume & Profile**
- Resume improvement suggestions
- LinkedIn optimization
- Portfolio building advice

💼 **Job Search**
- Industry insights
- Company research
- Salary negotiation tips

Feel free to ask me anything about your career journey!`,
  interview: `Here are key tips for software developer interviews:

1. **Technical Preparation**
   - Practice DSA on LeetCode/HackerRank
   - Review core CS concepts
   - Prepare 2-3 projects to discuss in depth

2. **Behavioral Rounds**
   - Use STAR method for answers
   - Prepare stories about challenges you've overcome
   - Show enthusiasm and curiosity

3. **System Design**
   - Study common patterns
   - Practice thinking out loud
   - Consider scalability and trade-offs

Would you like me to give you some practice questions?`,
  resume: `To improve your resume for top companies:

1. **Quantify Achievements**
   - "Improved load time by 40%"
   - "Handled 1M+ daily requests"
   
2. **Highlight Impact**
   - Focus on outcomes, not just tasks
   - Use action verbs

3. **Technical Skills**
   - List relevant technologies
   - Group by category

4. **Projects**
   - Include 2-3 significant projects
   - Mention tech stack and your role

Would you like me to review specific sections of your resume?`,
};

export function AICareerChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: mockResponses.default,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase();
    if (lowerMsg.includes('interview') || lowerMsg.includes('prepare')) {
      return mockResponses.interview;
    }
    if (lowerMsg.includes('resume') || lowerMsg.includes('cv') || lowerMsg.includes('faang')) {
      return mockResponses.resume;
    }
    return `Great question! Let me help you with that.

Based on your query about "${userMessage.slice(0, 50)}...", here's what I recommend:

1. **Research thoroughly** - Look up industry standards and best practices
2. **Practice regularly** - Consistency is key to improvement
3. **Seek feedback** - Get input from mentors or peers
4. **Stay updated** - Follow industry trends and news

Would you like more specific guidance on any of these points?`;
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(userMessage.content),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col h-[600px] glass-card overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-display font-semibold">AI Career Assistant</h3>
            <p className="text-xs text-muted-foreground">Ask me anything about jobs & interviews</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3",
                message.role === 'user' ? "flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                message.role === 'user' 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-gradient-hero text-white"
              )}>
                {message.role === 'user' ? (
                  <User className="h-4 w-4" />
                ) : (
                  <Bot className="h-4 w-4" />
                )}
              </div>
              <div className={cn(
                "max-w-[80%] rounded-2xl px-4 py-3",
                message.role === 'user'
                  ? "bg-primary text-primary-foreground rounded-tr-sm"
                  : "bg-secondary/50 rounded-tl-sm"
              )}>
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </div>
                <p className={cn(
                  "text-[10px] mt-2",
                  message.role === 'user' ? "text-primary-foreground/70" : "text-muted-foreground"
                )}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-hero flex items-center justify-center">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="bg-secondary/50 rounded-2xl rounded-tl-sm px-4 py-3">
                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Suggested Questions */}
      {messages.length === 1 && (
        <div className="px-4 py-3 border-t border-border">
          <p className="text-xs text-muted-foreground mb-2">Suggested questions:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.slice(0, 3).map((q, i) => (
              <button
                key={i}
                onClick={() => handleSuggestedQuestion(q)}
                className="text-xs px-3 py-1.5 rounded-full bg-secondary/50 hover:bg-secondary transition-colors text-left"
              >
                {q.length > 40 ? q.slice(0, 40) + '...' : q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-border bg-secondary/20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-2"
        >
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about interviews, resume tips, job search..."
            className="flex-1 bg-background/50"
            disabled={isLoading}
          />
          <Button 
            type="submit" 
            className="bg-gradient-hero text-white"
            disabled={!input.trim() || isLoading}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
