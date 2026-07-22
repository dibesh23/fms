"use client";

import { useState } from "react";
import Link from "next/link";
import {
  useListExpenseQuery,
  useDeleteExpenseMutation,
} from "@/store/api/expenseApi";
import { formatNPR } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";
import { Pagination } from "@/components/common/Pagination";
import toast from "react-hot-toast";

export default function ExpenseListPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useListExpenseQuery({ page, limit: 20 });
  const [deleteExpense] = useDeleteExpenseMutation();

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this expense record?")) return;
    try {
      await deleteExpense(id).unwrap();
      toast.success("Expense record deleted successfully!");
    } catch {
      toast.error("Failed to delete expense record.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Expense</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage all expense records
          </p>
        </div>
        <Link
          href="/accountant/expense/new"
          className="bg-[#0F5132] text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-[#0c3f27]"
        >
          + New Expense
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {isLoading ? (
          <p className="p-6 text-sm text-gray-400">Loading...</p>
        ) : data?.data.length === 0 ? (
          <p className="p-6 text-sm text-gray-400">No expense records yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  Date
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  Category
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  Vendor
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  Payment
                </th>
                <th className="text-right px-4 py-3 font-medium text-gray-600">
                  Amount
                </th>
                <th className="text-right px-4 py-3 font-medium text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {data?.data.map((exp) => (
                <tr
                  key={exp.id}
                  className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                >
                  <td className="px-4 py-3 text-gray-700">
                    {formatDate(exp.expenseDate)}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    {exp.category?.name ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    {exp.vendorName ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    {exp.paymentMethod}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-[#EF4444]">
                    {formatNPR(Number(exp.amount))}
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <Link
                      href={`/accountant/expense/${exp.id}`}
                      className="text-[#0F5132] hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(exp.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {data?.meta && (
        <Pagination
          page={data.meta.page}
          totalPages={data.meta.totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
