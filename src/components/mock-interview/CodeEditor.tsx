import { useState } from 'react';
import { Play, RotateCcw, Copy, Check, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

const languages = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'go', label: 'Go' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'sql', label: 'SQL' },
];

const defaultCode: Record<string, string> = {
  javascript: `// Write your solution here
function solution(input) {
  // Your code here
  
  return result;
}`,
  typescript: `// Write your solution here
function solution(input: any): any {
  // Your code here
  
  return result;
}`,
  python: `# Write your solution here
def solution(input):
    # Your code here
    
    return result`,
  java: `// Write your solution here
public class Solution {
    public static void main(String[] args) {
        // Your code here
    }
}`,
  cpp: `// Write your solution here
#include <iostream>
using namespace std;

int main() {
    // Your code here
    
    return 0;
}`,
  go: `// Write your solution here
package main

import "fmt"

func main() {
    // Your code here
}`,
  ruby: `# Write your solution here
def solution(input)
  # Your code here
  
  result
end`,
  sql: `-- Write your query here
SELECT *
FROM table_name
WHERE condition;`,
};

export function CodeEditor() {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(defaultCode.javascript);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang);
    setCode(defaultCode[newLang] || '');
    setOutput('');
  };

  const handleRun = () => {
    setIsRunning(true);
    setOutput('Running...\n');
    
    // Simulate code execution
    setTimeout(() => {
      setOutput(`> Executed ${language} code
> Output: [Your result would appear here]
> 
> Note: Actual code execution will be available 
> after backend integration.
> 
> Time: 0.05s | Memory: 2.1MB`);
      setIsRunning(false);
    }, 1000);
  };

  const handleReset = () => {
    setCode(defaultCode[language] || '');
    setOutput('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-border bg-secondary/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code className="h-4 w-4 text-primary" />
          <span className="font-medium text-sm">Code Editor</span>
        </div>
        <div className="flex items-center gap-2">
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-32 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Code Area */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 relative min-h-[200px]">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="absolute inset-0 w-full h-full p-4 bg-secondary/20 font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary"
            spellCheck={false}
          />
        </div>

        {/* Controls */}
        <div className="p-2 border-t border-border flex items-center gap-2">
          <Button 
            size="sm" 
            onClick={handleRun}
            disabled={isRunning}
            className="bg-gradient-hero text-white"
          >
            <Play className="h-3 w-3 mr-1" />
            Run
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3 w-3 mr-1" />
            Reset
          </Button>
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            {copied ? (
              <Check className="h-3 w-3 mr-1 text-success" />
            ) : (
              <Copy className="h-3 w-3 mr-1" />
            )}
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>

        {/* Output */}
        {output && (
          <div className="border-t border-border">
            <div className="p-2 bg-secondary/30 text-xs font-medium text-muted-foreground">
              Output
            </div>
            <pre className="p-3 bg-secondary/10 font-mono text-xs max-h-32 overflow-auto whitespace-pre-wrap">
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
