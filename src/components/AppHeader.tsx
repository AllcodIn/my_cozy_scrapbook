import MaterialIcon from "./MaterialIcon";
import ThemeToggle from "./ThemeToggle";

interface AppHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const AppHeader = ({ searchQuery, onSearchChange }: AppHeaderProps) => {
  return (
    <header className="sticky top-0 z-20 h-16 bg-background/80 backdrop-blur-md border-b border-border flex items-center justify-between px-4 lg:px-8">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <MaterialIcon icon="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xl" />
          <input
            type="text"
            placeholder="Search your life..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 ml-4">
        <ThemeToggle />
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-serif font-semibold text-sm">
          M
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
