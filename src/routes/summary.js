import { Category } from '../models/Category.js';

/**
 * Calculates totals across all expenses and salaries.
 */
export class SummaryService {
  /**
   * @param {import('../repositories/Ledger.js').Ledger} expenses - Ledger of expenses.
   * @param {import('../repositories/Ledger.js').Ledger} salaries - Ledger of salaries.
   */
  constructor(expenses, salaries) {
    this.expenses = expenses;
    this.salaries = salaries;
  }

  /**
   * Returns the summary totals, each rounded to 2 decimal places.
   *
   * @returns {{ salary: number, basic: number, extra: number, total: number, savings: number }}
   */
  getSummary() {
    const expenses = this.expenses.findAll();

    const salary = roundToCents(sum(this.salaries.findAll()));
    const basic = roundToCents(sum(expenses.filter((e) => e.category === Category.BASIC)));
    const extra = roundToCents(sum(expenses.filter((e) => e.category === Category.EXTRA)));
    const total = roundToCents(sum(expenses));
    const savings = roundToCents(salary - total);

    return { salary, basic, extra, total, savings };
  }
}

/**
 * Adds up the amounts of the given entries.
 */
function sum(entries) {
  return entries.reduce((subtotal, entry) => subtotal + entry.amount, 0);
}

/**
 * Rounds to 2 decimal places. Adding 0 turns a possible -0 into 0.
 */
function roundToCents(value) {
  return Math.round(value * 100) / 100 + 0;
}