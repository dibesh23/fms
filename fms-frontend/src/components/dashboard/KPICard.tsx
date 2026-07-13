import { Card } from "@/components/ui/Card";

interface KPICardProps {
  label: string;
  amount: number;
  variant: "income" | "expense" | "profit";
}

export function KPICard({ label, amount, variant }: KPICardProps) {
  let amountClass: string;

  if (variant === "profit") {
    amountClass = amount >= 0 ? "text-accent" : "text-danger";
  } else {
    amountClass = "text-text-dark";
  }

  const formatted = "NPR " + amount.toLocaleString("en-IN");

  return (
    <Card>
      <p className="text-sm text-text-muted mb-1">{label}</p>
      <p className={`text-2xl font-semibold ${amountClass}`}>{formatted}</p>
    </Card>
  );
}
