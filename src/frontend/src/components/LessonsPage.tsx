import { useState } from "react";
import { ChevronDown, ChevronUp, CheckCircle, Circle, Loader2, BookOpen, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useGetLessons, useGetProfile, useCompleteLesson } from "@/hooks/useQueries";
import { getSubjectMeta, SUBJECT_GRADIENT } from "@/lib/subjects";
import { toast } from "sonner";
import type { Page } from "./AppLayout";

interface LessonsPageProps {
  subject: string;
  grade: number;
  onNavigate: (page: Page, subject?: string) => void;
}

export function LessonsPage({ subject, grade, onNavigate }: LessonsPageProps) {
  const { data: lessons, isLoading } = useGetLessons(subject, grade);
  const { data: profile } = useGetProfile();
  const { mutateAsync: completeLesson, isPending: isCompleting } = useCompleteLesson();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
  const [completingIdx, setCompletingIdx] = useState<number | null>(null);

  const meta = getSubjectMeta(subject);
  const gradient = SUBJECT_GRADIENT[subject] ?? "from-gray-400 to-gray-600";

  const completedSubjects = profile
    ? new Set(profile.lessonsCompleted.map((l) => l.subject))
    : new Set<string>();
  const isSubjectCompleted = completedSubjects.has(subject);

  const handleComplete = async (idx: number) => {
    setCompletingIdx(idx);
    try {
      await completeLesson({ subject, grade });
      toast.success(`${subject} lesson completed! 🎉 +10 points`);
    } catch {
      toast.error("Failed to mark complete. Try again.");
    } finally {
      setCompletingIdx(null);
    }
  };

  return (
    <div className="p-4 md:p-8 pb-24 md:pb-8 max-w-4xl mx-auto">
      {/* Back + Header */}
      <button
        type="button"
        onClick={() => onNavigate("home")}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm font-semibold mb-6 transition-colors group"
      >
        <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
        Back to Subjects
      </button>

      {/* Subject Hero */}
      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${gradient} p-6 md:p-8 mb-8 text-white shadow-card-hover animate-fade-in`}>
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/10" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="text-5xl">{meta.emoji}</div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold font-display">{subject}</h1>
            <p className="text-white/80 font-medium">Grade {grade} Lessons</p>
          </div>
          {isSubjectCompleted && (
            <Badge className="ml-auto bg-white/20 text-white border-white/30">
              <CheckCircle size={12} className="mr-1.5" />
              Completed!
            </Badge>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mb-6 animate-fade-in" style={{ animationDelay: "80ms" }}>
        <Button
          onClick={() => onNavigate("quiz", subject)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl px-6 transition-all hover:scale-105"
        >
          <Pencil size={16} className="mr-2" />
          Take Quiz 🧠
        </Button>
      </div>

      {/* Lessons List */}
      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 4 }, (_, i) => `ls-${i}`).map((key) => (
            <Skeleton key={key} className="h-20 rounded-2xl" />
          ))}
        </div>
      ) : !lessons || lessons.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-xl font-bold text-foreground mb-2">No lessons yet</h3>
          <p className="text-muted-foreground">
            Lessons for Grade {grade} {subject} will appear here soon!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {lessons.map((lesson, idx) => {
            const isExpanded = expandedIdx === idx;
            return (
              <div
                key={`${lesson.title}-${idx}`}
                className={`
                  bg-card rounded-2xl border-2 overflow-hidden shadow-card
                  transition-all duration-300 animate-fade-in
                  ${isExpanded ? "border-primary/40 shadow-card-hover" : "border-border hover:border-primary/20"}
                `}
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                {/* Lesson Header */}
                <button
                  type="button"
                  onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                  className="w-full flex items-center gap-4 p-5 text-left hover:bg-muted/30 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-br ${gradient} shrink-0`}>
                    <BookOpen size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-foreground truncate">{lesson.title}</p>
                    <p className="text-muted-foreground text-sm">Grade {Number(lesson.grade)}</p>
                  </div>
                  <div className="shrink-0 flex items-center gap-3">
                    {isSubjectCompleted ? (
                      <CheckCircle size={20} className="text-emerald-500" />
                    ) : (
                      <Circle size={20} className="text-muted-foreground/40" />
                    )}
                    {isExpanded ? (
                      <ChevronUp size={18} className="text-muted-foreground" />
                    ) : (
                      <ChevronDown size={18} className="text-muted-foreground" />
                    )}
                  </div>
                </button>

                {/* Lesson Content */}
                {isExpanded && (
                  <div className="px-5 pb-5 animate-fade-in">
                    <div className="h-px bg-border mb-4" />
                    <div className="prose prose-sm max-w-none text-foreground/80 leading-relaxed whitespace-pre-wrap mb-5">
                      {lesson.content}
                    </div>
                    <Button
                      onClick={() => handleComplete(idx)}
                      disabled={isCompleting || isSubjectCompleted}
                      variant={isSubjectCompleted ? "secondary" : "default"}
                      className={`
                        font-bold rounded-xl transition-all
                        ${!isSubjectCompleted ? "hover:scale-105 bg-emerald-500 hover:bg-emerald-600 text-white" : ""}
                      `}
                    >
                      {completingIdx === idx && isCompleting ? (
                        <>
                          <Loader2 size={16} className="mr-2 animate-spin" />
                          Marking...
                        </>
                      ) : isSubjectCompleted ? (
                        <>
                          <CheckCircle size={16} className="mr-2" />
                          Lesson Complete!
                        </>
                      ) : (
                        <>
                          <CheckCircle size={16} className="mr-2" />
                          Mark Complete ✅
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
