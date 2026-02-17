import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Loan, Goal, Profile } from '../types';
import { toast } from 'sonner';
import { calculateEMI, calculateGoalProgress } from '../utils/calculations';

interface LoanGoalManagerProps {
  loans: Loan[];
  goals: Goal[];
  selectedProfile: Profile;
  onAddLoan: (loan: Omit<Loan, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateLoan: (id: string, updates: Partial<Loan>) => void;
  onDeleteLoan: (id: string) => void;
  onAddGoal: (goal: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateGoal: (id: string, updates: Partial<Goal>) => void;
  onDeleteGoal: (id: string) => void;
}

export const LoanGoalManager = ({
  loans,
  goals,
  selectedProfile,
  onAddLoan,
  onUpdateLoan,
  onDeleteLoan,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
}: LoanGoalManagerProps) => {
  const [isLoanFormOpen, setIsLoanFormOpen] = useState(false);
  const [isGoalFormOpen, setIsGoalFormOpen] = useState(false);
  const [editingLoanId, setEditingLoanId] = useState<string | null>(null);
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);

  const [loanForm, setLoanForm] = useState({
    loanName: '',
    principal: 0,
    interestRate: 0,
    tenure: 0,
    outstandingBalance: 0,
  });

  const [goalForm, setGoalForm] = useState({
    goalName: '',
    targetAmount: 0,
    targetDate: '',
    monthlyContribution: 0,
    currentSaved: 0,
  });

  const filteredLoans = loans.filter((l) => l.profile === selectedProfile);
  const filteredGoals = goals.filter((g) => g.profile === selectedProfile);

  const handleLoanSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingLoanId) {
      onUpdateLoan(editingLoanId, { ...loanForm, profile: selectedProfile });
      toast.success('Loan updated successfully');
      setEditingLoanId(null);
    } else {
      onAddLoan({ ...loanForm, profile: selectedProfile });
      toast.success('Loan added successfully');
    }

    resetLoanForm();
  };

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingGoalId) {
      onUpdateGoal(editingGoalId, { ...goalForm, profile: selectedProfile });
      toast.success('Goal updated successfully');
      setEditingGoalId(null);
    } else {
      onAddGoal({ ...goalForm, profile: selectedProfile });
      toast.success('Goal added successfully');
    }

    resetGoalForm();
  };

  const resetLoanForm = () => {
    setLoanForm({
      loanName: '',
      principal: 0,
      interestRate: 0,
      tenure: 0,
      outstandingBalance: 0,
    });
    setIsLoanFormOpen(false);
  };

  const resetGoalForm = () => {
    setGoalForm({
      goalName: '',
      targetAmount: 0,
      targetDate: '',
      monthlyContribution: 0,
      currentSaved: 0,
    });
    setIsGoalFormOpen(false);
  };

  const handleEditLoan = (loan: Loan) => {
    setLoanForm({
      loanName: loan.loanName,
      principal: loan.principal,
      interestRate: loan.interestRate,
      tenure: loan.tenure,
      outstandingBalance: loan.outstandingBalance,
    });
    setEditingLoanId(loan.id);
    setIsLoanFormOpen(true);
  };

  const handleEditGoal = (goal: Goal) => {
    setGoalForm({
      goalName: goal.goalName,
      targetAmount: goal.targetAmount,
      targetDate: goal.targetDate,
      monthlyContribution: goal.monthlyContribution,
      currentSaved: goal.currentSaved,
    });
    setEditingGoalId(goal.id);
    setIsGoalFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loans Section */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Loans</h2>
            <button
              onClick={() => setIsLoanFormOpen(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
            >
              <Plus className="w-5 h-5" />
              Add Loan
            </button>
          </div>

          {isLoanFormOpen && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">
                {editingLoanId ? 'Edit Loan' : 'New Loan'}
              </h3>
              <form onSubmit={handleLoanSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Loan Name</label>
                  <input
                    type="text"
                    value={loanForm.loanName}
                    onChange={(e) => setLoanForm({ ...loanForm, loanName: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Principal</label>
                    <input
                      type="number"
                      value={loanForm.principal}
                      onChange={(e) =>
                        setLoanForm({ ...loanForm, principal: parseFloat(e.target.value) })
                      }
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                      step="0.01"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Interest Rate (%)</label>
                    <input
                      type="number"
                      value={loanForm.interestRate}
                      onChange={(e) =>
                        setLoanForm({ ...loanForm, interestRate: parseFloat(e.target.value) })
                      }
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                      step="0.01"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Tenure (months)</label>
                    <input
                      type="number"
                      value={loanForm.tenure}
                      onChange={(e) =>
                        setLoanForm({ ...loanForm, tenure: parseInt(e.target.value) })
                      }
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Outstanding Balance</label>
                    <input
                      type="number"
                      value={loanForm.outstandingBalance}
                      onChange={(e) =>
                        setLoanForm({
                          ...loanForm,
                          outstandingBalance: parseFloat(e.target.value),
                        })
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
                    onClick={resetLoanForm}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    {editingLoanId ? 'Update' : 'Add'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="space-y-3">
            {filteredLoans.map((loan) => {
              const emi = calculateEMI(loan.principal, loan.interestRate, loan.tenure);
              return (
                <div key={loan.id} className="bg-white rounded-lg shadow p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold">{loan.loanName}</h4>
                      <p className="text-sm text-gray-500">{loan.tenure} months</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditLoan(loan)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this loan?')) {
                            onDeleteLoan(loan.id);
                            toast.success('Loan deleted successfully');
                          }
                        }}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">EMI:</span>
                      <span className="ml-2 font-medium">₹{emi.toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Rate:</span>
                      <span className="ml-2 font-medium">{loan.interestRate}%</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Outstanding:</span>
                      <span className="ml-2 font-medium text-red-600">
                        ₹{loan.outstandingBalance.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            {filteredLoans.length === 0 && (
              <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
                No loans found
              </div>
            )}
          </div>
        </div>

        {/* Goals Section */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Goals</h2>
            <button
              onClick={() => setIsGoalFormOpen(true)}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700"
            >
              <Plus className="w-5 h-5" />
              Add Goal
            </button>
          </div>

          {isGoalFormOpen && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">
                {editingGoalId ? 'Edit Goal' : 'New Goal'}
              </h3>
              <form onSubmit={handleGoalSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Goal Name</label>
                  <input
                    type="text"
                    value={goalForm.goalName}
                    onChange={(e) => setGoalForm({ ...goalForm, goalName: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Target Amount</label>
                    <input
                      type="number"
                      value={goalForm.targetAmount}
                      onChange={(e) =>
                        setGoalForm({ ...goalForm, targetAmount: parseFloat(e.target.value) })
                      }
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                      step="0.01"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Target Date</label>
                    <input
                      type="date"
                      value={goalForm.targetDate}
                      onChange={(e) => setGoalForm({ ...goalForm, targetDate: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Monthly Contribution</label>
                    <input
                      type="number"
                      value={goalForm.monthlyContribution}
                      onChange={(e) =>
                        setGoalForm({
                          ...goalForm,
                          monthlyContribution: parseFloat(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                      step="0.01"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Current Saved</label>
                    <input
                      type="number"
                      value={goalForm.currentSaved}
                      onChange={(e) =>
                        setGoalForm({ ...goalForm, currentSaved: parseFloat(e.target.value) })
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
                    onClick={resetGoalForm}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    {editingGoalId ? 'Update' : 'Add'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="space-y-3">
            {filteredGoals.map((goal) => {
              const progress = calculateGoalProgress(goal.currentSaved, goal.targetAmount);
              return (
                <div key={goal.id} className="bg-white rounded-lg shadow p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold">{goal.goalName}</h4>
                      <p className="text-sm text-gray-500">
                        Target: {new Date(goal.targetDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditGoal(goal)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this goal?')) {
                            onDeleteGoal(goal.id);
                            toast.success('Goal deleted successfully');
                          }
                        }}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">{progress.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        ₹{goal.currentSaved.toLocaleString('en-IN')}
                      </span>
                      <span className="font-medium">
                        ₹{goal.targetAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            {filteredGoals.length === 0 && (
              <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
                No goals found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
