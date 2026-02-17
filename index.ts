export type TransactionType = 'Income' | 'Expense' | 'Transfer';
export type AccountType = 'Bank' | 'Cash' | 'CreditCard';
export type RecurringFrequency = 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';
export type BillStatus = 'Upcoming' | 'Paid' | 'Overdue';
export type InvestmentType = 'MF' | 'Stock' | 'ELSS' | 'LIC' | 'PPF' | 'FD' | 'NPS' | 'Gold' | 'Other';
export type TaxSection = '80C' | '80CCD' | 'Other';
export type Profile = 'Self' | 'Wife';

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction extends BaseEntity {
  date: string;
  description: string;
  type: TransactionType;
  originalAmount: number;
  originalCurrency: string;
  conversionRate: number;
  inrAmount: number;
  categoryId: string;
  subcategoryId: string;
  accountId: string;
  fromAccountId?: string;
  toAccountId?: string;
  isRecurring: boolean;
  frequency?: RecurringFrequency;
  isTaxableIncome: 'Yes' | 'No';
  taxOwner: Profile;
  transactionGroupId?: string;
  profile: Profile;
}

export interface Account extends BaseEntity {
  name: string;
  type: AccountType;
  balance: number;
  creditLimit?: number;
  billingDay?: number;
  unbilledAmount?: number;
  billedAmount?: number;
  profile: Profile;
}

export interface Category extends BaseEntity {
  name: string;
  type: 'Income' | 'Expense';
}

export interface Subcategory extends BaseEntity {
  name: string;
  parentCategoryId: string;
}

export interface Budget extends BaseEntity {
  categoryId: string;
  month: string;
  plannedAmount: number;
  profile: Profile;
}

export interface RecurringRule extends BaseEntity {
  description: string;
  amount: number;
  frequency: RecurringFrequency;
  categoryId: string;
  subcategoryId: string;
  accountId: string;
  nextDate: string;
  profile: Profile;
}

export interface Bill extends BaseEntity {
  name: string;
  amount: number;
  dueDate: string;
  status: BillStatus;
  categoryId: string;
  accountId: string;
  profile: Profile;
}

export interface Investment extends BaseEntity {
  name: string;
  type: InvestmentType;
  investedAmount: number;
  currentValue: number;
  eligibleForTaxBenefit: 'Yes' | 'No';
  section: TaxSection;
  profile: Profile;
}

export interface Loan extends BaseEntity {
  loanName: string;
  principal: number;
  interestRate: number;
  tenure: number;
  outstandingBalance: number;
  profile: Profile;
}

export interface Goal extends BaseEntity {
  goalName: string;
  targetAmount: number;
  targetDate: string;
  monthlyContribution: number;
  currentSaved: number;
  profile: Profile;
}

export interface SalaryComponent extends BaseEntity {
  profile: Profile;
  componentName: string;
  componentType: 'Earning' | 'Deduction';
  monthlyPlan: number;
  yearlyPlan: number;
  actualMonthly: number;
  cumulativeActual: number;
}

export interface TaxProfile extends BaseEntity {
  profile: Profile;
  assessmentYear: string;
  standardDeduction: number;
}

export interface PropertyAsset extends BaseEntity {
  name: string;
  value: number;
  profile: Profile;
}
