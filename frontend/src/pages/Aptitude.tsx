
import { useState } from 'react';
import axios from 'axios';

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
  CheckCircle,
  XCircle,
  RotateCcw,
  ChevronRight,
  Target,
  Trophy,
  Sparkles,
  Loader2,
  AlertCircle,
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

const API_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export default function AptitudePage() {
  const [selectedCompany, setSelectedCompany] =
    useState('All Companies');

  const [selectedCategory, setSelectedCategory] =
    useState('all');

  const [difficulty, setDifficulty] =
    useState('medium');

  const [questionCount, setQuestionCount] =
    useState('10');

  const [questions, setQuestions] =
    useState<Question[]>([]);

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [selectedAnswer, setSelectedAnswer] =
    useState<number | null>(null);

  const [showExplanation, setShowExplanation] =
    useState(false);

  const [score, setScore] = useState(0);

  const [answered, setAnswered] =
    useState<number[]>([]);

  const [quizStarted, setQuizStarted] =
    useState(false);

  const [isGenerating, setIsGenerating] =
    useState(false);

  const [error, setError] = useState('');

  // Generate questions using Gemini through backend
  const generateQuestions = async () => {
    try {
      setIsGenerating(true);
      setError('');

      setQuestions([]);
      setQuizStarted(false);

      const response = await axios.post(
        `${API_URL}/api/aptitude/generate`,
        {
          company: selectedCompany,
          category: selectedCategory,
          difficulty,
          count: Number(questionCount),
        }
      );

      const generatedQuestions: Question[] =
        response.data.questions;

      if (
        !Array.isArray(generatedQuestions) ||
        generatedQuestions.length === 0
      ) {
        throw new Error('No questions were generated. Please try again.');
      }

      setQuestions(generatedQuestions);
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setScore(0);
      setAnswered([]);
      setQuizStarted(true);

    } catch (err: any) {
      console.error('Question generation error:', err);

      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to generate questions. Please try again.'
      );

    } finally {
      setIsGenerating(false);
    }
  };

  // Handle answer selection
  const handleAnswer = (answerIndex: number) => {
    if (
      answered.includes(currentQuestion) ||
      !questions[currentQuestion]
    ) {
      return;
    }

    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    setAnswered((prev) => [...prev, currentQuestion]);

    if (
      answerIndex ===
      questions[currentQuestion].correctAnswer
    ) {
      setScore((prev) => prev + 1);
    }
  };

  // Move to next question
  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  // Reset quiz
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnswered([]);
    setQuizStarted(false);
    setQuestions([]);
    setError('');
  };

  const question = questions[currentQuestion];

  // Configuration page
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
                <h2 className="font-display font-semibold text-lg">
                  AI-Powered Aptitude Practice
                </h2>

                <p className="text-sm text-muted-foreground">
                  Generate personalized aptitude questions using Gemini AI
                </p>
              </div>
            </div>

            {/* Categories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <Calculator className="h-6 w-6 text-primary mb-2" />
                <h4 className="font-medium text-sm">
                  Quantitative
                </h4>
                <p className="text-xs text-muted-foreground">
                  Mathematics, percentages, ratios and profit-loss
                </p>
              </div>

              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                <Brain className="h-6 w-6 text-accent mb-2" />
                <h4 className="font-medium text-sm">
                  Aptitude
                </h4>
                <p className="text-xs text-muted-foreground">
                  Number series, patterns and problem solving
                </p>
              </div>

              <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                <Target className="h-6 w-6 text-success mb-2" />
                <h4 className="font-medium text-sm">
                  Logical Reasoning
                </h4>
                <p className="text-xs text-muted-foreground">
                  Deduction, syllogisms and logical puzzles
                </p>
              </div>

            </div>
          </div>

          {/* Configuration */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">
              Configure Your Practice
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

              {/* Company */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Target Company
                </label>

                <Select
                  value={selectedCompany}
                  onValueChange={setSelectedCompany}
                  disabled={isGenerating}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {companies.map((company) => (
                      <SelectItem
                        key={company}
                        value={company}
                      >
                        {company}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Category
                </label>

                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                  disabled={isGenerating}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="all">
                      All Categories
                    </SelectItem>

                    <SelectItem value="quant">
                      Quantitative
                    </SelectItem>

                    <SelectItem value="aptitude">
                      Aptitude
                    </SelectItem>

                    <SelectItem value="logical">
                      Logical Reasoning
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Difficulty */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Difficulty
                </label>

                <Select
                  value={difficulty}
                  onValueChange={setDifficulty}
                  disabled={isGenerating}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Number of questions */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Number of Questions
                </label>

                <Select
                  value={questionCount}
                  onValueChange={setQuestionCount}
                  disabled={isGenerating}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="5">5 Questions</SelectItem>
                    <SelectItem value="10">10 Questions</SelectItem>
                    <SelectItem value="15">15 Questions</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </div>

            {/* Error */}
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm flex items-start gap-2">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            {/* Generate button */}
            <Button
              className="w-full bg-gradient-hero text-white"
              onClick={generateQuestions}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Gemini is generating questions...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate AI Questions
                </>
              )}
            </Button>
          </div>

          {/* Tips */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold mb-4">
              Quick Tips
            </h3>

            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                Practice daily to improve speed and accuracy
              </li>

              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                Learn shortcuts for calculations
              </li>

              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                Review explanations for wrong answers
              </li>

              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                Practice company-specific questions
              </li>
            </ul>
          </div>

        </div>
      </DashboardLayout>
    );
  }

  // Quiz page
  if (!question) {
    return (
      <DashboardLayout title="Aptitude Practice">
        <div className="glass-card p-6">
          No questions available.
          <Button onClick={resetQuiz} className="mt-4">
            Go Back
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Aptitude Practice">
      <div className="space-y-6">

        {/* Progress */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-2">

            <span className="text-sm font-medium">
              Question {currentQuestion + 1} of {questions.length}
            </span>

            <div className="flex items-center gap-4">
              <span className="text-sm">
                Score:{' '}
                <span className="font-bold text-primary">
                  {score}
                </span>
                /{answered.length}
              </span>

              <Button
                variant="ghost"
                size="sm"
                onClick={resetQuiz}
              >
                <RotateCcw className="h-4 w-4 mr-1" />
                Reset
              </Button>
            </div>
          </div>

          <div className="w-full bg-secondary rounded-full h-2">
            <div
              className="bg-gradient-hero h-2 rounded-full transition-all"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="glass-card p-6">

          <div className="flex items-center gap-2 mb-4">

            <span
              className={cn(
                'px-2 py-1 rounded-full text-xs font-medium',
                question.difficulty === 'easy' &&
                  'bg-success/10 text-success',
                question.difficulty === 'medium' &&
                  'bg-warning/10 text-warning',
                question.difficulty === 'hard' &&
                  'bg-destructive/10 text-destructive'
              )}
            >
              {question.difficulty}
            </span>

            <span className="px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary capitalize">
              {question.category}
            </span>

          </div>

          <h3 className="text-lg font-medium mb-6">
            {question.question}
          </h3>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => (

              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={answered.includes(currentQuestion)}
                className={cn(
                  'w-full p-4 rounded-lg border text-left transition-all',
                  !answered.includes(currentQuestion) &&
                    'hover:border-primary hover:bg-primary/5',

                  selectedAnswer === index &&
                    index === question.correctAnswer &&
                    'border-success bg-success/10',

                  selectedAnswer === index &&
                    index !== question.correctAnswer &&
                    'border-destructive bg-destructive/10',

                  answered.includes(currentQuestion) &&
                    index === question.correctAnswer &&
                    'border-success bg-success/10'
                )}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>

                  {answered.includes(currentQuestion) &&
                    index === question.correctAnswer && (
                      <CheckCircle className="h-5 w-5 text-success" />
                    )}

                  {selectedAnswer === index &&
                    index !== question.correctAnswer && (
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

              <p className="text-sm text-muted-foreground">
                {question.explanation}
              </p>
            </div>
          )}

          {/* Next question */}
          {answered.includes(currentQuestion) &&
            currentQuestion < questions.length - 1 && (

              <Button
                className="w-full mt-6 bg-gradient-hero text-white"
                onClick={nextQuestion}
              >
                Next Question
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>

            )}

          {/* Quiz complete */}
          {answered.length === questions.length &&
            currentQuestion === questions.length - 1 && (

              <div className="mt-6 p-6 rounded-lg bg-gradient-hero/10 border border-primary/20 text-center animate-fade-in">

                <Trophy className="h-12 w-12 text-primary mx-auto mb-4" />

                <h3 className="text-xl font-bold mb-2">
                  Quiz Complete!
                </h3>

                <p className="text-muted-foreground mb-2">
                  You scored {score} out of {questions.length}
                </p>

                <p className="text-sm text-muted-foreground mb-4">
                  Accuracy: {Math.round((score / questions.length) * 100)}%
                </p>

                <Button
                  onClick={resetQuiz}
                  className="bg-gradient-hero text-white"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Generate New Quiz
                </Button>

              </div>

            )}

        </div>
      </div>
    </DashboardLayout>
  );
}
