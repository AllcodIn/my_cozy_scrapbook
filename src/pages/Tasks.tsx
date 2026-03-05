import { useState } from "react";
import MaterialIcon from "@/components/MaterialIcon";
import { store, Task } from "@/lib/store";

const categories = ["Personal", "Family", "Work"] as const;
type Filter = "All" | "Active" | "Completed";

const categoryColors: Record<string, string> = {
  Personal: "bg-primary/15 text-primary",
  Family: "bg-accent/20 text-accent-foreground",
  Work: "bg-secondary text-foreground",
};

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>(store.getTasks());
  const [filter, setFilter] = useState<Filter>("All");
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<Task["category"]>("Personal");
  const [newDueDate, setNewDueDate] = useState("");

  const save = (updated: Task[]) => {
    setTasks(updated);
    store.setTasks(updated);
  };

  const addTask = () => {
    if (!newTitle.trim()) return;
    const task: Task = {
      id: crypto.randomUUID(),
      title: newTitle.trim(),
      category: newCategory,
      dueDate: newDueDate || undefined,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    save([task, ...tasks]);
    setNewTitle("");
    setNewDueDate("");
  };

  const toggle = (id: string) => save(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const remove = (id: string) => save(tasks.filter((t) => t.id !== id));
  const clearCompleted = () => save(tasks.filter((t) => !t.completed));

  const filtered = filter === "All" ? tasks : filter === "Active" ? tasks.filter((t) => !t.completed) : tasks.filter((t) => t.completed);

  // Group by category
  const grouped = categories.reduce((acc, cat) => {
    const items = filtered.filter((t) => t.category === cat);
    if (items.length) acc.push({ category: cat, items });
    return acc;
  }, [] as { category: string; items: Task[] }[]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-serif font-semibold text-foreground">Tasks</h1>

      {/* Add task */}
      <div className="bg-card rounded-xl p-4 shadow-warm space-y-3">
        <div className="flex gap-2">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="What needs to be done?"
            className="flex-1 bg-secondary rounded-lg px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button onClick={addTask} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
            Add
          </button>
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as Task["category"])}
            className="bg-secondary rounded-lg px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input
            type="date"
            value={newDueDate}
            onChange={(e) => setNewDueDate(e.target.value)}
            className="bg-secondary rounded-lg px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex gap-2">
          {(["All", "Active", "Completed"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                filter === f ? "bg-primary text-primary-foreground shadow-warm" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        {tasks.some((t) => t.completed) && (
          <button onClick={clearCompleted} className="text-sm text-destructive hover:underline">
            Clear completed
          </button>
        )}
      </div>

      {/* Task groups */}
      {grouped.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <MaterialIcon icon="checklist" className="text-6xl mb-4 block" />
          <p>No tasks yet. Add your first one!</p>
        </div>
      ) : (
        grouped.map((group) => (
          <div key={group.category} className="space-y-2">
            <h3 className="font-serif text-lg font-medium text-foreground">{group.category}</h3>
            <div className="space-y-1">
              {group.items.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 bg-card rounded-xl px-4 py-3 shadow-warm group"
                >
                  <button onClick={() => toggle(task.id)} className="shrink-0">
                    <MaterialIcon
                      icon={task.completed ? "check_circle" : "radio_button_unchecked"}
                      className={`text-xl ${task.completed ? "text-primary" : "text-muted-foreground"}`}
                      filled={task.completed}
                    />
                  </button>
                  <span className={`flex-1 text-sm ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                    {task.title}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${categoryColors[task.category]}`}>
                    {task.category}
                  </span>
                  {task.dueDate && (
                    <span className="text-xs text-muted-foreground">{task.dueDate}</span>
                  )}
                  <button onClick={() => remove(task.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <MaterialIcon icon="close" className="text-lg text-muted-foreground hover:text-destructive" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Tasks;
