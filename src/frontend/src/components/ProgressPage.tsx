import { Star, BookOpen, Trophy, CheckCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useGetProfile } from "@/hooks/useQueries";
import { getSubjectMeta, SUBJECT_GRADIENT, SUBJECT_SOLID } from "@/lib/subjects";

export function ProgressPage() {
  const { data: profile, isLoading } = useGetProfile();

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-32 w-full rounded-3xl" />
        <div className="grid grid-cols-3 gap-4">
          {["st1", "st2", "st3"].map((k) => (
            <Skeleton key={k} className="h-24 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-4 md:p-8 max-w-4xl mx-auto text-center py-16">
        <div className="text-5xl mb-4">😕</div>
        <p className="text-muted-foreground">Could not load profile data.</p>
      </div>
    );
  }

  const totalLessons = profile.lessonsCompleted.length;
  const totalScore = Number(profile.totalScore);
  const grade = Number(profile.grade);

  // Group completed lessons by subject
  const bySubject: Record<string, number> = {};
  for (const lesson of profile.lessonsCompleted) {
    bySubject[lesson.subject] = (bySubject[lesson.subject] ?? 0) + 1;
  }

  return (
    <div className="p-4 md:p-8 pb-24 md:pb-8 max-w-4xl mx-auto">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 p-6 md:p-8 mb-8 text-white shadow-card-hover animate-fade-in">
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-white/70 font-medium text-sm mb-1">Learning Journey</p>
            <h2 className="text-2xl md:text-3xl font-bold font-display">
              {profile.displayName}&apos;s Progress
            </h2>
            <p className="text-white/80 mt-1">Grade {grade} Student</p>
          </div>
          <div className="text-6xl animate-bounce-soft">📈</div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-8 animate-fade-in" style={{ animationDelay: "60ms" }}>
        <div className="bg-card rounded-2xl border border-border p-5 text-center shadow-card hover:shadow-card-hover transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-yellow-100 flex items-center justify-center mx-auto mb-3 text-2xl">
            🏆
          </div>
          <p className="text-2xl font-bold font-display text-foreground">{totalScore}</p>
          <p className="text-muted-foreground text-xs font-semibold mt-1">Total Points</p>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5 text-center shadow-card hover:shadow-card-hover transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-3 text-2xl">
            📚
          </div>
          <p className="text-2xl font-bold font-display text-foreground">{totalLessons}</p>
          <p className="text-muted-foreground text-xs font-semibold mt-1">Lessons Done</p>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5 text-center shadow-card hover:shadow-card-hover transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto mb-3 text-2xl">
            🎯
          </div>
          <p className="text-2xl font-bold font-display text-foreground">{Object.keys(bySubject).length}</p>
          <p className="text-muted-foreground text-xs font-semibold mt-1">Subjects</p>
        </div>
      </div>

      {/* Completed Subjects */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6 mb-6 animate-fade-in" style={{ animationDelay: "120ms" }}>
        <div className="flex items-center gap-2 mb-5">
          <CheckCircle className="text-emerald-500" size={20} />
          <h3 className="font-bold text-lg font-display text-foreground">Completed Subjects</h3>
        </div>

        {Object.keys(bySubject).length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-3">🌱</div>
            <p className="text-muted-foreground font-medium">No lessons completed yet. Start learning!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {Object.entries(bySubject).map(([subject, count]) => {
              const meta = getSubjectMeta(subject);
              const solidColor = SUBJECT_SOLID[subject] ?? "bg-gray-500";
              const gradient = SUBJECT_GRADIENT[subject] ?? "from-gray-400 to-gray-600";
              return (
                <div
                  key={subject}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border hover:bg-muted transition-colors animate-slide-in-left"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl bg-gradient-to-br ${gradient} text-white shrink-0`}>
                    {meta.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-foreground truncate">{subject}</p>
                    <p className="text-muted-foreground text-xs">{count} lesson{count > 1 ? "s" : ""} completed</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`${solidColor} text-white border-0 font-bold`}>
                      <Star size={10} className="mr-1" />
                      {count} ✓
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* All lessons history */}
      {profile.lessonsCompleted.length > 0 && (
        <div className="bg-card rounded-2xl border border-border shadow-card p-6 animate-fade-in" style={{ animationDelay: "180ms" }}>
          <div className="flex items-center gap-2 mb-5">
            <BookOpen className="text-primary" size={20} />
            <h3 className="font-bold text-lg font-display text-foreground">Lesson History</h3>
          </div>
          <div className="space-y-2">
            {profile.lessonsCompleted.map((lesson, i) => {
              const meta = getSubjectMeta(lesson.subject);
              return (
                <div
                  key={`${lesson.subject}-${i}`}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <span className="text-lg">{meta.emoji}</span>
                  <div className="flex-1">
                    <span className="font-semibold text-foreground text-sm">{lesson.subject}</span>
                    <span className="text-muted-foreground text-xs ml-2">Grade {Number(lesson.grade)}</span>
                  </div>
                  <Trophy size={14} className="text-yellow-500" />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
