import { Trophy, Medal, Star, RefreshCw } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useGetLeaderboard, useGetProfile } from "@/hooks/useQueries";

const RANK_STYLES = [
  { bg: "bg-yellow-400", text: "text-yellow-900", shadow: "shadow-yellow-200", emoji: "🥇" },
  { bg: "bg-gray-300", text: "text-gray-700", shadow: "shadow-gray-200", emoji: "🥈" },
  { bg: "bg-orange-300", text: "text-orange-900", shadow: "shadow-orange-200", emoji: "🥉" },
];

export function LeaderboardPage() {
  const { data: leaderboard, isLoading, refetch } = useGetLeaderboard();
  const { data: profile } = useGetProfile();

  const myName = profile?.displayName ?? "";

  return (
    <div className="p-4 md:p-8 pb-24 md:pb-8 max-w-3xl mx-auto">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 p-6 md:p-8 mb-8 text-white shadow-card-hover animate-fade-in">
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-10 left-8 w-32 h-32 rounded-full bg-white/5" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-white/70 font-medium text-sm mb-1">Competition Rankings</p>
            <h2 className="text-2xl md:text-3xl font-bold font-display">
              Leaderboard 🏆
            </h2>
            <p className="text-white/80 mt-1">Top learners on NetLearn</p>
          </div>
          <div className="text-6xl animate-bounce-soft">🏆</div>
        </div>
      </div>

      {/* Refresh button */}
      <div className="flex justify-end mb-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          className="rounded-xl gap-2 font-semibold"
        >
          <RefreshCw size={14} />
          Refresh
        </Button>
      </div>

      {/* Podium (top 3) */}
      {!isLoading && leaderboard && leaderboard.length >= 3 && (
        <div className="grid grid-cols-3 gap-3 mb-8 animate-fade-in" style={{ animationDelay: "60ms" }}>
          {/* 2nd place - offset up */}
          <div className="flex flex-col items-center mt-6">
            <div className="text-3xl mb-2">🥈</div>
            <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-2xl p-3 text-center border-2 border-gray-200">
              <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center mx-auto mb-2 font-bold text-gray-700 dark:text-gray-200 text-sm">
                {leaderboard[1].displayName.charAt(0).toUpperCase()}
              </div>
              <p className="font-bold text-xs truncate text-foreground">{leaderboard[1].displayName}</p>
              <p className="text-muted-foreground text-xs font-semibold">{Number(leaderboard[1].score)} pts</p>
            </div>
          </div>

          {/* 1st place - tallest */}
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2">🥇</div>
            <div className="w-full bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl p-4 text-center border-2 border-yellow-300 shadow-card-hover">
              <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center mx-auto mb-2 font-bold text-yellow-900 text-base">
                {leaderboard[0].displayName.charAt(0).toUpperCase()}
              </div>
              <p className="font-bold text-sm truncate text-foreground">{leaderboard[0].displayName}</p>
              <p className="text-yellow-600 dark:text-yellow-400 text-xs font-bold">{Number(leaderboard[0].score)} pts</p>
            </div>
          </div>

          {/* 3rd place */}
          <div className="flex flex-col items-center mt-8">
            <div className="text-3xl mb-2">🥉</div>
            <div className="w-full bg-orange-50 dark:bg-orange-900/20 rounded-2xl p-3 text-center border-2 border-orange-200">
              <div className="w-10 h-10 rounded-full bg-orange-300 flex items-center justify-center mx-auto mb-2 font-bold text-orange-900 text-sm">
                {leaderboard[2].displayName.charAt(0).toUpperCase()}
              </div>
              <p className="font-bold text-xs truncate text-foreground">{leaderboard[2].displayName}</p>
              <p className="text-muted-foreground text-xs font-semibold">{Number(leaderboard[2].score)} pts</p>
            </div>
          </div>
        </div>
      )}

      {/* Full Rankings Table */}
      <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden animate-fade-in" style={{ animationDelay: "120ms" }}>
        <div className="flex items-center gap-3 p-5 border-b border-border">
          <Trophy className="text-yellow-500" size={22} />
          <h3 className="font-bold text-lg font-display text-foreground">Top Rankings</h3>
        </div>

        {isLoading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 5 }, (_, i) => `rank-${i}`).map((k) => (
              <Skeleton key={k} className="h-14 rounded-xl" />
            ))}
          </div>
        ) : !leaderboard || leaderboard.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-5xl mb-3">📊</div>
            <p className="text-muted-foreground font-medium">No rankings yet. Be the first!</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {leaderboard.slice(0, 10).map((entry, idx) => {
              const isMe = entry.displayName === myName;
              const rankStyle = RANK_STYLES[idx];
              return (
                <div
                  key={`${entry.displayName}-${idx}`}
                  className={`
                    flex items-center gap-4 px-5 py-4 transition-colors
                    ${isMe ? "bg-primary/5 border-l-4 border-l-primary" : "hover:bg-muted/30"}
                  `}
                >
                  {/* Rank */}
                  <div className={`
                    w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0
                    ${rankStyle ? `${rankStyle.bg} ${rankStyle.text} shadow-sm` : "bg-muted text-muted-foreground"}
                  `}>
                    {idx < 3 ? rankStyle.emoji : `#${idx + 1}`}
                  </div>

                  {/* Avatar */}
                  <div className={`
                    w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 text-white
                    ${isMe ? "bg-primary" : "bg-muted-foreground/20 text-foreground"}
                  `}>
                    {entry.displayName.charAt(0).toUpperCase()}
                  </div>

                  {/* Name */}
                  <div className="flex-1 min-w-0">
                    <p className={`font-bold truncate ${isMe ? "text-primary" : "text-foreground"}`}>
                      {entry.displayName}
                      {isMe && (
                        <span className="ml-2 text-xs font-normal text-primary/70">(You)</span>
                      )}
                    </p>
                  </div>

                  {/* Score */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    <span className={`font-bold text-sm ${isMe ? "text-primary" : "text-foreground"}`}>
                      {Number(entry.score)}
                    </span>
                    <span className="text-muted-foreground text-xs">pts</span>
                  </div>

                  {/* Medal for top 3 */}
                  {idx < 3 && (
                    <Medal
                      size={18}
                      className={`shrink-0 ${
                        idx === 0 ? "text-yellow-500" : idx === 1 ? "text-gray-400" : "text-orange-400"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
