import { useState, useEffect, useCallback } from "react";
import MaterialIcon from "@/components/MaterialIcon";
import { store, JournalEntry } from "@/lib/store";
import { useOutletContext } from "react-router-dom";

const moods = ["😊", "😐", "😢", "😤", "🥰"];

const Journal = () => {
  const { searchQuery } = useOutletContext<{ searchQuery: string }>();
  const [entries, setEntries] = useState<JournalEntry[]>(store.getJournalEntries());
  const [activeId, setActiveId] = useState<string | null>(entries[0]?.id || null);
  const [showList, setShowList] = useState(true);

  const active = entries.find((e) => e.id === activeId) || null;

  const save = useCallback((updated: JournalEntry[]) => {
    setEntries(updated);
    store.setJournalEntries(updated);
  }, []);

  const newEntry = () => {
    const entry: JournalEntry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      mood: "😊",
      content: "",
      updatedAt: new Date().toISOString(),
    };
    const updated = [entry, ...entries];
    save(updated);
    setActiveId(entry.id);
  };

  const updateEntry = useCallback((field: keyof JournalEntry, value: string) => {
    if (!activeId) return;
    const updated = entries.map((e) =>
      e.id === activeId ? { ...e, [field]: value, updatedAt: new Date().toISOString() } : e
    );
    save(updated);
  }, [activeId, entries, save]);

  // Auto-save debounce
  const [draft, setDraft] = useState(active?.content || "");
  useEffect(() => {
    setDraft(active?.content || "");
  }, [activeId, active?.content]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (activeId && draft !== active?.content) {
        updateEntry("content", draft);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [draft, activeId, active?.content, updateEntry]);

  const filtered = searchQuery
    ? entries.filter((e) => e.content.toLowerCase().includes(searchQuery.toLowerCase()))
    : entries;

  const deleteEntry = (id: string) => {
    const updated = entries.filter((e) => e.id !== id);
    save(updated);
    if (activeId === id) setActiveId(updated[0]?.id || null);
  };

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-serif font-semibold text-foreground">Journal</h1>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowList(!showList)} className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors">
            <MaterialIcon icon="menu" className="text-xl" />
          </button>
          <button
            onClick={newEntry}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg shadow-warm hover:opacity-90 transition-opacity text-sm font-medium"
          >
            <MaterialIcon icon="add" className="text-lg" />
            New Entry
          </button>
        </div>
      </div>

      <div className="flex gap-4 h-[calc(100%-3.5rem)]">
        {/* Entry list */}
        <div className={`${showList ? "flex" : "hidden"} lg:flex flex-col w-full lg:w-72 shrink-0 bg-card rounded-xl shadow-warm overflow-hidden`}>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No entries yet</p>
            ) : (
              filtered.map((entry) => {
                const preview = entry.content.slice(0, 60) || "Empty entry...";
                const date = new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" });
                return (
                  <button
                    key={entry.id}
                    onClick={() => { setActiveId(entry.id); setShowList(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg transition-all ${
                      activeId === entry.id ? "bg-primary/10 border border-primary/20" : "hover:bg-secondary"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{date}</span>
                      <span className="text-sm">{entry.mood}</span>
                    </div>
                    <p className="text-sm text-foreground truncate mt-0.5">{preview}</p>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Writing area */}
        <div className="flex-1 bg-card rounded-xl shadow-warm overflow-hidden flex flex-col">
          {active ? (
            <>
              <div className="flex items-center justify-between px-6 py-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">
                    {new Date(active.date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                  </span>
                  <div className="flex gap-1">
                    {moods.map((m) => (
                      <button
                        key={m}
                        onClick={() => updateEntry("mood", m)}
                        className={`text-lg p-1 rounded transition-all ${active.mood === m ? "bg-primary/15 scale-110" : "opacity-50 hover:opacity-100"}`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <button onClick={() => deleteEntry(active.id)} className="p-1 rounded hover:bg-secondary transition-colors">
                  <MaterialIcon icon="delete" className="text-lg text-muted-foreground hover:text-destructive" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write your thoughts..."
                  className="w-full h-full resize-none bg-transparent px-6 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none lined-paper font-sans text-sm leading-8"
                />
              </div>
              <div className="px-6 py-2 border-t border-border">
                <p className="text-xs text-muted-foreground">Auto-saved</p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <MaterialIcon icon="menu_book" className="text-6xl mb-4 block" />
                <p>Select an entry or create a new one</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Journal;
