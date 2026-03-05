// Simple localStorage-based persistence

export interface Task {
  id: string;
  title: string;
  category: "Personal" | "Family" | "Work";
  dueDate?: string;
  completed: boolean;
  createdAt: string;
}

export interface Expense {
  id: string;
  date: string;
  category: string;
  description: string;
  amount: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: string;
  content: string;
  updatedAt: string;
}

export interface Photo {
  id: string;
  url: string;
  caption: string;
  date: string;
  tag: string;
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}

export const store = {
  getTasks: (): Task[] => load("scrapbook_tasks", []),
  setTasks: (t: Task[]) => save("scrapbook_tasks", t),
  getExpenses: (): Expense[] => load("scrapbook_expenses", []),
  setExpenses: (e: Expense[]) => save("scrapbook_expenses", e),
  getJournalEntries: (): JournalEntry[] => load("scrapbook_journal", []),
  setJournalEntries: (j: JournalEntry[]) => save("scrapbook_journal", j),
  getPhotos: (): Photo[] => load("scrapbook_photos", []),
  setPhotos: (p: Photo[]) => save("scrapbook_photos", p),
  getUserName: (): string => load("scrapbook_username", "Friend"),
  setUserName: (n: string) => save("scrapbook_username", n),
  getBudget: (): number => load("scrapbook_budget", 1000),
  setBudget: (b: number) => save("scrapbook_budget", b),
};
