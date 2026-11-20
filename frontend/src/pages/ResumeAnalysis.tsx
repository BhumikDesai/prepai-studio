import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ResumeUploader } from '@/components/resume/ResumeUploader';
import { FeedbackCard } from '@/components/resume/FeedbackCard';
import { ScoreRing } from '@/components/ScoreRing';
import { Button } from '@/components/ui/button';
import { Sparkles, RefreshCw } from 'lucide-react';
//import { getLatestAnalysis } from '@/services/resumeservices';
import {
  getLatestAnalysis,
  uploadResume,
} from "@/services/resumeservices";

const mockStrengths = [
  {
    id: '1',
    type: 'strength' as const,
    title: 'Clear Project Descriptions',
    description: 'Your projects are well-documented with technologies used and outcomes achieved.',
  },
  {
    id: '2',
    type: 'strength' as const,
    title: 'Relevant Technical Skills',
    description: 'Good alignment between skills listed and current industry demands.',
  },
  {
    id: '3',
    type: 'strength' as const,
    title: 'Clean Formatting',
    description: 'Your resume has a professional layout that is ATS-friendly.',
  },
];

const mockImprovements = [
  {
    id: '1',
    type: 'improvement' as const,
    title: 'Add Quantified Achievements',
    description: 'Your bullet points lack measurable outcomes.',
    suggestion: 'Add metrics like "improved performance by 40%"',
  },
  {
    id: '2',
    type: 'improvement' as const,
    title: 'Include More Action Verbs',
    description: 'Some descriptions start with passive language.',
    suggestion: 'Use verbs like "Led", "Developed", "Implemented"',
  },
];

const mockWeaknesses = [
  {
    id: '1',
    type: 'weakness' as const,
    title: 'Missing Summary Section',
    description: 'A professional summary helps recruiters quickly understand your profile.',
    suggestion: 'Add a 2-3 line summary highlighting your expertise',
  },
  {
    id: '2',
    type: 'weakness' as const,
    title: 'Generic Skills Section',
    description: 'Skills are listed without context or proficiency levels.',
    suggestion: 'Group skills by category and show experience level',
  },
];
const convertToFeedbackItems = (
  items: string[],
  type: "strength" | "improvement" | "weakness"
) => {
  return items.map((item, index) => ({
    id: String(index + 1),
    type,
    title: item,
    description: item,
  }));
};

export default function ResumeAnalysis() {
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const data =
          await getLatestAnalysis();

        if (data) {
          setAnalysis(data);
          setIsAnalyzed(true);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchAnalysis();
  }, []);
const handleUpload = async (
  file: File
) => {
  try {
    setIsAnalyzing(true);

    await uploadResume(file);

    const latest =
      await getLatestAnalysis();

    setAnalysis(latest);

    setIsAnalyzed(true);

  } catch (error) {
    console.log(error);
    alert("Upload Failed");
  } finally {
    setIsAnalyzing(false);
  }
};

  const handleReAnalyze = () => {
    setIsAnalyzed(false);
  };

  return (
    <DashboardLayout title="Resume Analysis">
      <div className="space-y-6">
        {/* Upload Section */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-lg">AI Resume Analysis</h2>
              <p className="text-sm text-muted-foreground">
                Upload your resume to get instant AI-powered feedback
              </p>
            </div>
          </div>

          {!isAnalyzed ? (
            <ResumeUploader onUpload={handleUpload} isAnalyzing={isAnalyzing} />
          ) : (
            <div className="flex items-center justify-between p-4 rounded-lg bg-success/10 border border-success/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="font-medium">Resume analyzed successfully!</p>
            
                </div>
              </div>
              <Button variant="outline" onClick={handleReAnalyze}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Upload New
              </Button>
            </div>
          )}
        </div>

        {/* Analysis Results */}
        {isAnalyzed && (
          <div className="space-y-6 animate-fade-in">
            {/* Score Overview */}
            <div className="glass-card p-8">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <ScoreRing
                  score={analysis?.atsScore || 0} size={180} strokeWidth={12} />
                <div className="flex-1 text-center lg:text-left">
                  <h3 className="text-2xl font-display font-bold mb-3">Your Resume Score:
                    {analysis?.atsScore}/100</h3>
                  <p className="text-muted-foreground mb-6 max-w-xl">
                    Your resume is good but has room for improvement. Focus on adding quantified achievements
                    and a professional summary to boost your score to 90+.
                  </p>
                  <div className="grid grid-cols-3 gap-4 max-w-md">
                    <div className="text-center p-3 rounded-lg bg-success/10">
                      <div className="text-2xl font-bold text-success">{
                        analysis?.aiAnalysis?.strengths?.length || 0
                      }</div>
                      <div className="text-xs text-muted-foreground">Strengths</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-warning/10">
                      <div className="text-2xl font-bold text-warning">{
                        analysis?.aiAnalysis?.suggestions?.length || 0
                      }</div>
                      <div className="text-xs text-muted-foreground">To Improve</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-destructive/10">
                      <div className="text-2xl font-bold text-destructive">{
                        analysis?.aiAnalysis?.weaknesses?.length || 0
                      }</div>
                      <div className="text-xs text-muted-foreground">Issues</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feedback Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <FeedbackCard
                type="strength"
                title="Strengths"
                items={convertToFeedbackItems(
                  analysis?.aiAnalysis?.strengths || [],
                  "strength"
                )}
              />

              <FeedbackCard
                type="improvement"
                title="Suggestions"
                items={convertToFeedbackItems(
                  analysis?.aiAnalysis?.suggestions || [],
                  "improvement"
                )}
              />

              <FeedbackCard
                type="weakness"
                title="Weaknesses"
                items={convertToFeedbackItems(
                  analysis?.aiAnalysis?.weaknesses || [],
                  "weakness"
                )}
              />
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
