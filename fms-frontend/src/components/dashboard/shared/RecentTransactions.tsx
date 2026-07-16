"use client";

import { useGetRecentTransactionsQuery } from "@/store/api/dashboardApi";
import { formatNPR } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

export function RecentTransactions() {
  const { data, isLoading } = useGetRecentTransactionsQuery();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        Recent Transactions
      </h3>

      {isLoading ? (
        <p className="text-sm text-gray-400">Loading...</p>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {data?.data.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {tx.category}
                </p>
                <p className="text-xs text-gray-500">
                  {tx.description || "—"} · {formatDate(tx.date)}
                </p>
              </div>
              <span
                className={`text-sm font-semibold ${tx.type === "income" ? "text-[#22C55E]" : "text-[#EF4444]"}`}
              >
                {tx.type === "income" ? "+" : "-"}
                {formatNPR(tx.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
