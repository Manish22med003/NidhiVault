import { useMemo } from 'react';
import { TrendingUp, TrendingDown, Wallet, Target, CreditCard, AlertCircle } from 'lucide-react';
import { Transaction, Account, Investment, Loan, PropertyAsset, Profile } from '../types';
import { calculateNetWorth, calculateCreditUtilization } from '../utils/calculations';

interface DashboardProps {
  transactions: Transaction[];
  accounts: Account[];
  investments: Investment[];
  loans: Loan[];
  propertyAssets: PropertyAsset[];
  selectedProfile: Profile | 'Household';
}

export const Dashboard = ({
  transactions,
  accounts,
  investments,
  loans,
  propertyAssets,
  selectedProfile,
}: DashboardProps) => {
  const filteredData = useMemo(() => {
    if (selectedProfile === 'Household') {
      return {
        transactions,
        accounts,
        investments,
        loans,
        propertyAssets,
      };
    }
    return {
      transactions: transactions.filter((t) => t.profile === selectedProfile),
      accounts: accounts.filter((a) => a.profile === selectedProfile),
      investments: investments.filter((i) => i.profile === selectedProfile),
      loans: loans.filter((l) => l.profile === selectedProfile),
      propertyAssets: propertyAssets.filter((p) => p.profile === selectedProfile),
    };
  }, [transactions, accounts, investments, loans, propertyAssets, selectedProfile]);

  const currentMonth = new Date().toISOString().substring(0, 7);

  const monthlyIncome = useMemo(() => {
    return filteredData.transactions
      .filter((t) => t.type === 'Income' && t.date.startsWith(currentMonth))
      .reduce((sum, t) => sum + t.inrAmount, 0);
  }, [filteredData.transactions, currentMonth]);

  const monthlyExpense = useMemo(() => {
    return filteredData.transactions
      .filter((t) => t.type === 'Expense' && t.date.startsWith(currentMonth))
      .reduce((sum, t) => sum + t.inrAmount, 0);
  }, [filteredData.transactions, currentMonth]);

  const netWorth = useMemo(() => {
    return calculateNetWorth(
      filteredData.accounts,
      filteredData.investments,
      filteredData.loans,
      filteredData.propertyAssets
    );
  }, [filteredData]);

  const savingsRate = useMemo(() => {
    if (monthlyIncome === 0) return 0;
    return ((monthlyIncome - monthlyExpense) / monthlyIncome) * 100;
  }, [monthlyIncome, monthlyExpense]);

  const creditCards = filteredData.accounts.filter((a) => a.type === 'CreditCard');
  const highUtilizationCards = creditCards.filter(
    (card) => calculateCreditUtilization(card) > 30
  );

  const stats = [
    {
      label: 'Monthly Income',
      value: `₹${monthlyIncome.toLocaleString('en-IN')}`,
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      label: 'Monthly Expense',
      value: `₹${monthlyExpense.toLocaleString('en-IN')}`,
      icon: TrendingDown,
      color: 'text-red-600',
      bg: 'bg-red-100',
    },
    {
      label: 'Net Worth',
      value: `₹${netWorth.toLocaleString('en-IN')}`,
      icon: Wallet,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      label: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      icon: Target,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.bg} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {highUtilizationCards.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-900">High Credit Utilization Alert</h4>
              <p className="text-sm text-yellow-800 mt-1">
                {highUtilizationCards.length} credit card(s) have utilization above 30%
              </p>
              <ul className="mt-2 space-y-1">
                {highUtilizationCards.map((card) => (
                  <li key={card.id} className="text-sm text-yellow-800">
                    {card.name}: {calculateCreditUtilization(card).toFixed(1)}%
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Insights</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-600">Total Accounts</span>
            <span className="font-semibold">{filteredData.accounts.length}</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-600">Total Investments</span>
            <span className="font-semibold">
              ₹
              {filteredData.investments
                .reduce((sum, i) => sum + i.currentValue, 0)
                .toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-gray-600">Active Loans</span>
            <span className="font-semibold">{filteredData.loans.length}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">This Month Transactions</span>
            <span className="font-semibold">
              {
                filteredData.transactions.filter((t) => t.date.startsWith(currentMonth))
                  .length
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
