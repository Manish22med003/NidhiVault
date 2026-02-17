import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { storage, STORAGE_KEYS } from '../utils/storage';
import {
  Transaction,
  Account,
  Category,
  Subcategory,
  Budget,
  RecurringRule,
  Bill,
  Investment,
  Loan,
  Goal,
  SalaryComponent,
  TaxProfile,
  PropertyAsset,
} from '../types';

export const useData = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [recurringRules, setRecurringRules] = useState<RecurringRule[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [salaryComponents, setSalaryComponents] = useState<SalaryComponent[]>([]);
  const [taxProfiles, setTaxProfiles] = useState<TaxProfile[]>([]);
  const [propertyAssets, setPropertyAssets] = useState<PropertyAsset[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setTransactions(storage.get<Transaction>(STORAGE_KEYS.TRANSACTIONS));
    setAccounts(storage.get<Account>(STORAGE_KEYS.ACCOUNTS));
    setCategories(storage.get<Category>(STORAGE_KEYS.CATEGORIES));
    setSubcategories(storage.get<Subcategory>(STORAGE_KEYS.SUBCATEGORIES));
    setBudgets(storage.get<Budget>(STORAGE_KEYS.BUDGETS));
    setRecurringRules(storage.get<RecurringRule>(STORAGE_KEYS.RECURRING_RULES));
    setBills(storage.get<Bill>(STORAGE_KEYS.BILLS));
    setInvestments(storage.get<Investment>(STORAGE_KEYS.INVESTMENTS));
    setLoans(storage.get<Loan>(STORAGE_KEYS.LOANS));
    setGoals(storage.get<Goal>(STORAGE_KEYS.GOALS));
    setSalaryComponents(storage.get<SalaryComponent>(STORAGE_KEYS.SALARY_COMPONENTS));
    setTaxProfiles(storage.get<TaxProfile>(STORAGE_KEYS.TAX_PROFILES));
    setPropertyAssets(storage.get<PropertyAsset>(STORAGE_KEYS.PROPERTY_ASSETS));
  };

  const createEntity = <T extends { id: string; createdAt: string; updatedAt: string }>(
    data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>
  ): T => {
    const now = new Date().toISOString();
    return {
      ...data,
      id: uuidv4(),
      createdAt: now,
      updatedAt: now,
    } as T;
  };

  const updateEntity = <T extends { updatedAt: string }>(entity: T): T => {
    return {
      ...entity,
      updatedAt: new Date().toISOString(),
    };
  };

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTransaction = createEntity<Transaction>(transaction);
    const updated = [...transactions, newTransaction];
    setTransactions(updated);
    storage.set(STORAGE_KEYS.TRANSACTIONS, updated);
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    const updated = transactions.map((t) =>
      t.id === id ? updateEntity({ ...t, ...updates }) : t
    );
    setTransactions(updated);
    storage.set(STORAGE_KEYS.TRANSACTIONS, updated);
  };

  const deleteTransaction = (id: string) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
    storage.set(STORAGE_KEYS.TRANSACTIONS, updated);
  };

  const addAccount = (account: Omit<Account, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newAccount = createEntity<Account>(account);
    const updated = [...accounts, newAccount];
    setAccounts(updated);
    storage.set(STORAGE_KEYS.ACCOUNTS, updated);
  };

  const updateAccount = (id: string, updates: Partial<Account>) => {
    const updated = accounts.map((a) =>
      a.id === id ? updateEntity({ ...a, ...updates }) : a
    );
    setAccounts(updated);
    storage.set(STORAGE_KEYS.ACCOUNTS, updated);
  };

  const deleteAccount = (id: string) => {
    const updated = accounts.filter((a) => a.id !== id);
    setAccounts(updated);
    storage.set(STORAGE_KEYS.ACCOUNTS, updated);
  };

  const addCategory = (category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newCategory = createEntity<Category>(category);
    const updated = [...categories, newCategory];
    setCategories(updated);
    storage.set(STORAGE_KEYS.CATEGORIES, updated);
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    const updated = categories.map((c) =>
      c.id === id ? updateEntity({ ...c, ...updates }) : c
    );
    setCategories(updated);
    storage.set(STORAGE_KEYS.CATEGORIES, updated);
  };

  const deleteCategory = (id: string) => {
    const updated = categories.filter((c) => c.id !== id);
    setCategories(updated);
    storage.set(STORAGE_KEYS.CATEGORIES, updated);
  };

  const addSubcategory = (subcategory: Omit<Subcategory, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newSubcategory = createEntity<Subcategory>(subcategory);
    const updated = [...subcategories, newSubcategory];
    setSubcategories(updated);
    storage.set(STORAGE_KEYS.SUBCATEGORIES, updated);
  };

  const updateSubcategory = (id: string, updates: Partial<Subcategory>) => {
    const updated = subcategories.map((s) =>
      s.id === id ? updateEntity({ ...s, ...updates }) : s
    );
    setSubcategories(updated);
    storage.set(STORAGE_KEYS.SUBCATEGORIES, updated);
  };

  const deleteSubcategory = (id: string) => {
    const updated = subcategories.filter((s) => s.id !== id);
    setSubcategories(updated);
    storage.set(STORAGE_KEYS.SUBCATEGORIES, updated);
  };

  const addBudget = (budget: Omit<Budget, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newBudget = createEntity<Budget>(budget);
    const updated = [...budgets, newBudget];
    setBudgets(updated);
    storage.set(STORAGE_KEYS.BUDGETS, updated);
  };

  const updateBudget = (id: string, updates: Partial<Budget>) => {
    const updated = budgets.map((b) =>
      b.id === id ? updateEntity({ ...b, ...updates }) : b
    );
    setBudgets(updated);
    storage.set(STORAGE_KEYS.BUDGETS, updated);
  };

  const deleteBudget = (id: string) => {
    const updated = budgets.filter((b) => b.id !== id);
    setBudgets(updated);
    storage.set(STORAGE_KEYS.BUDGETS, updated);
  };

  const addRecurringRule = (rule: Omit<RecurringRule, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newRule = createEntity<RecurringRule>(rule);
    const updated = [...recurringRules, newRule];
    setRecurringRules(updated);
    storage.set(STORAGE_KEYS.RECURRING_RULES, updated);
  };

  const updateRecurringRule = (id: string, updates: Partial<RecurringRule>) => {
    const updated = recurringRules.map((r) =>
      r.id === id ? updateEntity({ ...r, ...updates }) : r
    );
    setRecurringRules(updated);
    storage.set(STORAGE_KEYS.RECURRING_RULES, updated);
  };

  const deleteRecurringRule = (id: string) => {
    const updated = recurringRules.filter((r) => r.id !== id);
    setRecurringRules(updated);
    storage.set(STORAGE_KEYS.RECURRING_RULES, updated);
  };

  const addBill = (bill: Omit<Bill, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newBill = createEntity<Bill>(bill);
    const updated = [...bills, newBill];
    setBills(updated);
    storage.set(STORAGE_KEYS.BILLS, updated);
  };

  const updateBill = (id: string, updates: Partial<Bill>) => {
    const updated = bills.map((b) =>
      b.id === id ? updateEntity({ ...b, ...updates }) : b
    );
    setBills(updated);
    storage.set(STORAGE_KEYS.BILLS, updated);
  };

  const deleteBill = (id: string) => {
    const updated = bills.filter((b) => b.id !== id);
    setBills(updated);
    storage.set(STORAGE_KEYS.BILLS, updated);
  };

  const addInvestment = (investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newInvestment = createEntity<Investment>(investment);
    const updated = [...investments, newInvestment];
    setInvestments(updated);
    storage.set(STORAGE_KEYS.INVESTMENTS, updated);
  };

  const updateInvestment = (id: string, updates: Partial<Investment>) => {
    const updated = investments.map((i) =>
      i.id === id ? updateEntity({ ...i, ...updates }) : i
    );
    setInvestments(updated);
    storage.set(STORAGE_KEYS.INVESTMENTS, updated);
  };

  const deleteInvestment = (id: string) => {
    const updated = investments.filter((i) => i.id !== id);
    setInvestments(updated);
    storage.set(STORAGE_KEYS.INVESTMENTS, updated);
  };

  const addLoan = (loan: Omit<Loan, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newLoan = createEntity<Loan>(loan);
    const updated = [...loans, newLoan];
    setLoans(updated);
    storage.set(STORAGE_KEYS.LOANS, updated);
  };

  const updateLoan = (id: string, updates: Partial<Loan>) => {
    const updated = loans.map((l) =>
      l.id === id ? updateEntity({ ...l, ...updates }) : l
    );
    setLoans(updated);
    storage.set(STORAGE_KEYS.LOANS, updated);
  };

  const deleteLoan = (id: string) => {
    const updated = loans.filter((l) => l.id !== id);
    setLoans(updated);
    storage.set(STORAGE_KEYS.LOANS, updated);
  };

  const addGoal = (goal: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newGoal = createEntity<Goal>(goal);
    const updated = [...goals, newGoal];
    setGoals(updated);
    storage.set(STORAGE_KEYS.GOALS, updated);
  };

  const updateGoal = (id: string, updates: Partial<Goal>) => {
    const updated = goals.map((g) =>
      g.id === id ? updateEntity({ ...g, ...updates }) : g
    );
    setGoals(updated);
    storage.set(STORAGE_KEYS.GOALS, updated);
  };

  const deleteGoal = (id: string) => {
    const updated = goals.filter((g) => g.id !== id);
    setGoals(updated);
    storage.set(STORAGE_KEYS.GOALS, updated);
  };

  const addSalaryComponent = (component: Omit<SalaryComponent, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newComponent = createEntity<SalaryComponent>(component);
    const updated = [...salaryComponents, newComponent];
    setSalaryComponents(updated);
    storage.set(STORAGE_KEYS.SALARY_COMPONENTS, updated);
  };

  const updateSalaryComponent = (id: string, updates: Partial<SalaryComponent>) => {
    const updated = salaryComponents.map((s) =>
      s.id === id ? updateEntity({ ...s, ...updates }) : s
    );
    setSalaryComponents(updated);
    storage.set(STORAGE_KEYS.SALARY_COMPONENTS, updated);
  };

  const deleteSalaryComponent = (id: string) => {
    const updated = salaryComponents.filter((s) => s.id !== id);
    setSalaryComponents(updated);
    storage.set(STORAGE_KEYS.SALARY_COMPONENTS, updated);
  };

  const addTaxProfile = (profile: Omit<TaxProfile, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProfile = createEntity<TaxProfile>(profile);
    const updated = [...taxProfiles, newProfile];
    setTaxProfiles(updated);
    storage.set(STORAGE_KEYS.TAX_PROFILES, updated);
  };

  const updateTaxProfile = (id: string, updates: Partial<TaxProfile>) => {
    const updated = taxProfiles.map((t) =>
      t.id === id ? updateEntity({ ...t, ...updates }) : t
    );
    setTaxProfiles(updated);
    storage.set(STORAGE_KEYS.TAX_PROFILES, updated);
  };

  const deleteTaxProfile = (id: string) => {
    const updated = taxProfiles.filter((t) => t.id !== id);
    setTaxProfiles(updated);
    storage.set(STORAGE_KEYS.TAX_PROFILES, updated);
  };

  const addPropertyAsset = (asset: Omit<PropertyAsset, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newAsset = createEntity<PropertyAsset>(asset);
    const updated = [...propertyAssets, newAsset];
    setPropertyAssets(updated);
    storage.set(STORAGE_KEYS.PROPERTY_ASSETS, updated);
  };

  const updatePropertyAsset = (id: string, updates: Partial<PropertyAsset>) => {
    const updated = propertyAssets.map((p) =>
      p.id === id ? updateEntity({ ...p, ...updates }) : p
    );
    setPropertyAssets(updated);
    storage.set(STORAGE_KEYS.PROPERTY_ASSETS, updated);
  };

  const deletePropertyAsset = (id: string) => {
    const updated = propertyAssets.filter((p) => p.id !== id);
    setPropertyAssets(updated);
    storage.set(STORAGE_KEYS.PROPERTY_ASSETS, updated);
  };

  return {
    transactions,
    accounts,
    categories,
    subcategories,
    budgets,
    recurringRules,
    bills,
    investments,
    loans,
    goals,
    salaryComponents,
    taxProfiles,
    propertyAssets,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addAccount,
    updateAccount,
    deleteAccount,
    addCategory,
    updateCategory,
    deleteCategory,
    addSubcategory,
    updateSubcategory,
    deleteSubcategory,
    addBudget,
    updateBudget,
    deleteBudget,
    addRecurringRule,
    updateRecurringRule,
    deleteRecurringRule,
    addBill,
    updateBill,
    deleteBill,
    addInvestment,
    updateInvestment,
    deleteInvestment,
    addLoan,
    updateLoan,
    deleteLoan,
    addGoal,
    updateGoal,
    deleteGoal,
    addSalaryComponent,
    updateSalaryComponent,
    deleteSalaryComponent,
    addTaxProfile,
    updateTaxProfile,
    deleteTaxProfile,
    addPropertyAsset,
    updatePropertyAsset,
    deletePropertyAsset,
  };
};
