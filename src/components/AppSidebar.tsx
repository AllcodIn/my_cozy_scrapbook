import { useLocation, Link } from "react-router-dom";
import MaterialIcon from "./MaterialIcon";

const navItems = [
  { title: "Home", path: "/", icon: "home" },
  { title: "Gallery", path: "/gallery", icon: "photo_library" },
  { title: "Tasks", path: "/tasks", icon: "checklist" },
  { title: "Expenses", path: "/expenses", icon: "payments" },
  { title: "Journal", path: "/journal", icon: "menu_book" },
];

const AppSidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 lg:w-64 bg-sidebar border-r border-sidebar-border z-30 flex flex-col transition-all duration-300">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-3 px-4 lg:px-6 h-16 border-b border-sidebar-border shrink-0">
        <MaterialIcon icon="auto_stories" className="text-3xl text-primary" filled />
        <span className="hidden lg:block font-serif text-xl font-semibold text-foreground">MyScrapbook</span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 lg:px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                active
                  ? "bg-primary text-primary-foreground shadow-warm"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <MaterialIcon
                icon={item.icon}
                className="text-xl"
                filled={active}
              />
              <span className="hidden lg:block text-sm font-medium">{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 lg:px-6 py-4 border-t border-sidebar-border">
        <p className="hidden lg:block text-xs text-muted-foreground">Made with ♥</p>
      </div>
    </aside>
  );
};

export default AppSidebar;
