import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Loader2 } from "lucide-react";
import { SetupScreen } from "./components/SetupScreen";
import { AppLayout, type Page } from "./components/AppLayout";
import { HomePage } from "./components/HomePage";
import { LessonsPage } from "./components/LessonsPage";
import { QuizPage } from "./components/QuizPage";
import { ProgressPage } from "./components/ProgressPage";
import { LeaderboardPage } from "./components/LeaderboardPage";
import { ProfilePage } from "./components/ProfilePage";
import { useGetProfile } from "./hooks/useQueries";
import { useActor } from "./hooks/useActor";

interface SubjectContext {
  subject: string;
  grade: number;
}

export default function App() {
  const { isFetching: actorLoading } = useActor();
  const { data: profile, isLoading: profileLoading, isError } = useGetProfile();

  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [subjectCtx, setSubjectCtx] = useState<SubjectContext | null>(null);
  const [setupDone, setSetupDone] = useState(false);

  // Navigate helper
  const handleNavigate = (page: Page, subject?: string) => {
    if (page === "lessons" && subject) {
      setSubjectCtx({
        subject,
        grade: profile ? Number(profile.grade) : 1,
      });
    }
    if (page === "quiz" && subject) {
      setSubjectCtx({
        subject,
        grade: profile ? Number(profile.grade) : 1,
      });
    }
    setCurrentPage(page);
  };

  // Loading state
  if (actorLoading || profileLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
        <img
          src="/assets/generated/netlearn-logo-transparent.dim_200x200.png"
          alt="NetLearn"
          className="w-24 h-24 animate-float rounded-2xl"
        />
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="animate-spin" size={20} />
          <span className="font-semibold text-lg">Loading NetLearn...</span>
        </div>
      </div>
    );
  }

  // Error loading profile
  if (isError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background p-4">
        <div className="text-6xl">⚠️</div>
        <h2 className="text-2xl font-bold font-display text-foreground">Connection Error</h2>
        <p className="text-muted-foreground text-center max-w-sm">
          Could not connect to the backend. Please refresh the page and try again.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-all"
        >
          Refresh Page
        </button>
      </div>
    );
  }

  // First time setup — no profile or default name
  const needsSetup =
    !setupDone &&
    (!profile || !profile.displayName || profile.displayName === "");

  if (needsSetup) {
    return (
      <>
        <SetupScreen onComplete={() => setSetupDone(true)} />
        <Toaster richColors position="top-center" />
      </>
    );
  }

  // Render page
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;

      case "lessons":
        if (!subjectCtx) {
          return <HomePage onNavigate={handleNavigate} />;
        }
        return (
          <LessonsPage
            subject={subjectCtx.subject}
            grade={subjectCtx.grade}
            onNavigate={handleNavigate}
          />
        );

      case "quiz":
        if (!subjectCtx) {
          return <HomePage onNavigate={handleNavigate} />;
        }
        return (
          <QuizPage
            subject={subjectCtx.subject}
            grade={subjectCtx.grade}
            onNavigate={handleNavigate}
          />
        );

      case "progress":
        return <ProgressPage />;

      case "leaderboard":
        return <LeaderboardPage />;

      case "profile":
        return <ProfilePage />;

      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <>
      <AppLayout
        currentPage={currentPage}
        onNavigate={handleNavigate}
        displayName={profile?.displayName}
      >
        {renderPage()}
      </AppLayout>
      <Toaster richColors position="top-center" />
    </>
  );
}
