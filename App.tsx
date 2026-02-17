import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@radix-ui/react-tabs';
import { Lock } from 'lucide-react';
import { Toaster } from 'sonner';
import { storage } from './utils/storage';
import { useData } from './hooks/useData';
import { LockScreen } from './components/LockScreen';
import { Dashboard } from './components/Dashboard';
import { TransactionManager } from './components/TransactionManager';
import { AccountManager } from './components/AccountManager';
import { CategoryManager } from './components/CategoryManager';
import { BudgetManager } from './components/BudgetManager';
import { InvestmentManager } from './components/InvestmentManager';
import { LoanGoalManager } from './components/LoanGoalManager';
import { SalaryPlanner } from './components/SalaryPlanner';
import { TaxCalculator } from './components/TaxCalculator';
import { Profile } from './types';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<Profile | 'Household'>('Self');
  const [activeTab, setActiveTab] = useState('dashboard');

  const dataHooks = useData();

  useEffect(() => {
    setIsUnlocked(storage.isUnlocked());
  }, []);

  const handleUnlock = () => {
    storage.unlock();
    setIsUnlocked(true);
  };

  const handleLock = () => {
    storage.lock();
    setIsUnlocked(false);
  };

  if (!isUnlocked) {
    return <LockScreen onUnlock={handleUnlock} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Toaster position="top-right" />

      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-indigo-900">NidhiVault</h1>
              <p className="text-sm text-gray-600">Your Personal Financial Operating System</p>
            </div>
            <div className="flex items-center gap-4">
              <select
                value={selectedProfile}
                onChange={(e) => setSelectedProfile(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="Self">Self</option>
                <option value="Wife">Wife</option>
                <option value="Household">Household</option>
              </select>
              <button
                onClick={handleLock}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                <Lock className="w-4 h-4" />
                Lock
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="flex flex-wrap gap-2 bg-white p-2 rounded-lg shadow mb-6">
            <TabsTrigger
              value="dashboard"
              className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white hover:bg-gray-100 transition-colors"
            >
              Dashboard
            </TabsTrigger>
            <TabsTrigger
              value="transactions"
              className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white hover:bg-gray-100 transition-colors"
            >
              Transactions
            </TabsTrigger>
            <TabsTrigger
              value="accounts"
              className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white hover:bg-gray-100 transition-colors"
            >
              Accounts
            </TabsTrigger>
            <TabsTrigger
              value="categories"
              className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white hover:bg-gray-100 transition-colors"
            >
              Categories
            </TabsTrigger>
            <TabsTrigger
              value="budgets"
              className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white hover:bg-gray-100 transition-colors"
            >
              Budgets
            </TabsTrigger>
            <TabsTrigger
              value="investments"
              className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white hover:bg-gray-100 transition-colors"
            >
              Investments
            </TabsTrigger>
            <TabsTrigger
              value="loans-goals"
              className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white hover:bg-gray-100 transition-colors"
            >
              Loans & Goals
            </TabsTrigger>
            <TabsTrigger
              value="salary"
              className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white hover:bg-gray-100 transition-colors"
            >
              Salary
            </TabsTrigger>
            <TabsTrigger
              value="tax"
              className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white hover:bg-gray-100 transition-colors"
            >
              Tax
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard
              transactions={dataHooks.transactions}
              accounts={dataHooks.accounts}
              investments={dataHooks.investments}
              loans={dataHooks.loans}
              propertyAssets={dataHooks.propertyAssets}
              selectedProfile={selectedProfile}
            />
          </TabsContent>

          <TabsContent value="transactions">
            {selectedProfile !== 'Household' ? (
              <TransactionManager
                transactions={dataHooks.transactions}
                accounts={dataHooks.accounts}
                categories={dataHooks.categories}
                subcategories={dataHooks.subcategories}
                selectedProfile={selectedProfile}
                onAdd={dataHooks.addTransaction}
                onUpdate={dataHooks.updateTransaction}
                onDelete={dataHooks.deleteTransaction}
              />
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600">
                  Please select a specific profile (Self or Wife) to manage transactions.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="accounts">
            {selectedProfile !== 'Household' ? (
              <AccountManager
                accounts={dataHooks.accounts}
                selectedProfile={selectedProfile}
                onAdd={dataHooks.addAccount}
                onUpdate={dataHooks.updateAccount}
                onDelete={dataHooks.deleteAccount}
              />
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600">
                  Please select a specific profile (Self or Wife) to manage accounts.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="categories">
            <CategoryManager
              categories={dataHooks.categories}
              subcategories={dataHooks.subcategories}
              onAddCategory={dataHooks.addCategory}
              onUpdateCategory={dataHooks.updateCategory}
              onDeleteCategory={dataHooks.deleteCategory}
              onAddSubcategory={dataHooks.addSubcategory}
              onUpdateSubcategory={dataHooks.updateSubcategory}
              onDeleteSubcategory={dataHooks.deleteSubcategory}
            />
          </TabsContent>

          <TabsContent value="budgets">
            {selectedProfile !== 'Household' ? (
              <BudgetManager
                budgets={dataHooks.budgets}
                categories={dataHooks.categories}
                transactions={dataHooks.transactions}
                selectedProfile={selectedProfile}
                onAdd={dataHooks.addBudget}
                onUpdate={dataHooks.updateBudget}
                onDelete={dataHooks.deleteBudget}
              />
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600">
                  Please select a specific profile (Self or Wife) to manage budgets.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="investments">
            {selectedProfile !== 'Household' ? (
              <InvestmentManager
                investments={dataHooks.investments}
                selectedProfile={selectedProfile}
                onAdd={dataHooks.addInvestment}
                onUpdate={dataHooks.updateInvestment}
                onDelete={dataHooks.deleteInvestment}
              />
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600">
                  Please select a specific profile (Self or Wife) to manage investments.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="loans-goals">
            {selectedProfile !== 'Household' ? (
              <LoanGoalManager
                loans={dataHooks.loans}
                goals={dataHooks.goals}
                selectedProfile={selectedProfile}
                onAddLoan={dataHooks.addLoan}
                onUpdateLoan={dataHooks.updateLoan}
                onDeleteLoan={dataHooks.deleteLoan}
                onAddGoal={dataHooks.addGoal}
                onUpdateGoal={dataHooks.updateGoal}
                onDeleteGoal={dataHooks.deleteGoal}
              />
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600">
                  Please select a specific profile (Self or Wife) to manage loans and goals.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="salary">
            {selectedProfile !== 'Household' ? (
              <SalaryPlanner
                salaryComponents={dataHooks.salaryComponents}
                selectedProfile={selectedProfile}
                onAdd={dataHooks.addSalaryComponent}
                onUpdate={dataHooks.updateSalaryComponent}
                onDelete={dataHooks.deleteSalaryComponent}
              />
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600">
                  Please select a specific profile (Self or Wife) to manage salary.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="tax">
            {selectedProfile !== 'Household' ? (
              <TaxCalculator
                taxProfiles={dataHooks.taxProfiles}
                salaryComponents={dataHooks.salaryComponents}
                transactions={dataHooks.transactions}
                selectedProfile={selectedProfile}
                onAdd={dataHooks.addTaxProfile}
                onUpdate={dataHooks.updateTaxProfile}
                onDelete={dataHooks.deleteTaxProfile}
              />
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600">
                  Please select a specific profile (Self or Wife) to calculate tax.
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
