"use client";

import { useState } from "react";
import { axiosInstance } from "@/lib/axios";

const reportTypes = [
  { key: "income", label: "Income Report" },
  { key: "expense", label: "Expense Report" },
  { key: "profit-loss", label: "Profit & Loss" },
  { key: "category-income", label: "Category Income" },
  { key: "category-expense", label: "Category Expense" },
  { key: "monthly-summary", label: "Monthly Summary" },
  { key: "yearly-summary", label: "Yearly Summary" },
];

export default function ReportsPage() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [downloading, setDownloading] = useState<string | null>(null);

  const handleDownload = async (reportKey: string, format: string) => {
    setDownloading(`${reportKey}-${format}`);
    try {
      const params: Record<string, string> = { format };
      if (from) params.from = from;
      if (to) params.to = to;

      const response = await axiosInstance.get(`/reports/${reportKey}`, {
        params,
        responseType: "blob",
      });

      const blob = new Blob([response.data]);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${reportKey}.${format === "excel" ? "xlsx" : format}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Failed to generate report. Please try again.");
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Reports</h1>
      <p className="text-sm text-gray-500 mb-6">
        Generate and export financial reports
      </p>

      <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6 max-w-md">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">
          Date Range Filter (optional)
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              From
            </label>
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              To
            </label>
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reportTypes.map((report) => (
          <div
            key={report.key}
            className="bg-white rounded-lg border border-gray-200 p-5"
          >
            <h3 className="text-sm font-semibold text-gray-800 mb-3">
              {report.label}
            </h3>
            <div className="flex gap-2">
              {["pdf", "excel", "csv"].map((format) => (
                <button
                  key={format}
                  onClick={() => handleDownload(report.key, format)}
                  disabled={downloading === `${report.key}-${format}`}
                  className="text-xs px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50 uppercase"
                >
                  {downloading === `${report.key}-${format}` ? "..." : format}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
