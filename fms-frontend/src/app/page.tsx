import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
        <div>
          <span className="text-lg font-bold text-[#0F5132]">FMS</span>
          <span className="text-sm text-gray-400 ml-2">Digital Pathshala</span>
        </div>
        <Link
          href="/auth/login"
          className="bg-[#0F5132] text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-[#0c3f27] transition-colors"
        >
          Sign In
        </Link>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 bg-[#0F5132]/10 text-[#0F5132] text-xs font-medium px-3 py-1 rounded-full mb-6">
            Finance Management System
          </div>

          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">
            Manage your finances
            <br />
            <span className="text-[#0F5132]">with clarity</span>
          </h1>

          <p className="text-gray-500 text-base mb-8">
            Track income, expenses, reminders, and generate reports — all in one
            place. Built for Digital Pathshala.
          </p>

          <Link
            href="/auth/login"
            className="inline-block bg-[#0F5132] text-white text-sm font-medium px-6 py-3 rounded-md hover:bg-[#0c3f27] transition-colors"
          >
            Get Started →
          </Link>
        </div>

        {/* Feature pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {[
            "Income Tracking",
            "Expense Management",
            "Financial Reports",
            "Reminders",
            "Notes",
            "Dashboard Analytics",
          ].map((feature) => (
            <span
              key={feature}
              className="bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-full"
            >
              {feature}
            </span>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Digital Pathshala. All rights reserved.
      </footer>
    </div>
  );
}
