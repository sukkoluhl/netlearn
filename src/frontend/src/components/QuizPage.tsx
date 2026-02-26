import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, CheckCircle, XCircle, Trophy, RotateCcw, BookOpen } from "lucide-react";
import { useGetQuizQuestions } from "@/hooks/useQueries";
import { useSubmitQuizScore } from "@/hooks/useQueries";
import { getSubjectMeta, SUBJECT_GRADIENT } from "@/lib/subjects";
import { toast } from "sonner";
import type { Page } from "./AppLayout";

interface QuizPageProps {
  subject: string;
  grade: number;
  onNavigate: (page: Page, subject?: string) => void;
}

type QuizPhase = "question" | "result";

const MOTIVATIONAL_MESSAGES = [
  { min: 100, emoji: "🏆", msg: "Perfect Score! You're a genius!" },
  { min: 80, emoji: "🌟", msg: "Outstanding! You really know your stuff!" },
  { min: 60, emoji: "🎉", msg: "Great job! Keep practicing to get even better!" },
  { min: 40, emoji: "👍", msg: "Good effort! Review the lessons and try again!" },
  { min: 0, emoji: "📚", msg: "Keep studying! Every expert was once a beginner!" },
];

function getMotivation(pct: number) {
  return MOTIVATIONAL_MESSAGES.find((m) => pct >= m.min) ?? MOTIVATIONAL_MESSAGES[MOTIVATIONAL_MESSAGES.length - 1];
}

export function QuizPage({ subject, grade, onNavigate }: QuizPageProps) {
  const { data: questions, isLoading } = useGetQuizQuestions(subject, grade);
  const { mutateAsync: submitScore, isPending: isSubmitting } = useSubmitQuizScore();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [phase, setPhase] = useState<QuizPhase>("question");
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [submittedScore, setSubmittedScore] = useState(false);

  const meta = getSubjectMeta(subject);
  const gradient = SUBJECT_GRADIENT[subject] ?? "from-gray-400 to-gray-600";

  const totalQuestions = questions?.length ?? 0;
  const currentQ = questions?.[currentIdx];
  const progressPct = totalQuestions > 0 ? ((currentIdx + 1) / totalQuestions) * 100 : 0;
  const scorePct = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  const motivation = getMotivation(scorePct);

  const handleSelectAnswer = (answerIdx: number) => {
    if (selectedAnswer !== null || phase === "result") return;
    setSelectedAnswer(answerIdx);

    const isCorrect = BigInt(answerIdx) === currentQ?.correctAnswer;
    if (isCorrect) {
      setScore((s) => s + 1);
    }
    setPhase("result");
  };

  const handleNext = () => {
    if (currentIdx + 1 >= totalQuestions) {
      setQuizDone(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedAnswer(null);
      setPhase("question");
    }
  };

  const handleSubmitScore = async () => {
    try {
      await submitScore({ subject, grade, score });
      setSubmittedScore(true);
      toast.success(`Score saved! You earned ${score * 10} points! 🎉`);
    } catch {
      toast.error("Failed to save score. Try again.");
    }
  };

  const handleRetake = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setPhase("question");
    setScore(0);
    setQuizDone(false);
    setSubmittedScore(false);
  };

  // --- Loading ---
  if (isLoading) {
    return (
      <div className="p-4 md:p-8 max-w-3xl mx-auto">
        <button
          type="button"
          onClick={() => onNavigate("lessons", subject)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm font-semibold mb-6 transition-colors group"
        >
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          Back to Lessons
        </button>
        <Skeleton className="h-24 w-full rounded-3xl mb-6" />
        <Skeleton className="h-6 w-full rounded-full mb-8" />
        <Skeleton className="h-32 w-full rounded-2xl mb-4" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }, (_, i) => `opt-${i}`).map((k) => (
            <Skeleton key={k} className="h-16 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  // --- No questions ---
  if (!questions || questions.length === 0) {
    return (
      <div className="p-4 md:p-8 max-w-3xl mx-auto">
        <button
          type="button"
          onClick={() => onNavigate("lessons", subject)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm font-semibold mb-6 transition-colors group"
        >
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          Back to Lessons
        </button>
        <div className="text-center py-16 animate-fade-in">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-bold text-foreground mb-2">No quiz questions yet</h3>
          <p className="text-muted-foreground">Check back soon for Grade {grade} {subject} quiz!</p>
          <Button
            onClick={() => onNavigate("lessons", subject)}
            className="mt-6 rounded-xl font-bold"
          >
            <BookOpen size={16} className="mr-2" />
            Back to Lessons
          </Button>
        </div>
      </div>
    );
  }

  // --- Quiz Done / Results Screen ---
  if (quizDone) {
    return (
      <div className="p-4 md:p-8 max-w-2xl mx-auto">
        <div className="animate-scale-in">
          {/* Results Hero */}
          <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${gradient} p-8 text-white text-center mb-8 shadow-card-hover`}>
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative z-10">
              <div className="text-6xl mb-4 animate-bounce-soft">{motivation.emoji}</div>
              <h2 className="text-3xl font-bold font-display mb-2">Quiz Complete!</h2>
              <p className="text-white/80 text-lg">{subject} · Grade {grade}</p>
            </div>
          </div>

          {/* Score */}
          <div className="bg-card rounded-2xl border-2 border-border p-8 text-center mb-6 shadow-card">
            <div className="inline-flex items-center gap-3 mb-3">
              <Trophy className="text-yellow-500" size={28} />
              <span className="text-5xl font-bold font-display text-foreground">
                {score}/{totalQuestions}
              </span>
            </div>
            <p className="text-2xl font-bold text-primary mb-2">{scorePct}%</p>
            <Progress value={scorePct} className="h-3 mb-4" />
            <p className="text-lg text-muted-foreground font-medium">{motivation.msg}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            {!submittedScore ? (
              <Button
                onClick={handleSubmitScore}
                disabled={isSubmitting}
                className="flex-1 h-12 font-bold rounded-xl bg-primary hover:bg-primary/90 transition-all hover:scale-105"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Trophy size={16} className="mr-2" />
                    Submit Score 🎯
                  </>
                )}
              </Button>
            ) : (
              <div className="flex-1 h-12 flex items-center justify-center gap-2 bg-emerald-100 text-emerald-700 rounded-xl font-bold">
                <CheckCircle size={18} />
                Score Saved!
              </div>
            )}
            <Button
              onClick={handleRetake}
              variant="outline"
              className="flex-1 h-12 font-bold rounded-xl hover:scale-105 transition-all"
            >
              <RotateCcw size={16} className="mr-2" />
              Retake Quiz
            </Button>
            <Button
              onClick={() => onNavigate("lessons", subject)}
              variant="outline"
              className="flex-1 h-12 font-bold rounded-xl hover:scale-105 transition-all"
            >
              <BookOpen size={16} className="mr-2" />
              Back to Lessons
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // --- Active Quiz ---
  const correctIdx = Number(currentQ?.correctAnswer ?? -1);

  return (
    <div className="p-4 md:p-8 pb-24 md:pb-8 max-w-3xl mx-auto">
      <button
        type="button"
        onClick={() => onNavigate("lessons", subject)}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm font-semibold mb-6 transition-colors group"
      >
        <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
        Back to Lessons
      </button>

      {/* Quiz Header */}
      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${gradient} p-5 mb-6 text-white shadow-card-hover animate-fade-in`}>
        <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/10" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{meta.emoji}</span>
            <div>
              <p className="font-bold text-lg font-display">{subject} Quiz</p>
              <p className="text-white/70 text-sm">Grade {grade}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold font-display">{currentIdx + 1}/{totalQuestions}</p>
            <p className="text-white/70 text-xs">Score: {score}</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 animate-fade-in" style={{ animationDelay: "40ms" }}>
        <Progress value={progressPct} className="h-3 rounded-full" />
        <p className="text-xs text-muted-foreground mt-1.5 text-right font-medium">
          Question {currentIdx + 1} of {totalQuestions}
        </p>
      </div>

      {/* Question Card */}
      <div className="bg-card rounded-2xl border-2 border-border shadow-card p-6 mb-6 animate-fade-in" style={{ animationDelay: "80ms" }}>
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Question {currentIdx + 1}</p>
        <p className="text-xl font-bold text-foreground leading-relaxed">{currentQ?.question}</p>
      </div>

      {/* Answer Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fade-in" style={{ animationDelay: "120ms" }}>
        {currentQ?.options.map((option, idx) => {
          let buttonStyle = "bg-card border-2 border-border hover:border-primary/60 hover:bg-primary/5";

          if (selectedAnswer !== null) {
            if (idx === correctIdx) {
              buttonStyle = "bg-emerald-50 border-2 border-emerald-500 text-emerald-700";
            } else if (idx === selectedAnswer && selectedAnswer !== correctIdx) {
              buttonStyle = "bg-red-50 border-2 border-red-400 text-red-700";
            } else {
              buttonStyle = "bg-card border-2 border-border opacity-50";
            }
          }

          return (
            <button
              key={`option-${option}`}
              type="button"
              onClick={() => handleSelectAnswer(idx)}
              disabled={selectedAnswer !== null}
              className={`
                ${buttonStyle}
                w-full p-4 rounded-xl text-left font-semibold
                transition-all duration-200
                ${selectedAnswer === null ? "hover:-translate-y-0.5 hover:shadow-card cursor-pointer" : "cursor-default"}
                flex items-center gap-3
              `}
            >
              <span className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0
                ${selectedAnswer !== null && idx === correctIdx
                  ? "bg-emerald-500 text-white"
                  : selectedAnswer !== null && idx === selectedAnswer && selectedAnswer !== correctIdx
                    ? "bg-red-400 text-white"
                    : "bg-muted text-muted-foreground"
                }
              `}>
                {selectedAnswer !== null && idx === correctIdx ? (
                  <CheckCircle size={14} />
                ) : selectedAnswer !== null && idx === selectedAnswer && selectedAnswer !== correctIdx ? (
                  <XCircle size={14} />
                ) : (
                  String.fromCharCode(65 + idx)
                )}
              </span>
              <span className="flex-1">{option}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback + Next */}
      {phase === "result" && (
        <div className="mt-6 animate-fade-in">
          <div className={`p-4 rounded-xl mb-4 flex items-center gap-3 ${
            selectedAnswer === correctIdx
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}>
            {selectedAnswer === correctIdx ? (
              <>
                <CheckCircle size={20} className="shrink-0" />
                <p className="font-bold">Correct! Great job! 🎉</p>
              </>
            ) : (
              <>
                <XCircle size={20} className="shrink-0" />
                <p className="font-bold">
                  Not quite. The correct answer is: <span className="underline">{currentQ?.options[correctIdx]}</span>
                </p>
              </>
            )}
          </div>

          <Button
            onClick={handleNext}
            className="w-full h-12 font-bold rounded-xl bg-primary hover:bg-primary/90 transition-all hover:scale-[1.01]"
          >
            {currentIdx + 1 >= totalQuestions ? "See Results 🏆" : "Next Question →"}
          </Button>
        </div>
      )}
    </div>
  );
}
