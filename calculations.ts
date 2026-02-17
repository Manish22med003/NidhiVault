import { Transaction, Account, Budget, Investment, Loan, Goal, SalaryComponent } from '../types';

export const calculateEMI = (principal: number, rate: number, tenure: number): number => {
  const monthlyRate = rate / 12 / 100;
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
  return Math.round(emi);
};

export const calculateGoalProgress = (currentSaved: number, targetAmount: number): number => {
  return targetAmount > 0 ? (currentSaved / targetAmount) * 100 : 0;
};

export const calculateInvestmentGainLoss = (investedAmount: number, currentValue: number): number => {
  return currentValue - investedAmount;
};

export const calculateAccountBalance = (account: Account, transactions: Transaction[]): number => {
  let balance = account.balance;
  transactions
    .filter((t) => t.accountId === account.id)
    .forEach((t) => {
      if (t.type === 'Income') balance += t.inrAmount;
      if (t.type === 'Expense') balance -= t.inrAmount;
    });
  return balance;
};

export const calculateBudgetActual = (categoryId: string, month: string, transactions: Transaction[]): number => {
  return transactions
    .filter((t) => {
      const txMonth = t.date.substring(0, 7);
      return t.categoryId === categoryId && txMonth === month && t.type === 'Expense';
    })
    .reduce((sum, t) => sum + t.inrAmount, 0);
};

export const calculateBudgetRemaining = (planned: number, actual: number): number => {
  return planned - actual;
};

export const calculateBudgetProgress = (actual: number, planned: number): number => {
  return planned > 0 ? (actual / planned) * 100 : 0;
};

export const calculateNetWorth = (
  accounts: Account[],
  investments: Investment[],
  loans: Loan[],
  propertyAssets: any[]
): number => {
  const accountsTotal = accounts.reduce((sum, a) => sum + a.balance, 0);
  const investmentsTotal = investments.reduce((sum, i) => sum + i.currentValue, 0);
  const propertyTotal = propertyAssets.reduce((sum, p) => sum + p.value, 0);
  const creditCardDues = accounts
    .filter((a) => a.type === 'CreditCard')
    .reduce((sum, a) => sum + (a.billedAmount || 0), 0);
  const loansTotal = loans.reduce((sum, l) => sum + l.outstandingBalance, 0);
  
  return accountsTotal + investmentsTotal + propertyTotal - creditCardDues - loansTotal;
};

export const calculateMonthlySalaryGross = (salaryComponents: SalaryComponent[]): number => {
  return salaryComponents
    .filter((s) => s.componentType === 'Earning')
    .reduce((sum, s) => sum + s.monthlyPlan, 0);
};

export const calculateMonthlySalaryDeductions = (salaryComponents: SalaryComponent[]): number => {
  return salaryComponents
    .filter((s) => s.componentType === 'Deduction')
    .reduce((sum, s) => sum + s.monthlyPlan, 0);
};

export const calculateMonthlySalaryNet = (salaryComponents: SalaryComponent[]): number => {
  return calculateMonthlySalaryGross(salaryComponents) - calculateMonthlySalaryDeductions(salaryComponents);
};

export const calculateYearlySalaryNet = (salaryComponents: SalaryComponent[]): number => {
  const yearlyGross = salaryComponents
    .filter((s) => s.componentType === 'Earning')
    .reduce((sum, s) => sum + s.yearlyPlan, 0);
  const yearlyDeductions = salaryComponents
    .filter((s) => s.componentType === 'Deduction')
    .reduce((sum, s) => sum + s.yearlyPlan, 0);
  return yearlyGross - yearlyDeductions;
};

export const calculateTax = (taxableIncome: number): number => {
  let tax = 0;
  
  if (taxableIncome <= 300000) {
    tax = 0;
  } else if (taxableIncome <= 700000) {
    tax = (taxableIncome - 300000) * 0.05;
  } else if (taxableIncome <= 1000000) {
    tax = 400000 * 0.05 + (taxableIncome - 700000) * 0.10;
  } else if (taxableIncome <= 1200000) {
    tax = 400000 * 0.05 + 300000 * 0.10 + (taxableIncome - 1000000) * 0.15;
  } else if (taxableIncome <= 1500000) {
    tax = 400000 * 0.05 + 300000 * 0.10 + 200000 * 0.15 + (taxableIncome - 1200000) * 0.20;
  } else {
    tax = 400000 * 0.05 + 300000 * 0.10 + 200000 * 0.15 + 300000 * 0.20 + (taxableIncome - 1500000) * 0.30;
  }
  
  return Math.round(tax);
};

export const calculateCreditUtilization = (account: Account): number => {
  if (account.type !== 'CreditCard' || !account.creditLimit) return 0;
  const used = (account.unbilledAmount || 0) + (account.billedAmount || 0);
  return (used / account.creditLimit) * 100;
};

export const calculateAvailableCredit = (account: Account): number => {
  if (account.type !== 'CreditCard' || !account.creditLimit) return 0;
  const used = (account.unbilledAmount || 0) + (account.billedAmount || 0);
  return account.creditLimit - used;
};
