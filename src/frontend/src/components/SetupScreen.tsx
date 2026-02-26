import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { useSetProfile } from "@/hooks/useQueries";
import { toast } from "sonner";

interface SetupScreenProps {
  onComplete: () => void;
}

export function SetupScreen({ onComplete }: SetupScreenProps) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState<number | null>(null);
  const { mutateAsync: setProfile, isPending } = useSetProfile();

  const handleSubmit = async () => {
    if (!name.trim() || !grade) {
      toast.error("Please fill in your name and select a grade!");
      return;
    }
    try {
      await setProfile({ displayName: name.trim(), grade });
      toast.success("Welcome to NetLearn! 🎉");
      onComplete();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-yellow-50 to-teal-50 p-4">
      <div className="w-full max-w-md animate-scale-in">
        {/* Logo + Title */}
        <div className="text-center mb-8">
          <img
            src="/assets/generated/netlearn-logo-transparent.dim_200x200.png"
            alt="NetLearn"
            className="w-28 h-28 mx-auto mb-4 animate-float"
          />
          <h1 className="text-4xl font-bold font-display text-foreground mb-2">
            Welcome to <span className="text-primary">NetLearn</span>!
          </h1>
          <p className="text-muted-foreground text-lg">
            Let&apos;s set up your learning profile 🚀
          </p>
        </div>

        {/* Card */}
        <div className="bg-card rounded-2xl shadow-card-hover p-8 border border-border">
          <div className="space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base font-semibold">
                What&apos;s your name? 👋
              </Label>
              <Input
                id="name"
                placeholder="Enter your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-base h-12 rounded-xl border-2 focus-visible:ring-primary"
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />
            </div>

            {/* Grade */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">
                What grade are you in? 🎓
              </Label>
              <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrade(g)}
                    className={`
                      h-11 rounded-xl font-bold text-sm transition-all duration-200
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
            </div>

            {/* Submit */}
            <Button
              onClick={handleSubmit}
              disabled={isPending || !name.trim() || !grade}
              className="w-full h-12 text-base font-bold rounded-xl bg-primary hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02]"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Setting up...
                </>
              ) : (
                "Start Learning! 🎯"
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
