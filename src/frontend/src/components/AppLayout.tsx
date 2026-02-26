import { Home, TrendingUp, Trophy, User, BookOpen, X, Menu } from "lucide-react";
import { useState } from "react";

export type Page = "home" | "lessons" | "quiz" | "progress" | "leaderboard" | "profile";

interface AppLayoutProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  children: React.ReactNode;
  displayName?: string;
}

const NAV_ITEMS = [
  { id: "home" as Page, label: "Home", icon: Home, emoji: "🏠" },
  { id: "progress" as Page, label: "Progress", icon: TrendingUp, emoji: "📈" },
  { id: "leaderboard" as Page, label: "Leaderboard", icon: Trophy, emoji: "🏆" },
  { id: "profile" as Page, label: "Profile", icon: User, emoji: "👤" },
];

export function AppLayout({
  currentPage,
  onNavigate,
  children,
  displayName,
}: AppLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-sidebar min-h-screen shrink-0 shadow-xl">
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity"
          >
            <img
              src="/assets/generated/netlearn-logo-transparent.dim_200x200.png"
              alt="NetLearn"
              className="w-10 h-10 rounded-xl"
            />
            <span className="text-xl font-bold font-display text-sidebar-foreground">
              NetLearn
            </span>
          </button>
        </div>

        {/* User greeting */}
        {displayName && (
          <div className="px-6 py-4 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-xs text-sidebar-foreground/60 font-medium">Learning as</p>
                <p className="text-sm font-bold text-sidebar-foreground truncate max-w-[120px]">
                  {displayName}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-glow"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  }
                `}
              >
                <span className="text-xl">{item.emoji}</span>
                <span>{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-5 rounded-full bg-primary-foreground/50" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-sidebar-border">
          <p className="text-xs text-sidebar-foreground/40 text-center">
            © 2026. Built with ❤️ using{" "}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-sidebar-foreground/70 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 inset-x-0 z-50 bg-sidebar/95 backdrop-blur-md border-b border-sidebar-border">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2"
          >
            <img
              src="/assets/generated/netlearn-logo-transparent.dim_200x200.png"
              alt="NetLearn"
              className="w-8 h-8 rounded-lg"
            />
            <span className="text-lg font-bold font-display text-sidebar-foreground">
              NetLearn
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="bg-sidebar border-b border-sidebar-border px-4 py-3 space-y-1 animate-fade-in">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }
                  `}
                >
                  <span className="text-xl">{item.emoji}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-1 min-h-screen flex flex-col md:pt-0 pt-16">
        <div className="flex-1 overflow-auto">{children}</div>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-sidebar/95 backdrop-blur-md border-t border-sidebar-border">
          <div className="flex items-center justify-around px-2 py-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`
                    flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all duration-200
                    ${
                      isActive
                        ? "text-sidebar-primary bg-sidebar-accent"
                        : "text-sidebar-foreground/50"
                    }
                  `}
                >
                  <Icon size={20} />
                  <span className="text-[10px] font-semibold">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </main>
    </div>
  );
}

// Sub-component for back/breadcrumb navigation on lesson/quiz pages
export function PageHeader({
  title,
  subtitle,
  onBack,
  emoji,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  emoji?: string;
}) {
  return (
    <div className="flex items-center gap-4 mb-6">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="p-2.5 rounded-xl bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-200 hover:scale-105"
        >
          <BookOpen size={18} />
        </button>
      )}
      {emoji && <span className="text-3xl">{emoji}</span>}
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">{title}</h1>
        {subtitle && (
          <p className="text-muted-foreground text-sm mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
