import { useState } from 'react';
import { Plus, Edit, Trash2, TrendingUp } from 'lucide-react';
import { Investment, Profile } from '../types';
import { toast } from 'sonner';
import { calculateInvestmentGainLoss } from '../utils/calculations';

interface InvestmentManagerProps {
  investments: Investment[];
  selectedProfile: Profile;
  onAdd: (investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdate: (id: string, updates: Partial<Investment>) => void;
  onDelete: (id: string) => void;
}

export const InvestmentManager = ({
  investments,
  selectedProfile,
  onAdd,
  onUpdate,
  onDelete,
}: InvestmentManagerProps) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'MF' as any,
    investedAmount: 0,
    currentValue: 0,
    eligibleForTaxBenefit: 'No' as 'Yes' | 'No',
    section: '80C' as any,
  });

  const filteredInvestments = investments.filter((i) => i.profile === selectedProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      onUpdate(editingId, { ...formData, profile: selectedProfile });
      toast.success('Investment updated successfully');
      setEditingId(null);
    } else {
      onAdd({ ...formData, profile: selectedProfile });
      toast.success('Investment added successfully');
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'MF',
      investedAmount: 0,
      currentValue: 0,
      eligibleForTaxBenefit: 'No',
      section: '80C',
    });
    setIsFormOpen(false);
  };

  const handleEdit = (investment: Investment) => {
    setFormData({
      name: investment.name,
      type: investment.type,
      investedAmount: investment.investedAmount,
      currentValue: investment.currentValue,
      eligibleForTaxBenefit: investment.eligibleForTaxBenefit,
      section: investment.section,
    });
    setEditingId(investment.id);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this investment?')) {
      onDelete(id);
      toast.success('Investment deleted successfully');
    }
  };

  const totalInvested = filteredInvestments.reduce((sum, i) => sum + i.investedAmount, 0);
  const totalCurrent = filteredInvestments.reduce((sum, i) => sum + i.currentValue, 0);
  const totalGainLoss = totalCurrent - totalInvested;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Investments</h2>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
        >
          <Plus className="w-5 h-5" />
          Add Investment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Total Invested</p>
          <p className="text-2xl font-bold text-blue-600">
            ₹{totalInvested.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Current Value</p>
          <p className="text-2xl font-bold text-purple-600">
            ₹{totalCurrent.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Gain/Loss</p>
          <p
            className={`text-2xl font-bold ${
              totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'
            }`}
          >
            ₹{totalGainLoss.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {isFormOpen && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Investment' : 'New Investment'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Investment Name</label>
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
                  <option value="MF">Mutual Fund</option>
                  <option value="Stock">Stock</option>
                  <option value="ELSS">ELSS</option>
                  <option value="LIC">LIC</option>
                  <option value="PPF">PPF</option>
                  <option value="FD">Fixed Deposit</option>
                  <option value="NPS">NPS</option>
                  <option value="Gold">Gold</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Invested Amount</label>
                <input
                  type="number"
                  value={formData.investedAmount}
                  onChange={(e) =>
                    setFormData({ ...formData, investedAmount: parseFloat(e.target.value) })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Current Value</label>
                <input
                  type="number"
                  value={formData.currentValue}
                  onChange={(e) =>
                    setFormData({ ...formData, currentValue: parseFloat(e.target.value) })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                  step="0.01"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Eligible for Tax Benefit</label>
                <select
                  value={formData.eligibleForTaxBenefit}
                  onChange={(e) =>
                    setFormData({ ...formData, eligibleForTaxBenefit: e.target.value as any })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Section</label>
                <select
                  value={formData.section}
                  onChange={(e) => setFormData({ ...formData, section: e.target.value as any })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="80C">80C</option>
                  <option value="80CCD">80CCD</option>
                  <option value="Other">Other</option>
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
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Type
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Invested
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Current Value
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Gain/Loss
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Tax Benefit
                </th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredInvestments.map((investment) => {
                const gainLoss = calculateInvestmentGainLoss(
                  investment.investedAmount,
                  investment.currentValue
                );
                return (
                  <tr key={investment.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium">{investment.name}</td>
                    <td className="px-4 py-3 text-sm">{investment.type}</td>
                    <td className="px-4 py-3 text-sm text-right">
                      ₹{investment.investedAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3 text-sm text-right">
                      ₹{investment.currentValue.toLocaleString('en-IN')}
                    </td>
                    <td
                      className={`px-4 py-3 text-sm text-right font-medium ${
                        gainLoss >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {gainLoss >= 0 ? '+' : ''}₹{gainLoss.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {investment.eligibleForTaxBenefit === 'Yes' ? (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          {investment.section}
                        </span>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(investment)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(investment.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredInvestments.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                    No investments found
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
