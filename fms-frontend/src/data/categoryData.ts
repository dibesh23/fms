import type { CategoryBreakdownItem } from "@/types/transaction";

export const incomeCategories: CategoryBreakdownItem[] = [
  { category: "Fee Collection", amount: 520000, percent: 32.5 },
  { category: "Grants", amount: 280000, percent: 17.5 },
  { category: "Donations", amount: 190000, percent: 11.88 },
  { category: "Sales Revenue", amount: 160000, percent: 10.0 },
  { category: "Consultation Fees", amount: 130000, percent: 8.13 },
  { category: "Training Fees", amount: 95000, percent: 5.94 },
  { category: "Rental Income", amount: 72000, percent: 4.5 },
  { category: "Subscription Revenue", amount: 55000, percent: 3.44 },
  { category: "Event Revenue", amount: 42000, percent: 2.63 },
  { category: "Sponsorship Income", amount: 30000, percent: 1.88 },
  { category: "Other Income", amount: 26000, percent: 1.63 },
];

export const expenseCategories: CategoryBreakdownItem[] = [
  { category: "Salaries", amount: 720000, percent: 38.92 },
  { category: "Rent", amount: 210000, percent: 11.35 },
  { category: "Equipment", amount: 145000, percent: 7.84 },
  { category: "Marketing", amount: 110000, percent: 5.95 },
  { category: "Travel", amount: 85000, percent: 4.6 },
  { category: "Software Licenses", amount: 72000, percent: 3.89 },
  { category: "Training", amount: 65000, percent: 3.51 },
  { category: "Utilities", amount: 58000, percent: 3.14 },
  { category: "Insurance", amount: 52000, percent: 2.81 },
  { category: "Legal Fees", amount: 48000, percent: 2.6 },
  { category: "Consulting", amount: 45000, percent: 2.43 },
  { category: "Maintenance", amount: 38000, percent: 2.06 },
  { category: "Bank Charges", amount: 22000, percent: 1.19 },
  { category: "Other Expenses", amount: 180000, percent: 9.73 },
];
