import Link from "next/link";
import { QUICK_ACTIONS } from "@/constants";
import { Card } from "@/components/ui/card";

export function QuickActions() {
  return (
    <Card className="p-5">
      <h2 className="font-semibold text-foreground">Quick actions</h2>
      <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className="group flex flex-col items-center gap-2 rounded-xl border border-border p-3 text-center transition-all hover:border-teal/50 hover:shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-teal/12">
                <Icon className={`h-5 w-5 ${action.color}`} />
              </span>
              <span className="text-xs font-medium text-foreground">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </Card>
  );
}
