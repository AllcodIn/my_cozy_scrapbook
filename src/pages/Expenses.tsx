import { useState } from "react";
import MaterialIcon from "@/components/MaterialIcon";
import { store, Expense } from "@/lib/store";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const expenseCategories = [
  { name: "Food", icon: "restaurant" },
  { name: "Transport", icon: "directions_car" },
  { name: "Leisure", icon: "sports_esports" },
  { name: "Health", icon: "health_and_safety" },
  { name: "Shopping", icon: "shopping_bag" },
  { name: "Bills", icon: "receipt_long" },
  { name: "Other", icon: "more_horiz" },
];

const pieColors = [
  "hsl(14, 49%, 54%)",
  "hsl(33, 64%, 60%)",
  "hsl(145, 50%, 40%)",
  "hsl(200, 50%, 50%)",
  "hsl(280, 40%, 55%)",
  "hsl(50, 60%, 50%)",
  "hsl(0, 0%, 60%)",
];

const Expenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>(store.getExpenses());
  const budget = store.getBudget();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], category: "Food", description: "", amount: "" });

  const save = (updated: Expense[]) => {
    setExpenses(updated);
    store.setExpenses(updated);
  };

  const addExpense = () => {
    if (!form.description.trim() || !form.amount) return;
    const exp: Expense = {
      id: crypto.randomUUID(),
      date: form.date,
      category: form.category,
      description: form.description.trim(),
      amount: parseFloat(form.amount),
    };
    save([exp, ...expenses]);
    setForm({ date: new Date().toISOString().split("T")[0], category: "Food", description: "", amount: "" });
    setShowForm(false);
  };

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = budget - total;
  const byCategory = expenseCategories.map((c) => ({
    name: c.name,
    value: expenses.filter((e) => e.category === c.name).reduce((s, e) => s + e.amount, 0),
  })).filter((c) => c.value > 0);

  const biggest = byCategory.length ? byCategory.reduce((a, b) => (a.value > b.value ? a : b)).name : "—";

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-serif font-semibold text-foreground">Expenses</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg shadow-warm hover:opacity-90 transition-opacity text-sm font-medium"
        >
          <MaterialIcon icon="add" className="text-lg" />
          Add Expense
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card rounded-xl p-5 shadow-warm">
          <p className="text-xs text-muted-foreground mb-1">Total Spent</p>
          <p className="text-2xl font-serif font-semibold text-foreground">${total.toFixed(2)}</p>
        </div>
        <div className="bg-card rounded-xl p-5 shadow-warm">
          <p className="text-xs text-muted-foreground mb-1">Biggest Category</p>
          <p className="text-2xl font-serif font-semibold text-foreground">{biggest}</p>
        </div>
        <div className="bg-card rounded-xl p-5 shadow-warm">
          <p className="text-xs text-muted-foreground mb-1">Budget Remaining</p>
          <p className={`text-2xl font-serif font-semibold ${remaining >= 0 ? "text-success" : "text-destructive"}`}>
            ${remaining.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Chart + Form row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {byCategory.length > 0 && (
          <div className="bg-card rounded-xl p-6 shadow-warm flex flex-col items-center">
            <h3 className="font-serif text-lg font-medium mb-4 self-start text-foreground">Spending Breakdown</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={byCategory} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value">
                  {byCategory.map((_, i) => (
                    <Cell key={i} fill={pieColors[i % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => `$${v.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 mt-2">
              {byCategory.map((c, i) => (
                <span key={c.name} className="flex items-center gap-1 text-xs text-muted-foreground">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: pieColors[i % pieColors.length] }} />
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {showForm && (
          <div className="bg-card rounded-xl p-6 shadow-warm space-y-3">
            <h3 className="font-serif text-lg font-medium text-foreground">New Expense</h3>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full bg-secondary rounded-lg px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full bg-secondary rounded-lg px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
              {expenseCategories.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full bg-secondary rounded-lg px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
            <input type="number" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="Amount" className="w-full bg-secondary rounded-lg px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
            <button onClick={addExpense} className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Add Expense
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      {expenses.length > 0 && (
        <div className="bg-card rounded-xl shadow-warm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Category</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Description</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">Amount</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp) => {
                  const catIcon = expenseCategories.find((c) => c.name === exp.category)?.icon || "more_horiz";
                  return (
                    <tr key={exp.id} className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors">
                      <td className="px-4 py-3 text-muted-foreground">{exp.date}</td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2">
                          <MaterialIcon icon={catIcon} className="text-lg text-primary" />
                          {exp.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-foreground">{exp.description}</td>
                      <td className="px-4 py-3 text-right font-medium text-destructive">${exp.amount.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Expenses;
