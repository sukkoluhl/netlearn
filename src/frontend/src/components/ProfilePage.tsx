import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Save, User, GraduationCap } from "lucide-react";
import { useGetProfile, useSetProfile } from "@/hooks/useQueries";
import { toast } from "sonner";

export function ProfilePage() {
  const { data: profile, isLoading } = useGetProfile();
  const { mutateAsync: setProfile, isPending } = useSetProfile();

  const [name, setName] = useState("");
  const [grade, setGrade] = useState<number | null>(null);

  useEffect(() => {
    if (profile) {
      setName(profile.displayName);
      setGrade(Number(profile.grade));
    }
  }, [profile]);

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }
    if (!grade) {
      toast.error("Please select your grade.");
      return;
    }
    try {
      await setProfile({ displayName: name.trim(), grade });
      toast.success("Profile updated! ✅");
    } catch {
      toast.error("Failed to update profile. Try again.");
    }
  };

  return (
    <div className="p-4 md:p-8 pb-24 md:pb-8 max-w-2xl mx-auto">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 p-6 md:p-8 mb-8 text-white shadow-card-hover animate-fade-in">
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-white/70 font-medium text-sm mb-1">My Account</p>
            <h2 className="text-2xl md:text-3xl font-bold font-display">
              Edit Profile ✏️
            </h2>
            <p className="text-white/80 mt-1">Update your learning info</p>
          </div>
          <div className="text-6xl animate-bounce-soft">👤</div>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6 md:p-8 animate-fade-in" style={{ animationDelay: "80ms" }}>
        {isLoading ? (
          <div className="space-y-4">
            <div className="h-8 bg-muted rounded-xl animate-pulse" />
            <div className="h-12 bg-muted rounded-xl animate-pulse" />
            <div className="h-8 bg-muted rounded-xl animate-pulse mt-4" />
            <div className="h-24 bg-muted rounded-xl animate-pulse" />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Display Name */}
            <div className="space-y-3">
              <Label htmlFor="displayName" className="flex items-center gap-2 text-base font-bold text-foreground">
                <User size={16} className="text-primary" />
                Display Name
              </Label>
              <Input
                id="displayName"
                placeholder="Enter your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 rounded-xl text-base border-2 focus-visible:ring-primary"
              />
              <p className="text-xs text-muted-foreground">
                This is how you&apos;ll appear on the leaderboard.
              </p>
            </div>

            {/* Grade */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2 text-base font-bold text-foreground">
                <GraduationCap size={16} className="text-primary" />
                Grade Level
              </Label>
              <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrade(g)}
                    className={`
                      h-12 rounded-xl font-bold text-sm transition-all duration-200
                      ${
                        grade === g
                          ? "bg-primary text-primary-foreground shadow-glow scale-110"
                          : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground hover:scale-105"
                      }
                    `}
                  >
                    {g}
                  </button>
                ))}
              </div>
              {grade && (
                <p className="text-xs text-muted-foreground">
                  Currently viewing Grade {grade} content.
                </p>
              )}
            </div>

            {/* Current Stats (read-only) */}
            {profile && (
              <div className="grid grid-cols-2 gap-4 p-5 bg-muted/50 rounded-2xl border border-border">
                <div className="text-center">
                  <p className="text-2xl font-bold font-display text-foreground">
                    {Number(profile.totalScore)}
                  </p>
                  <p className="text-xs text-muted-foreground font-semibold mt-1">Total Score</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold font-display text-foreground">
                    {profile.lessonsCompleted.length}
                  </p>
                  <p className="text-xs text-muted-foreground font-semibold mt-1">Lessons Done</p>
                </div>
              </div>
            )}

            {/* Save Button */}
            <Button
              onClick={handleSave}
              disabled={isPending || !name.trim() || !grade}
              className="w-full h-12 font-bold rounded-xl text-base bg-primary hover:bg-primary/90 transition-all hover:scale-[1.02]"
            >
              {isPending ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} className="mr-2" />
                  Save Changes ✅
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
