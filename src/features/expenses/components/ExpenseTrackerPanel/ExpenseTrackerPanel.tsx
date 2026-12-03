import React, { useState, useEffect } from "react";
import { Plus, X, Trash2, DollarSign, Loader, TrendingUp } from "lucide-react";
import { useAppDispatch } from "@/app/hooks";
import { showSnackbar } from "@/components/GlobalSnackbar/snackbarSlice";
import { getExpensesApi, getExpenseSummaryApi, addExpenseApi, deleteExpenseApi } from "@/features/expenses/expenseApi";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const overlayStyle: React.CSSProperties = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1000,
  display: "flex", alignItems: "center", justifyContent: "center", padding: 20
};

const ExpenseTrackerPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const [expenses, setExpenses] = useState<any[]>([]);
  const [summary, setSummary] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [newExpense, setNewExpense] = useState({
    title: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    category: "Equipment",
    description: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resExp, resSum] = await Promise.all([
        getExpensesApi(),
        getExpenseSummaryApi(30)
      ]);
      setExpenses(resExp.data.expenses || []);
      setSummary(resSum.data.summary || []);
    } catch (error) {
      console.error(error);
      dispatch(showSnackbar({ message: "Failed to load expenses", type: "error" }));
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async () => {
    if (!newExpense.title || !newExpense.amount) {
      dispatch(showSnackbar({ message: "Title and Amount are required", type: "error" }));
      return;
    }
    setSubmitting(true);
    try {
      await addExpenseApi({
        title: newExpense.title,
        amount: Number(newExpense.amount),
        date: newExpense.date,
        category: newExpense.category,
        description: newExpense.description
      });
      dispatch(showSnackbar({ message: "Expense added successfully", type: "success" }));
      setShowAddModal(false);
      setNewExpense({ title: "", amount: "", date: new Date().toISOString().split("T")[0], category: "Equipment", description: "" });
      fetchData();
    } catch (error) {
      dispatch(showSnackbar({ message: "Failed to add expense", type: "error" }));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;
    try {
      await deleteExpenseApi(id);
      dispatch(showSnackbar({ message: "Expense deleted", type: "success" }));
      fetchData();
    } catch (error) {
      dispatch(showSnackbar({ message: "Failed to delete expense", type: "error" }));
    }
  };

  const totalSpent = summary.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="page-container">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="page-title">Expense Tracker</h2>
          <p className="page-subtitle">Track and manage your gym purchases</p>
        </div>
        <button className="inline-flex items-center gap-2 py-2.5 px-5.5 [background:#4f46e5] text-[#fff] [border:none] rounded-xl text-[14px] font-bold cursor-pointer [box-shadow:0_4px_12px_rgba(79,70,229,0.2)]" 
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={16} /> Add Expense
        </button>
      </div>

      <div className="flex gap-5 mb-6 flex-wrap">
        <div className="gym-card [flex:1_1_300px]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-[48px] h-[48px] rounded-xl [background:rgba(239,68,68,0.1)] flex items-center justify-center">
              <TrendingUp size={24} style={{ color: "#ef4444" }} />
            </div>
            <div>
              <p className="text-[0.9rem] text-[color:var(--text-secondary)] font-semibold">Total Spent (Last 30 Days)</p>
              <h3 className="text-[1.8rem] font-bold text-[color:var(--text-primary)]">₹{totalSpent.toLocaleString()}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="gym-card mb-6">
        <h3 className="text-[1.1rem] font-bold mb-4">Spending Trends</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={summary} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tickFormatter={(val) => new Date(val).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} style={{ fontSize: 12, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
              <YAxis style={{ fontSize: 12, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", background: "var(--bg-primary)", color: "var(--text-primary)" }} />
              <Area type="monotone" dataKey="amount" name="Amount Spent" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="gym-card">
        <h3 className="text-[1.1rem] font-bold mb-4">Recent Purchases</h3>
        {loading ? (
          <div className="flex justify-center p-5"><Loader size={24} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} /></div>
        ) : expenses.length === 0 ? (
          <div className="text-center p-10 text-[color:var(--text-secondary)]">
            <DollarSign size={40} style={{ margin: "0 auto 12px", opacity: 0.5 }} />
            <p>No expenses recorded yet.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="gym-table">
              <thead>
                <tr>
                  <th>DATE</th>
                  <th>TITLE & DESC</th>
                  <th>CATEGORY</th>
                  <th>AMOUNT</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp: any) => (
                  <tr key={exp._id}>
                    <td>{new Date(exp.date).toLocaleDateString('en-GB')}</td>
                    <td>
                      <div className="font-semibold">{exp.title}</div>
                      {exp.description && <div className="text-[0.8rem] text-[color:var(--text-secondary)]">{exp.description}</div>}
                    </td>
                    <td><span className="py-1 px-2 [background:var(--bg-secondary)] rounded-sm text-[0.85rem]">{exp.category}</span></td>
                    <td className="font-semibold">₹{exp.amount.toLocaleString()}</td>
                    <td>
                      <button className="[background:none] [border:none] text-[#ef4444] cursor-pointer" onClick={() => handleDeleteExpense(exp._id)} title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAddModal && (
        <div style={overlayStyle}>
          <div className="gym-card max-w-[440px] w-full p-8">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-[1.2rem] font-bold">Add Expense</h3>
              <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={() => setShowAddModal(false)}><X size={20} /></button>
            </div>
            <div className="flex flex-col gap-4">
              <div>
                <label className="form-label">Item / Title *</label>
                <input type="text" value={newExpense.title} onChange={e => setNewExpense({ ...newExpense, title: e.target.value })} placeholder="e.g. 2 Dumbbells" className="form-input" />
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="form-label">Amount (₹) *</label>
                  <input type="number" value={newExpense.amount} onChange={e => setNewExpense({ ...newExpense, amount: e.target.value })} placeholder="0.00" className="form-input" />
                </div>
                <div className="flex-1">
                  <label className="form-label">Date</label>
                  <input type="date" value={newExpense.date} onChange={e => setNewExpense({ ...newExpense, date: e.target.value })} className="form-input" />
                </div>
              </div>
              <div>
                <label className="form-label">Category</label>
                <select value={newExpense.category} onChange={e => setNewExpense({ ...newExpense, category: e.target.value })} className="form-input">
                  <option value="Equipment">Equipment</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Supplements">Supplements</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="form-label">Description (Optional)</label>
                <input type="text" value={newExpense.description} onChange={e => setNewExpense({ ...newExpense, description: e.target.value })} placeholder="More details..." className="form-input" />
              </div>
              <button className="btn-blue mt-2 justify-center" disabled={submitting} onClick={handleAddExpense}>
                {submitting ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : "Save Expense"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseTrackerPanel;
