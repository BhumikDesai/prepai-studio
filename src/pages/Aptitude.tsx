import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Brain, 
  Calculator, 
  Clock, 
  CheckCircle, 
  XCircle, 
  RotateCcw,
  ChevronRight,
  Target,
  Trophy,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'quant' | 'aptitude' | 'logical';
}

const mockQuestions: Question[] = [
  {
    id: '1',
    question: 'If a train travels 300 km in 5 hours, what is its speed in km/hr?',
    options: ['50 km/hr', '55 km/hr', '60 km/hr', '65 km/hr'],
    correctAnswer: 2,
    explanation: 'Speed = Distance / Time = 300 / 5 = 60 km/hr',
    difficulty: 'easy',
    category: 'quant',
  },
  {
    id: '2',
    question: 'What comes next in the series: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '46'],
    correctAnswer: 1,
    explanation: 'The differences are: 4, 6, 8, 10, 12. So next is 30 + 12 = 42',
    difficulty: 'medium',
    category: 'aptitude',
  },
  {
    id: '3',
    question: 'A shopkeeper marks his goods 20% above cost price but allows a discount of 10%. His profit percentage is:',
    options: ['8%', '10%', '12%', '15%'],
    correctAnswer: 0,
    explanation: 'If CP = 100, MP = 120, SP = 120 × 0.9 = 108. Profit = 8%',
    difficulty: 'medium',
    category: 'quant',
  },
  {
    id: '4',
    question: 'If all roses are flowers and some flowers fade quickly, which statement is definitely true?',
    options: ['All roses fade quickly', 'Some roses fade quickly', 'No roses fade quickly', 'None of the above is definitely true'],
    correctAnswer: 3,
    explanation: 'We cannot conclude anything definite about roses fading from the given statements.',
    difficulty: 'hard',
    category: 'logical',
  },
  {
    id: '5',
    question: 'The compound interest on Rs. 10,000 for 2 years at 10% per annum is:',
    options: ['Rs. 2,000', 'Rs. 2,100', 'Rs. 2,200', 'Rs. 2,500'],
    correctAnswer: 1,
    explanation: 'CI = P(1 + r/100)^n - P = 10000(1.1)² - 10000 = 12100 - 10000 = Rs. 2,100',
    difficulty: 'medium',
    category: 'quant',
  },
];

const companies = [
  'All Companies',
  'Google',
  'Microsoft', 
  'Amazon',
  'TCS',
  'Infosys',
  'Wipro',
  'Cognizant',
  'Accenture',
];

export default function AptitudePage() {
  const [selectedCompany, setSelectedCompany] = useState('All Companies');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<number[]>([]);
  const [quizStarted, setQuizStarted] = useState(false);

  const filteredQuestions = mockQuestions.filter(q => 
    selectedCategory === 'all' || q.category === selectedCategory
  );

  const handleAnswer = (answerIndex: number) => {
    if (answered.includes(currentQuestion)) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    setAnswered([...answered, currentQuestion]);
    
    if (answerIndex === filteredQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnswered([]);
    setQuizStarted(false);
  };

  const question = filteredQuestions[currentQuestion];

  if (!quizStarted) {
    return (
      <DashboardLayout title="Aptitude & Quantitative">
        <div className="space-y-6">
          {/* Header */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-lg">Aptitude & Quantitative Practice</h2>
                <p className="text-sm text-muted-foreground">
                  Practice company-specific aptitude questions
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <Calculator className="h-6 w-6 text-primary mb-2" />
                <h4 className="font-medium text-sm">Quantitative</h4>
                <p className="text-xs text-muted-foreground">Math, percentages, ratios</p>
              </div>
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                <Brain className="h-6 w-6 text-accent mb-2" />
                <h4 className="font-medium text-sm">Aptitude</h4>
                <p className="text-xs text-muted-foreground">Series, patterns, reasoning</p>
              </div>
              <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                <Target className="h-6 w-6 text-success mb-2" />
                <h4 className="font-medium text-sm">Logical</h4>
                <p className="text-xs text-muted-foreground">Deduction, syllogism, puzzles</p>
              </div>
            </div>
          </div>

          {/* Configuration */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">Configure Your Practice</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Target Company</label>
                <Select value={selectedCompany} onValueChange={setSelectedCompany}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {companies.map((company) => (
                      <SelectItem key={company} value={company}>{company}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="quant">Quantitative</SelectItem>
                    <SelectItem value="aptitude">Aptitude</SelectItem>
                    <SelectItem value="logical">Logical Reasoning</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              className="w-full bg-gradient-hero text-white"
              onClick={() => setQuizStarted(true)}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Start Practice ({filteredQuestions.length} Questions)
            </Button>
          </div>

          {/* Tips */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">Quick Tips</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                <span>Practice daily to improve speed and accuracy</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                <span>Learn shortcuts for calculations</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                <span>Review explanations for wrong answers</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                <span>Time yourself to simulate exam conditions</span>
              </li>
            </ul>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Aptitude Practice">
      <div className="space-y-6">
        {/* Progress Bar */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">
              Question {currentQuestion + 1} of {filteredQuestions.length}
            </span>
            <div className="flex items-center gap-4">
              <span className="text-sm">
                Score: <span className="font-bold text-primary">{score}</span>/{answered.length}
              </span>
              <Button variant="ghost" size="sm" onClick={resetQuiz}>
                <RotateCcw className="h-4 w-4 mr-1" />
                Reset
              </Button>
            </div>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div 
              className="bg-gradient-hero h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / filteredQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className={cn(
              "px-2 py-1 rounded-full text-xs font-medium",
              question.difficulty === 'easy' && "bg-success/10 text-success",
              question.difficulty === 'medium' && "bg-warning/10 text-warning",
              question.difficulty === 'hard' && "bg-destructive/10 text-destructive"
            )}>
              {question.difficulty}
            </span>
            <span className="px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary capitalize">
              {question.category}
            </span>
          </div>

          <h3 className="text-lg font-medium mb-6">{question.question}</h3>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={answered.includes(currentQuestion)}
                className={cn(
                  "w-full p-4 rounded-lg border text-left transition-all",
                  !answered.includes(currentQuestion) && "hover:border-primary hover:bg-primary/5",
                  selectedAnswer === index && index === question.correctAnswer && "border-success bg-success/10",
                  selectedAnswer === index && index !== question.correctAnswer && "border-destructive bg-destructive/10",
                  answered.includes(currentQuestion) && index === question.correctAnswer && "border-success bg-success/10"
                )}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {answered.includes(currentQuestion) && index === question.correctAnswer && (
                    <CheckCircle className="h-5 w-5 text-success" />
                  )}
                  {selectedAnswer === index && index !== question.correctAnswer && (
                    <XCircle className="h-5 w-5 text-destructive" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="mt-6 p-4 rounded-lg bg-secondary/50 border border-border animate-fade-in">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                Explanation
              </h4>
              <p className="text-sm text-muted-foreground">{question.explanation}</p>
            </div>
          )}

          {/* Next Button */}
          {answered.includes(currentQuestion) && currentQuestion < filteredQuestions.length - 1 && (
            <Button 
              className="w-full mt-6 bg-gradient-hero text-white"
              onClick={nextQuestion}
            >
              Next Question
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          )}

          {/* Quiz Complete */}
          {answered.length === filteredQuestions.length && currentQuestion === filteredQuestions.length - 1 && (
            <div className="mt-6 p-6 rounded-lg bg-gradient-hero/10 border border-primary/20 text-center animate-fade-in">
              <Trophy className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Quiz Complete!</h3>
              <p className="text-muted-foreground mb-4">
                You scored {score} out of {filteredQuestions.length}
              </p>
              <Button onClick={resetQuiz} className="bg-gradient-hero text-white">
                <RotateCcw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
