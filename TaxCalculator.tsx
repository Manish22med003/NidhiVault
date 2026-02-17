import { useState, useMemo } from 'react';
import { Plus, Edit, Trash2, Calculator } from 'lucide-react';
import { TaxProfile, SalaryComponent, Transaction, Profile } from '../types';
import { toast } from 'sonner';
import { calculateTax, calculateMonthlySalaryGross } from '../utils/calculations';

interface TaxCalculatorProps {
  taxProfiles: TaxProfile[];
  salaryComponents: SalaryComponent[];
  transactions: Transaction[];
  selectedProfile: Profile;
  onAdd: (profile: Omit<TaxProfile, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdate: (id: string, updates: Partial<TaxProfile>) => void;
  onDelete: (id: string) => void;
}

export const TaxCalculator = ({
  taxProfiles,
  salaryComponents,
  transactions,
  selectedProfile,
  onAdd,
  onUpdate,
  onDelete,
}: TaxCalculatorProps) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    assessmentYear: '2025-26',
    standardDeduction: 50000,
  });

  const filteredProfiles = taxProfiles.filter((p) => p.profile === selectedProfile);
  const currentProfile = filteredProfiles[0];

  const taxCalculation = useMemo(() => {
    const profileSalary = salaryComponents.filter((s) => s.profile === selectedProfile);
    const yearlySalary = profileSalary
      .filter((s) => s.componentType === 'Earning')
      .reduce((sum, s) => sum + s.yearlyPlan, 0);

    const otherIncome = transactions
      .filter(
        (t) =>
          t.profile === selectedProfile &&
          t.type === 'Income' &&
          t.isTaxableIncome === 'Yes' &&
          t.taxOwner === selectedProfile
      )
      .reduce((sum, t) => sum + t.inrAmount, 0);

    const grossIncome = yearlySalary + otherIncome;
    const standardDeduction = currentProfile?.standardDeduction || 50000;
    const taxableIncome = Math.max(0, grossIncome - standardDeduction);
    const tax = calculateTax(taxableIncome);

    return {
      yearlySalary,
      otherIncome,
      grossIncome,
      standardDeduction,
      taxableIncome,
      tax,
    };
  }, [salaryComponents, transactions, selectedProfile, currentProfile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      onUpdate(editingId, { ...formData, profile: selectedProfile });
      toast.success('Tax profile updated successfully');
      setEditingId(null);
    } else {
      onAdd({ ...formData, profile: selectedProfile });
      toast.success('Tax profile added successfully');
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      assessmentYear: '2025-26',
      standardDeduction: 50000,
    });
    setIsFormOpen(false);
  };

  const handleEdit = (profile: TaxProfile) => {
    setFormData({
      assessmentYear: profile.assessmentYear,
      standardDeduction: profile.standardDeduction,
    });
    setEditingId(profile.id);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this tax profile?')) {
      onDelete(id);
      toast.success('Tax profile deleted successfully');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Tax Calculator - {selectedProfile}</h2>
        {!currentProfile && (
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
          >
            <Plus className="w-5 h-5" />
            Add Tax Profile
          </button>
        )}
      </div>

      {currentProfile && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-semibold">Tax Profile</h3>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(currentProfile)}
                className="text-blue-600 hover:text-blue-800"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(currentProfile.id)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Assessment Year:</span>
              <span className="ml-2 font-medium">{currentProfile.assessmentYear}</span>
            </div>
            <div>
              <span className="text-gray-600">Standard Deduction:</span>
              <span className="ml-2 font-medium">
                ₹{currentProfile.standardDeduction.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      )}

      {isFormOpen && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Tax Profile' : 'New Tax Profile'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Assessment Year</label>
                <input
                  type="text"
                  value={formData.assessmentYear}
                  onChange={(e) => setFormData({ ...formData, assessmentYear: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="e.g., 2025-26"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Standard Deduction</label>
                <input
                  type="number"
                  value={formData.standardDeduction}
                  onChange={(e) =>
                    setFormData({ ...formData, standardDeduction: parseFloat(e.target.value) })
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

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-6">Income Tax Calculation (New Regime)</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-700">Yearly Salary Income</span>
            <span className="font-semibold">
              ₹{taxCalculation.yearlySalary.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-700">Other Taxable Income</span>
            <span className="font-semibold">
              ₹{taxCalculation.otherIncome.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-700 font-medium">Gross Total Income</span>
            <span className="font-bold text-lg">
              ₹{taxCalculation.grossIncome.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-700">Less: Standard Deduction</span>
            <span className="font-semibold text-green-600">
              - ₹{taxCalculation.standardDeduction.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-700 font-medium">Taxable Income</span>
            <span className="font-bold text-lg text-blue-600">
              ₹{taxCalculation.taxableIncome.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between items-center pt-3">
            <span className="text-gray-900 font-bold text-lg">Income Tax Payable</span>
            <span className="font-bold text-2xl text-red-600">
              ₹{taxCalculation.tax.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6">
        <h4 className="font-semibold text-blue-900 mb-3">Tax Slabs (New Regime)</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-blue-800">₹0 - ₹3,00,000</span>
            <span className="font-medium text-blue-900">Nil</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-800">₹3,00,001 - ₹7,00,000</span>
            <span className="font-medium text-blue-900">5%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-800">₹7,00,001 - ₹10,00,000</span>
            <span className="font-medium text-blue-900">10%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-800">₹10,00,001 - ₹12,00,000</span>
            <span className="font-medium text-blue-900">15%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-800">₹12,00,001 - ₹15,00,000</span>
            <span className="font-medium text-blue-900">20%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-800">Above ₹15,00,000</span>
            <span className="font-medium text-blue-900">30%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
