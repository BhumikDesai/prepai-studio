import { useState, useRef, useEffect } from 'react';
import { Send, User, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface ChatMessage {
  id: string;
  sender: 'you' | 'interviewer';
  content: string;
  timestamp: Date;
}

export function MockInterviewChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'interviewer',
      content: 'Hello! Welcome to the interview. Please introduce yourself briefly.',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'you',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput('');
  };

  return (
    <div className="glass-card h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          <span className="font-medium text-sm">Interview Chat</span>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-3" ref={scrollRef}>
        <div className="space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-2",
                message.sender === 'you' ? "flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs",
                message.sender === 'you' 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-accent text-accent-foreground"
              )}>
                {message.sender === 'you' ? 'Y' : 'I'}
              </div>
              <div className={cn(
                "max-w-[80%] rounded-lg px-3 py-2 text-sm",
                message.sender === 'you'
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary"
              )}>
                {message.content}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-3 border-t border-border">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 h-9 text-sm"
          />
          <Button type="submit" size="sm" className="h-9">
            <Send className="h-3 w-3" />
          </Button>
        </form>
      </div>
    </div>
  );
}
