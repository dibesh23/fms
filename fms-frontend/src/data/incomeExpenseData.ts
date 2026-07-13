import type { ChartDataPoint } from "@/types/transaction";

export const incomeExpenseData: Record<string, ChartDataPoint[]> = {
  daily: [
    { label: "Mon", income: 12500, expense: 8200, profit: 4300 },
    { label: "Tue", income: 9800, expense: 11000, profit: -1200 },
    { label: "Wed", income: 15600, expense: 9400, profit: 6200 },
    { label: "Thu", income: 7200, expense: 13500, profit: -6300 },
    { label: "Fri", income: 18900, expense: 10200, profit: 8700 },
    { label: "Sat", income: 6400, expense: 4800, profit: 1600 },
    { label: "Sun", income: 3100, expense: 2500, profit: 600 },
  ],

  weekly: [
    { label: "Week 1", income: 95000, expense: 112000, profit: -17000 },
    { label: "Week 2", income: 108500, expense: 98000, profit: 10500 },
    { label: "Week 3", income: 87000, expense: 105000, profit: -18000 },
    { label: "Week 4", income: 120000, expense: 95500, profit: 24500 },
    { label: "Week 5", income: 76000, expense: 88000, profit: -12000 },
    { label: "Week 6", income: 132000, expense: 110000, profit: 22000 },
    { label: "Week 7", income: 91000, expense: 102000, profit: -11000 },
    { label: "Week 8", income: 115000, expense: 94000, profit: 21000 },
  ],

  monthly: [
    { label: "Jan", income: 475000, expense: 520000, profit: -45000 },
    { label: "Feb", income: 440000, expense: 485000, profit: -45000 },
    { label: "Mar", income: 510000, expense: 470000, profit: 40000 },
    { label: "Apr", income: 490000, expense: 505000, profit: -15000 },
    { label: "May", income: 535000, expense: 490000, profit: 45000 },
    { label: "Jun", income: 460000, expense: 510000, profit: -50000 },
    { label: "Jul", income: 580000, expense: 530000, profit: 50000 },
    { label: "Aug", income: 495000, expense: 480000, profit: 15000 },
    { label: "Sep", income: 520000, expense: 495000, profit: 25000 },
    { label: "Oct", income: 470000, expense: 515000, profit: -45000 },
    { label: "Nov", income: 545000, expense: 500000, profit: 45000 },
    { label: "Dec", income: 620000, expense: 550000, profit: 70000 },
  ],

  yearly: [
    { label: "2021", income: 4800000, expense: 5100000, profit: -300000 },
    { label: "2022", income: 5200000, expense: 5050000, profit: 150000 },
    { label: "2023", income: 5800000, expense: 5400000, profit: 400000 },
    { label: "2024", income: 6100000, expense: 5700000, profit: 400000 },
    { label: "2025", income: 6500000, expense: 5950000, profit: 550000 },
    { label: "2026", income: 3800000, expense: 3600000, profit: 200000 },
  ],
};
