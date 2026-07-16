import { formatNPR } from "@/utils/formatCurrency";

interface KPICardProps {
  label: string;
  income: number;
  expense: number;
  profit: number;
}

export function KPICard({ label, income, expense, profit }: KPICardProps) {
  const isProfit = profit >= 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <p className="text-sm font-medium text-gray-500 mb-3">{label}</p>
      <div className="space-y-1.5">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Income</span>
          <span className="font-medium text-gray-800">{formatNPR(income)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Expense</span>
          <span className="font-medium text-gray-800">
            {formatNPR(expense)}
          </span>
        </div>
        <div className="flex justify-between text-sm pt-1.5 border-t border-gray-100">
          <span className="text-gray-500">Net Profit</span>
          <span
            className={`font-semibold ${isProfit ? "text-[#22C55E]" : "text-[#EF4444]"}`}
          >
            {formatNPR(profit)}
          </span>
        </div>
      </div>
    </div>
  );
}
