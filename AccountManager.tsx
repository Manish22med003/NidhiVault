import { useState } from 'react';
import { Plus, Edit, Trash2, Wallet, CreditCard as CreditCardIcon, Banknote } from 'lucide-react';
import { Account, Profile } from '../types';
import { toast } from 'sonner';
import { calculateCreditUtilization, calculateAvailableCredit } from '../utils/calculations';

interface AccountManagerProps {
  accounts: Account[];
  selectedProfile: Profile;
  onAdd: (account: Omit<Account, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdate: (id: string, updates: Partial<Account>) => void;
  onDelete: (id: string) => void;
}

export const AccountManager = ({
  accounts,
  selectedProfile,
  onAdd,
  onUpdate,
  onDelete,
}: AccountManagerProps) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Bank' as 'Bank' | 'Cash' | 'CreditCard',
    balance: 0,
    creditLimit: 0,
    billingDay: 1,
    unbilledAmount: 0,
    billedAmount: 0,
  });

  const filteredAccounts = accounts.filter((a) => a.profile === selectedProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const accountData: any = {
      name: formData.name,
      type: formData.type,
      balance: formData.balance,
      profile: selectedProfile,
    };

    if (formData.type === 'CreditCard') {
      accountData.creditLimit = formData.creditLimit;
      accountData.billingDay = formData.billingDay;
      accountData.unbilledAmount = formData.unbilledAmount;
      accountData.billedAmount = formData.billedAmount;
    }

    if (editingId) {
      onUpdate(editingId, accountData);
      toast.success('Account updated successfully');
      setEditingId(null);
    } else {
      onAdd(accountData);
      toast.success('Account added successfully');
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'Bank',
      balance: 0,
      creditLimit: 0,
      billingDay: 1,
      unbilledAmount: 0,
      billedAmount: 0,
    });
    setIsFormOpen(false);
  };

  const handleEdit = (account: Account) => {
    setFormData({
      name: account.name,
      type: account.type,
      balance: account.balance,
      creditLimit: account.creditLimit || 0,
      billingDay: account.billingDay || 1,
      unbilledAmount: account.unbilledAmount || 0,
      billedAmount: account.billedAmount || 0,
    });
    setEditingId(account.id);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this account?')) {
      onDelete(id);
      toast.success('Account deleted successfully');
    }
  };

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'Bank':
        return Wallet;
      case 'Cash':
        return Banknote;
      case 'CreditCard':
        return CreditCardIcon;
      default:
        return Wallet;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Accounts</h2>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
        >
          <Plus className="w-5 h-5" />
          Add Account
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Account' : 'New Account'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Account Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="Bank">Bank</option>
                  <option value="Cash">Cash</option>
                  <option value="CreditCard">Credit Card</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                {formData.type === 'CreditCard' ? 'Initial Balance' : 'Balance'}
              </label>
              <input
                type="number"
                value={formData.balance}
                onChange={(e) => setFormData({ ...formData, balance: parseFloat(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
                step="0.01"
              />
            </div>

            {formData.type === 'CreditCard' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Credit Limit</label>
                    <input
                      type="number"
                      value={formData.creditLimit}
                      onChange={(e) =>
                        setFormData({ ...formData, creditLimit: parseFloat(e.target.value) })
                      }
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      step="0.01"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Billing Day</label>
                    <input
                      type="number"
                      value={formData.billingDay}
                      onChange={(e) =>
                        setFormData({ ...formData, billingDay: parseInt(e.target.value) })
                      }
                      min="1"
                      max="31"
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Unbilled Amount</label>
                    <input
                      type="number"
                      value={formData.unbilledAmount}
                      onChange={(e) =>
                        setFormData({ ...formData, unbilledAmount: parseFloat(e.target.value) })
                      }
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      step="0.01"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Billed Amount</label>
                    <input
                      type="number"
                      value={formData.billedAmount}
                      onChange={(e) =>
                        setFormData({ ...formData, billedAmount: parseFloat(e.target.value) })
                      }
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      step="0.01"
                    />
                  </div>
                </div>
              </>
            )}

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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAccounts.map((account) => {
          const Icon = getAccountIcon(account.type);
          return (
            <div key={account.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-indigo-100 p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{account.name}</h3>
                    <p className="text-sm text-gray-500">{account.type}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(account)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(account.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {account.type === 'CreditCard' ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Limit</span>
                    <span className="font-medium">
                      ₹{account.creditLimit?.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Unbilled</span>
                    <span className="font-medium">
                      ₹{account.unbilledAmount?.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Billed</span>
                    <span className="font-medium">
                      ₹{account.billedAmount?.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Available</span>
                    <span className="font-medium text-green-600">
                      ₹{calculateAvailableCredit(account).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Utilization</span>
                    <span
                      className={`font-medium ${
                        calculateCreditUtilization(account) > 30
                          ? 'text-red-600'
                          : 'text-green-600'
                      }`}
                    >
                      {calculateCreditUtilization(account).toFixed(1)}%
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-2xl font-bold text-indigo-600">
                  ₹{account.balance.toLocaleString('en-IN')}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredAccounts.length === 0 && (
        <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
          No accounts found. Add your first account to get started.
        </div>
      )}
    </div>
  );
};
