"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { getRecentTransactions } from "@/mocks/transactions";
import { Transaction } from "@/types/transaction";

export function RecentTransactions() {
  const [data, setData] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getRecentTransactions()
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch(console.error)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Card>
      <h2 className="text-lg font-semibold text-text-dark mb-4">
        Recent Transactions
      </h2>

      {loading ? (
        Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="animate-pulse bg-gray-200 rounded h-8 mb-2" />
        ))
      ) : (
        <div>
          {data.map((tx) => {
            const formattedDate = new Date(tx.date).toLocaleDateString(
              "en-GB",
              { day: "2-digit", month: "short", year: "numeric" },
            );
            const formattedAmount = "NPR " + tx.amount.toLocaleString("en-IN");
            const amountClass =
              tx.type === "income"
                ? "text-accent font-semibold"
                : "text-danger font-semibold";

            return (
              <div
                key={tx.id}
                className="flex items-center justify-between gap-4 py-2 border-b"
              >
                <span className="text-sm text-text-muted w-24 shrink-0">
                  {formattedDate}
                </span>
                <span className="text-sm text-text-dark flex-1">
                  {tx.categoryName}
                </span>
                <span className={`text-sm ${amountClass}`}>
                  {formattedAmount}
                </span>
                {tx.type === "income" ? (
                  <span className="bg-accent/10 text-accent text-xs px-2 py-0.5 rounded-full">
                    Income
                  </span>
                ) : (
                  <span className="bg-danger/10 text-danger text-xs px-2 py-0.5 rounded-full">
                    Expense
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
