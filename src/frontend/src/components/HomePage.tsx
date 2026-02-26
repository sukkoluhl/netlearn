import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Star, BookOpen, Zap } from "lucide-react";
import { useGetProfile, useGetSubjects } from "@/hooks/useQueries";
import { getSubjectMeta, SUBJECT_GRADIENT } from "@/lib/subjects";
import type { Page } from "./AppLayout";

interface HomePageProps {
  onNavigate: (page: Page, subject?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { data: profile, isLoading: profileLoading } = useGetProfile();
  const { data: subjects, isLoading: subjectsLoading } = useGetSubjects();
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);

  const grade = selectedGrade ?? (profile ? Number(profile.grade) : null);
  const completedSubjects = profile
    ? new Set(profile.lessonsCompleted.map((l) => l.subject))
    : new Set<string>();

  const displaySubjects = subjects?.length ? subjects : [
    "Math", "Science", "History", "English", "Geography",
    "Art", "Music", "Computer Science", "Physical Education",
  ];

  return (
    <div className="p-4 md:p-8 pb-24 md:pb-8 max-w-6xl mx-auto">
      {/* Welcome Banner */}
      {profileLoading ? (
        <div className="rounded-2xl p-6 mb-8 bg-muted animate-pulse">
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-4 w-40" />
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-400 via-pink-400 to-violet-500 p-6 md:p-8 mb-8 text-white shadow-card-hover animate-fade-in">
          {/* Decorative circles */}
          <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-12 right-24 w-32 h-32 rounded-full bg-white/5" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-white/80 font-medium text-sm mb-1">Good day! 👋</p>
              <h2 className="text-2xl md:text-3xl font-bold font-display">
                Welcome back,{" "}
                <span className="underline decoration-white/40 decoration-wavy decoration-2">
                  {profile?.displayName ?? "Learner"}
                </span>
                !
              </h2>
              {profile && (
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                    <Star size={12} className="mr-1" />
                    Grade {Number(profile.grade)}
                  </Badge>
                  <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                    <Zap size={12} className="mr-1" />
                    {Number(profile.totalScore)} pts
                  </Badge>
                  <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                    <BookOpen size={12} className="mr-1" />
                    {profile.lessonsCompleted.length} lessons done
                  </Badge>
                </div>
              )}
            </div>
            <div className="text-6xl animate-bounce-soft">🎓</div>
          </div>
        </div>
      )}

      {/* Grade Selector */}
      <div className="mb-8 animate-fade-in" style={{ animationDelay: "80ms" }}>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Browse by Grade
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedGrade(null)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200
              ${
                selectedGrade === null
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }
            `}
          >
            All Grades
          </button>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setSelectedGrade(g === selectedGrade ? null : g)}
              className={`w-10 h-10 rounded-full text-sm font-bold transition-all duration-200
                ${
                  selectedGrade === g
                    ? "bg-primary text-primary-foreground shadow-glow scale-110"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground hover:scale-105"
                }
              `}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Cards Grid */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
          {grade ? `Grade ${grade} Subjects` : "All Subjects"} 📚
        </h3>

        {subjectsLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 9 }, (_, i) => `skel-${i}`).map((key) => (
              <Skeleton key={key} className="h-36 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {displaySubjects.map((subject, idx) => {
              const meta = getSubjectMeta(subject);
              const gradient = SUBJECT_GRADIENT[subject] ?? "from-gray-400 to-gray-600";
              const isCompleted = completedSubjects.has(subject);
              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => onNavigate("lessons", subject)}
                  className={`
                    relative group rounded-2xl overflow-hidden bg-gradient-to-br ${gradient}
                    shadow-card hover:shadow-card-hover hover:-translate-y-1 hover:scale-[1.02]
                    transition-all duration-300 text-white text-left
                    animate-fade-in
                  `}
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  {/* Background shine */}
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300" />

                  <div className="relative p-5">
                    <div className="text-4xl mb-3">{meta.emoji}</div>
                    <p className="font-bold text-sm leading-tight font-display">
                      {subject}
                    </p>
                    {grade && (
                      <p className="text-white/70 text-xs mt-1">Grade {grade}</p>
                    )}
                  </div>

                  {/* Completed badge */}
                  {isCompleted && (
                    <div className="absolute top-2 right-2 bg-white/30 backdrop-blur-sm rounded-full p-1">
                      <Star size={12} className="text-yellow-200 fill-yellow-200" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in" style={{ animationDelay: "200ms" }}>
        <button
          type="button"
          onClick={() => onNavigate("progress")}
          className="flex items-center gap-4 p-5 bg-card rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 border border-border text-left group"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
            📈
          </div>
          <div>
            <p className="font-bold text-foreground">My Progress</p>
            <p className="text-muted-foreground text-sm">Track your journey</p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => onNavigate("leaderboard")}
          className="flex items-center gap-4 p-5 bg-card rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 border border-border text-left group"
        >
          <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
            🏆
          </div>
          <div>
            <p className="font-bold text-foreground">Leaderboard</p>
            <p className="text-muted-foreground text-sm">See top learners</p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => onNavigate("profile")}
          className="flex items-center gap-4 p-5 bg-card rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 border border-border text-left group"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
            ✏️
          </div>
          <div>
            <p className="font-bold text-foreground">Edit Profile</p>
            <p className="text-muted-foreground text-sm">Update your info</p>
          </div>
        </button>
      </div>
    </div>
  );
}
