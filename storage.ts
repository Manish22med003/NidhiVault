const STORAGE_KEYS = {
  TRANSACTIONS: 'nv_transactions',
  ACCOUNTS: 'nv_accounts',
  CATEGORIES: 'nv_categories',
  SUBCATEGORIES: 'nv_subcategories',
  BUDGETS: 'nv_budgets',
  RECURRING_RULES: 'nv_recurring_rules',
  BILLS: 'nv_bills',
  INVESTMENTS: 'nv_investments',
  LOANS: 'nv_loans',
  GOALS: 'nv_goals',
  SALARY_COMPONENTS: 'nv_salary_components',
  TAX_PROFILES: 'nv_tax_profiles',
  PROPERTY_ASSETS: 'nv_property_assets',
  UNLOCKED: 'nv_unlocked',
};

export const storage = {
  get: <T>(key: string): T[] => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },
  set: <T>(key: string, value: T[]): void => {
    localStorage.setItem(key, JSON.stringify(value));
  },
  isUnlocked: (): boolean => {
    return sessionStorage.getItem(STORAGE_KEYS.UNLOCKED) === 'true';
  },
  unlock: (): void => {
    sessionStorage.setItem(STORAGE_KEYS.UNLOCKED, 'true');
  },
  lock: (): void => {
    sessionStorage.removeItem(STORAGE_KEYS.UNLOCKED);
  },
};

export { STORAGE_KEYS };
