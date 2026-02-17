import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { SalaryComponent, Profile } from '../types';
import { toast } from 'sonner';
import {
  calculateMonthlySalaryGross,
  calculateMonthlySalaryDeductions,
  calculateMonthlySalaryNet,
  calculateYearlySalaryNet,
} from '../utils/calculations';

interface SalaryPlannerProps {
  salaryComponents: SalaryComponent[];
  selectedProfile: Profile;
  onAdd: (component: Omit<SalaryComponent, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdate: (id: string, updates: Partial<SalaryComponent>) => void;
  onDelete: (id: string) => void;
}

export const SalaryPlanner = ({
  salaryComponents,
  selectedProfile,
  onAdd,
  onUpdate,
  onDelete,
}: SalaryPlannerProps) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    componentName: '',
    componentType: 'Earning' as 'Earning' | 'Deduction',
    monthlyPlan: 0,
    yearlyPlan: 0,
    actualMonthly: 0,
    cumulativeActual: 0,
  });

  const filteredComponents = salaryComponents.filter((s) => s.profile === selectedProfile);
  const earnings = filteredComponents.filter((s) => s.componentType === 'Earning');
  const deductions = filteredComponents.filter((s) => s.componentType === 'Deduction');

  const monthlyGross = calculateMonthlySalaryGross(filteredComponents);
  const monthlyDeductions = calculateMonthlySalaryDeductions(filteredComponents);
  const monthlyNet = calculateMonthlySalaryNet(filteredComponents);
  const yearlyNet = calculateYearlySalaryNet(filteredComponents);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      onUpdate(editingId, { ...formData, profile: selectedProfile });
      toast.success('Salary component updated successfully');
      setEditingId(null);
    } else {
      onAdd({ ...formData, profile: selectedProfile });
      toast.success('Salary component added successfully');
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      componentName: '',
      componentType: 'Earning',
      monthlyPlan: 0,
      yearlyPlan: 0,
      actualMonthly: 0,
      cumulativeActual: 0,
    });
    setIsFormOpen(false);
  };

  const handleEdit = (component: SalaryComponent) => {
    setFormData({
      componentName: component.componentName,
      componentType: component.componentType,
      monthlyPlan: component.monthlyPlan,
      yearlyPlan: component.yearlyPlan,
      actualMonthly: component.actualMonthly,
      cumulativeActual: component.cumulativeActual,
    });
    setEditingId(component.id);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this salary component?')) {
      onDelete(id);
      toast.success('Salary component deleted successfully');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Salary Planner - {selectedProfile}</h2>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
        >
          <Plus className="w-5 h-5" />
          Add Component
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Monthly Gross</p>
          <p className="text-2xl font-bold text-green-600">
            ₹{monthlyGross.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Monthly Deductions</p>
          <p className="text-2xl font-bold text-red-600">
            ₹{monthlyDeductions.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Monthly Net</p>
          <p className="text-2xl font-bold text-blue-600">
            ₹{monthlyNet.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Yearly Net</p>
          <p className="text-2xl font-bold text-purple-600">
            ₹{yearlyNet.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {isFormOpen && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Salary Component' : 'New Salary Component'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Component Name</label>
                <input
                  type="text"
                  value={formData.componentName}
                  onChange={(e) =>
                    setFormData({ ...formData, componentName: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="e.g., Basic, HRA, PF, etc."
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.componentType}
                  onChange={(e) =>
                    setFormData({ ...formData, componentType: e.target.value as any })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="Earning">Earning</option>
                  <option value="Deduction">Deduction</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Monthly Plan</label>
                <input
                  type="number"
                  value={formData.monthlyPlan}
                  onChange={(e) =>
                    setFormData({ ...formData, monthlyPlan: parseFloat(e.target.value) })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Yearly Plan</label>
                <input
                  type="number"
                  value={formData.yearlyPlan}
                  onChange={(e) =>
                    setFormData({ ...formData, yearlyPlan: parseFloat(e.target.value) })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                  step="0.01"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Actual Monthly</label>
                <input
                  type="number"
                  value={formData.actualMonthly}
                  onChange={(e) =>
                    setFormData({ ...formData, actualMonthly: parseFloat(e.target.value) })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Cumulative Actual</label>
                <input
                  type="number"
                  value={formData.cumulativeActual}
                  onChange={(e) =>
                    setFormData({ ...formData, cumulativeActual: parseFloat(e.target.value) })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4 text-green-700">Earnings</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">
                    Component
                  </th>
                  <th className="px-3 py-2 text-right text-xs font-medium text-gray-500">
                    Monthly
                  </th>
                  <th className="px-3 py-2 text-right text-xs font-medium text-gray-500">
                    Yearly
                  </th>
                  <th className="px-3 py-2 text-center text-xs font-medium text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {earnings.map((component) => (
                  <tr key={component.id}>
                    <td className="px-3 py-2 text-sm">{component.componentName}</td>
                    <td className="px-3 py-2 text-sm text-right">
                      ₹{component.monthlyPlan.toLocaleString('en-IN')}
                    </td>
                    <td className="px-3 py-2 text-sm text-right">
                      ₹{component.yearlyPlan.toLocaleString('en-IN')}
                    </td>
                    <td className="px-3 py-2 text-sm">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(component)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(component.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {earnings.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-3 py-4 text-center text-gray-500 text-sm">
                      No earnings found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4 text-red-700">Deductions</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">
                    Component
                  </th>
                  <th className="px-3 py-2 text-right text-xs font-medium text-gray-500">
                    Monthly
                  </th>
                  <th className="px-3 py-2 text-right text-xs font-medium text-gray-500">
                    Yearly
                  </th>
                  <th className="px-3 py-2 text-center text-xs font-medium text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {deductions.map((component) => (
                  <tr key={component.id}>
                    <td className="px-3 py-2 text-sm">{component.componentName}</td>
                    <td className="px-3 py-2 text-sm text-right">
                      ₹{component.monthlyPlan.toLocaleString('en-IN')}
                    </td>
                    <td className="px-3 py-2 text-sm text-right">
                      ₹{component.yearlyPlan.toLocaleString('en-IN')}
                    </td>
                    <td className="px-3 py-2 text-sm">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(component)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(component.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {deductions.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-3 py-4 text-center text-gray-500 text-sm">
                      No deductions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
