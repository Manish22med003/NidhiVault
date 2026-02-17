import { useState } from 'react';
import { Plus, Edit, Trash2, ArrowUpDown } from 'lucide-react';
import { Transaction, Account, Category, Subcategory, Profile } from '../types';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';

interface TransactionManagerProps {
  transactions: Transaction[];
  accounts: Account[];
  categories: Category[];
  subcategories: Subcategory[];
  selectedProfile: Profile;
  onAdd: (transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdate: (id: string, updates: Partial<Transaction>) => void;
  onDelete: (id: string) => void;
}

export const TransactionManager = ({
  transactions,
  accounts,
  categories,
  subcategories,
  selectedProfile,
  onAdd,
  onUpdate,
  onDelete,
}: TransactionManagerProps) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    type: 'Expense' as 'Income' | 'Expense' | 'Transfer',
    originalAmount: 0,
    originalCurrency: 'INR',
    conversionRate: 1,
    categoryId: '',
    subcategoryId: '',
    accountId: '',
    fromAccountId: '',
    toAccountId: '',
    isRecurring: false,
    frequency: 'Monthly' as any,
    isTaxableIncome: 'No' as 'Yes' | 'No',
    taxOwner: selectedProfile,
  });

  const filteredTransactions = transactions
    .filter((t) => t.profile === selectedProfile)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filteredSubcategories = subcategories.filter(
    (s) => s.parentCategoryId === formData.categoryId
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const inrAmount = formData.originalAmount * formData.conversionRate;

    if (formData.type === 'Transfer') {
      if (!formData.fromAccountId || !formData.toAccountId) {
        toast.error('Please select both From and To accounts');
        return;
      }

      const groupId = uuidv4();

      onAdd({
        ...formData,
        type: 'Expense',
        accountId: formData.fromAccountId,
        inrAmount,
        profile: selectedProfile,
        transactionGroupId: groupId,
      });

      onAdd({
        ...formData,
        type: 'Income',
        accountId: formData.toAccountId,
        inrAmount,
        profile: selectedProfile,
        transactionGroupId: groupId,
      });

      toast.success('Transfer created successfully');
    } else {
      if (editingId) {
        onUpdate(editingId, { ...formData, inrAmount });
        toast.success('Transaction updated successfully');
        setEditingId(null);
      } else {
        onAdd({ ...formData, inrAmount, profile: selectedProfile });
        toast.success('Transaction added successfully');
      }
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      description: '',
      type: 'Expense',
      originalAmount: 0,
      originalCurrency: 'INR',
      conversionRate: 1,
      categoryId: '',
      subcategoryId: '',
      accountId: '',
      fromAccountId: '',
      toAccountId: '',
      isRecurring: false,
      frequency: 'Monthly',
      isTaxableIncome: 'No',
      taxOwner: selectedProfile,
    });
    setIsFormOpen(false);
  };

  const handleEdit = (transaction: Transaction) => {
    setFormData({
      date: transaction.date,
      description: transaction.description,
      type: transaction.type,
      originalAmount: transaction.originalAmount,
      originalCurrency: transaction.originalCurrency,
      conversionRate: transaction.conversionRate,
      categoryId: transaction.categoryId,
      subcategoryId: transaction.subcategoryId,
      accountId: transaction.accountId,
      fromAccountId: transaction.fromAccountId || '',
      toAccountId: transaction.toAccountId || '',
      isRecurring: transaction.isRecurring,
      frequency: transaction.frequency || 'Monthly',
      isTaxableIncome: transaction.isTaxableIncome,
      taxOwner: transaction.taxOwner,
    });
    setEditingId(transaction.id);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      onDelete(id);
      toast.success('Transaction deleted successfully');
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Income':
        return 'text-green-600 bg-green-100';
      case 'Expense':
        return 'text-red-600 bg-red-100';
      case 'Transfer':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Transactions</h2>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
        >
          <Plus className="w-5 h-5" />
          Add Transaction
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Transaction' : 'New Transaction'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value as any })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="Income">Income</option>
                  <option value="Expense">Expense</option>
                  <option value="Transfer">Transfer</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Amount</label>
                <input
                  type="number"
                  value={formData.originalAmount}
                  onChange={(e) =>
                    setFormData({ ...formData, originalAmount: parseFloat(e.target.value) })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Currency</label>
                <input
                  type="text"
                  value={formData.originalCurrency}
                  onChange={(e) =>
                    setFormData({ ...formData, originalCurrency: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Conversion Rate</label>
                <input
                  type="number"
                  value={formData.conversionRate}
                  onChange={(e) =>
                    setFormData({ ...formData, conversionRate: parseFloat(e.target.value) })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  step="0.01"
                />
              </div>
            </div>

            {formData.type === 'Transfer' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">From Account</label>
                  <select
                    value={formData.fromAccountId}
                    onChange={(e) =>
                      setFormData({ ...formData, fromAccountId: e.target.value })
                    }
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  >
                    <option value="">Select Account</option>
                    {accounts
                      .filter((a) => a.profile === selectedProfile)
                      .map((account) => (
                        <option key={account.id} value={account.id}>
                          {account.name}
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">To Account</label>
                  <select
                    value={formData.toAccountId}
                    onChange={(e) =>
                      setFormData({ ...formData, toAccountId: e.target.value })
                    }
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  >
                    <option value="">Select Account</option>
                    {accounts
                      .filter((a) => a.profile === selectedProfile)
                      .map((account) => (
                        <option key={account.id} value={account.id}>
                          {account.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Account</label>
                  <select
                    value={formData.accountId}
                    onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  >
                    <option value="">Select Account</option>
                    {accounts
                      .filter((a) => a.profile === selectedProfile)
                      .map((account) => (
                        <option key={account.id} value={account.id}>
                          {account.name}
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        categoryId: e.target.value,
                        subcategoryId: '',
                      })
                    }
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories
                      .filter((c) => c.type === formData.type || formData.type === 'Transfer')
                      .map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Subcategory</label>
                  <select
                    value={formData.subcategoryId}
                    onChange={(e) =>
                      setFormData({ ...formData, subcategoryId: e.target.value })
                    }
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    disabled={!formData.categoryId}
                  >
                    <option value="">Select Subcategory</option>
                    {filteredSubcategories.map((subcategory) => (
                      <option key={subcategory.id} value={subcategory.id}>
                        {subcategory.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Taxable Income</label>
                <select
                  value={formData.isTaxableIncome}
                  onChange={(e) =>
                    setFormData({ ...formData, isTaxableIncome: e.target.value as any })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tax Owner</label>
                <select
                  value={formData.taxOwner}
                  onChange={(e) =>
                    setFormData({ ...formData, taxOwner: e.target.value as any })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="Self">Self</option>
                  <option value="Wife">Wife</option>
                </select>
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
                  Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Description
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Type
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Amount
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Account
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Category
                </th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => {
                const account = accounts.find((a) => a.id === transaction.accountId);
                const category = categories.find((c) => c.id === transaction.categoryId);
                return (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">
                      {new Date(transaction.date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-sm">{transaction.description}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(
                          transaction.type
                        )}`}
                      >
                        {transaction.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-medium">
                      ₹{transaction.inrAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3 text-sm">{account?.name || '-'}</td>
                    <td className="px-4 py-3 text-sm">{category?.name || '-'}</td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(transaction)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(transaction.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                    No transactions found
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
