import { useState, useMemo } from 'react';
import { Plus, Edit, Trash2, Copy } from 'lucide-react';
import { Budget, Category, Transaction, Profile } from '../types';
import { toast } from 'sonner';
import {
  calculateBudgetActual,
  calculateBudgetRemaining,
  calculateBudgetProgress,
} from '../utils/calculations';

interface BudgetManagerProps {
  budgets: Budget[];
  categories: Category[];
  transactions: Transaction[];
  selectedProfile: Profile;
  onAdd: (budget: Omit<Budget, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdate: (id: string, updates: Partial<Budget>) => void;
  onDelete: (id: string) => void;
}

export const BudgetManager = ({
  budgets,
  categories,
  transactions,
  selectedProfile,
  onAdd,
  onUpdate,
  onDelete,
}: BudgetManagerProps) => {
  const currentMonth = new Date().toISOString().substring(0, 7);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    categoryId: '',
    month: currentMonth,
    plannedAmount: 0,
  });

  const filteredBudgets = budgets.filter(
    (b) => b.profile === selectedProfile && b.month === selectedMonth
  );

  const budgetData = useMemo(() => {
    return filteredBudgets.map((budget) => {
      const category = categories.find((c) => c.id === budget.categoryId);
      const actual = calculateBudgetActual(budget.categoryId, budget.month, transactions);
      const remaining = calculateBudgetRemaining(budget.plannedAmount, actual);
      const progress = calculateBudgetProgress(actual, budget.plannedAmount);

      return {
        ...budget,
        category,
        actual,
        remaining,
        progress,
      };
    });
  }, [filteredBudgets, categories, transactions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      onUpdate(editingId, formData);
      toast.success('Budget updated successfully');
      setEditingId(null);
    } else {
      onAdd({ ...formData, profile: selectedProfile });
      toast.success('Budget added successfully');
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      categoryId: '',
      month: currentMonth,
      plannedAmount: 0,
    });
    setIsFormOpen(false);
  };

  const handleEdit = (budget: Budget) => {
    setFormData({
      categoryId: budget.categoryId,
      month: budget.month,
      plannedAmount: budget.plannedAmount,
    });
    setEditingId(budget.id);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this budget?')) {
      onDelete(id);
      toast.success('Budget deleted successfully');
    }
  };

  const handleCopyFromPreviousMonth = () => {
    const date = new Date(selectedMonth + '-01');
    date.setMonth(date.getMonth() - 1);
    const previousMonth = date.toISOString().substring(0, 7);

    const previousBudgets = budgets.filter(
      (b) => b.profile === selectedProfile && b.month === previousMonth
    );

    if (previousBudgets.length === 0) {
      toast.error('No budgets found in previous month');
      return;
    }

    previousBudgets.forEach((budget) => {
      onAdd({
        categoryId: budget.categoryId,
        month: selectedMonth,
        plannedAmount: budget.plannedAmount,
        profile: selectedProfile,
      });
    });

    toast.success(`Copied ${previousBudgets.length} budgets from previous month`);
  };

  const expenseCategories = categories.filter((c) => c.type === 'Expense');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Budgets</h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopyFromPreviousMonth}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700"
          >
            <Copy className="w-5 h-5" />
            Copy Previous Month
          </button>
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
          >
            <Plus className="w-5 h-5" />
            Add Budget
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <label className="block text-sm font-medium mb-2">Select Month</label>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      {isFormOpen && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Budget' : 'New Budget'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                >
                  <option value="">Select Category</option>
                  {expenseCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Month</label>
                <input
                  type="month"
                  value={formData.month}
                  onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Planned Amount</label>
                <input
                  type="number"
                  value={formData.plannedAmount}
                  onChange={(e) =>
                    setFormData({ ...formData, plannedAmount: parseFloat(e.target.value) })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                  step="0.01"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                {editingId ? 'Update' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Category
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Planned
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Actual
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Remaining
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Progress
                </th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {budgetData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium">
                    {item.category?.name || 'Unknown'}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    ₹{item.plannedAmount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    ₹{item.actual.toLocaleString('en-IN')}
                  </td>
                  <td
                    className={`px-4 py-3 text-sm text-right font-medium ${
                      item.remaining < 0 ? 'text-red-600' : 'text-green-600'
                    }`}
                  >
                    ₹{item.remaining.toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            item.progress > 100 ? 'bg-red-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(item.progress, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium w-12 text-right">
                        {item.progress.toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {budgetData.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                    No budgets found for this month
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
