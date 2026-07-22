"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useLogoutMutation } from "@/store/api/authApi";
import { useRouter } from "next/navigation";

const navItems = [
  { href: "/accountant", label: "Dashboard" },
  { href: "/accountant/income", label: "Income" },
  { href: "/accountant/expense", label: "Expense" },
  { href: "/accountant/reports", label: "Reports" },
  { href: "/accountant/reminders", label: "Reminders" },
  { href: "/accountant/notes", label: "Notes" },
];

export function AccountantNav() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [logoutMutation] = useLogoutMutation();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logoutMutation().unwrap();
    } catch {
      // proceed with client-side logout regardless
    }
    logout();
    router.push("/auth/login");
  };

  return (
    <aside className="fixed top-0 left-0 h-screen w-60 bg-white border-r border-gray-200 flex flex-col z-30">
      <div className="shrink-0 p-6 border-b border-gray-200">
        <h1 className="text-lg font-bold text-[#0F5132]">FMS</h1>
        <p className="text-xs text-gray-500">Digital Pathshala</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? "bg-[#0F5132] text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-2">Logged in as</p>
        <Link
          href="/accountant/profile"
          className="text-sm font-medium text-gray-800 mb-3 truncate block hover:text-[#0F5132]"
        >
          {user?.fullName}
        </Link>
        <button
          onClick={handleLogout}
          className="w-full text-sm text-red-600 hover:bg-red-50 rounded-md py-2"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
