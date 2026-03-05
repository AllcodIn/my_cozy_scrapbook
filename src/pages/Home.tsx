import { useMemo } from "react";
import { Link } from "react-router-dom";
import MaterialIcon from "@/components/MaterialIcon";
import { store } from "@/lib/store";
import featuredMemory from "@/assets/featured-memory.jpg";

const quotes = [
  "The best thing about memories is making them.",
  "Life is not measured by the number of breaths we take, but by the moments that take our breath away.",
  "Collect moments, not things.",
  "Every day may not be good, but there is something good in every day.",
  "Happiness is homemade.",
];

const Home = () => {
  const name = store.getUserName();
  const tasks = store.getTasks();
  const expenses = store.getExpenses();
  const journal = store.getJournalEntries();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  const quote = useMemo(() => quotes[Math.floor(Math.random() * quotes.length)], []);

  const completedToday = tasks.filter((t) => t.completed).length;
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const topTasks = tasks.filter((t) => !t.completed).slice(0, 3);

  const stats = [
    { icon: "menu_book", label: "Journal Entries", value: journal.length },
    { icon: "task_alt", label: "Tasks Done Today", value: completedToday },
    { icon: "payments", label: "Spent This Month", value: `$${totalExpenses.toFixed(0)}` },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-3xl lg:text-4xl font-serif font-semibold text-foreground">
          {greeting}, {name} ✨
        </h1>
        <p className="text-muted-foreground mt-1">{today}</p>
      </div>

      {/* Quote */}
      <div className="bg-card rounded-xl p-6 shadow-warm relative overflow-hidden">
        <MaterialIcon icon="format_quote" className="text-6xl text-primary/20 absolute -top-2 -left-1" />
        <blockquote className="font-serif text-lg italic text-foreground/80 pl-8 relative z-10">
          "{quote}"
        </blockquote>
      </div>

      {/* Featured Memory */}
      <div>
        <h2 className="font-serif text-xl font-semibold mb-3 text-foreground">Featured Memory</h2>
        <div className="rounded-xl overflow-hidden shadow-warm-lg">
          <img
            src={featuredMemory}
            alt="Featured memory - sunset over wildflowers"
            className="w-full h-64 object-cover"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl p-5 shadow-warm flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center">
              <MaterialIcon icon={stat.icon} className="text-xl text-primary" />
            </div>
            <div>
              <p className="text-2xl font-serif font-semibold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mini To-Do */}
      <div className="bg-card rounded-xl p-6 shadow-warm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl font-semibold text-foreground">Upcoming Tasks</h2>
          <Link to="/tasks" className="text-sm text-primary hover:underline">View all</Link>
        </div>
        {topTasks.length === 0 ? (
          <p className="text-muted-foreground text-sm">No pending tasks — enjoy your day! 🌿</p>
        ) : (
          <ul className="space-y-2">
            {topTasks.map((t) => (
              <li key={t.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm text-foreground flex-1">{t.title}</span>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-md">{t.category}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Home;
