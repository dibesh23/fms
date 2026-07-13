"use client";

import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fakeLogout } from "@/mocks/api";
import { logout } from "@/store/authSlice";
import type { RootState } from "@/store";

export type ActiveChart =
  | "income-expense"
  | "income-category"
  | "expense-category"
  | "cash-flow";

interface SidebarProps {
  activeChart: ActiveChart;
  onChartChange: (chart: ActiveChart) => void;
}

const NAV_ITEMS: { id: ActiveChart; label: string; icon: string }[] = [
  { id: "income-expense", label: "Income vs Expense", icon: "📊" },
  { id: "income-category", label: "Income by Category", icon: "🟢" },
  { id: "expense-category", label: "Expense by Category", icon: "🔴" },
  { id: "cash-flow", label: "Monthly Cash Flow", icon: "📈" },
];

export function Sidebar({ activeChart, onChartChange }: SidebarProps) {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = async () => {
    await fakeLogout();
    dispatch(logout());
    router.push("/login");
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-white border-r border-gray-100 flex flex-col z-20 shadow-sm">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-gray-100">
        <p className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-0.5">
          Finance
        </p>
        <h1 className="text-lg font-bold text-primary leading-tight">
          Digital Pathshala
        </h1>
      </div>

      {/* Nav section label */}
      <div className="px-5 pt-5 pb-2">
        <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest">
          Charts
        </p>
      </div>

      {/* Chart nav buttons */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activeChart === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChartChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-text-muted hover:bg-gray-50 hover:text-text-dark"
              }`}
            >
              <span className="text-base leading-none">{item.icon}</span>
              <span className="leading-tight">{item.label}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              )}
            </button>
          );
        })}
      </nav>

      {/* User + logout */}
      <div className="px-4 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <span className="text-primary text-sm font-bold">
              {user?.fullName?.[0]?.toUpperCase() ?? "U"}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-text-dark truncate">
              {user?.fullName ?? "User"}
            </p>
            <p className="text-xs text-text-muted truncate">
              {user?.role ?? "Accountant"}
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-danger hover:bg-danger/5 transition-colors"
        >
          <span>↩</span>
          Logout
        </button>
      </div>
    </aside>
  );
}
