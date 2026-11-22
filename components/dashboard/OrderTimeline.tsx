import { Check, X, Clock, Ban } from "lucide-react";

type Step = { label: string; state: "done" | "current" | "failed" | "idle" };

function buildSteps(status: string): Step[] {
  if (status === "cancelled") {
    return [
      { label: "Order placed", state: "done" },
      { label: "Cancelled by you", state: "failed" },
    ];
  }
  if (status === "rejected") {
    return [
      { label: "Order placed", state: "done" },
      { label: "Rejected by restaurant", state: "failed" },
    ];
  }
  return [
    { label: "Order placed", state: "done" },
    {
      label: "Restaurant confirmation",
      state: status === "pending" ? "current" : "done",
    },
    { label: "Accepted", state: status === "accepted" ? "done" : "idle" },
  ];
}

export default function OrderTimeline({ status }: { status: string }) {
  const steps = buildSteps(status);

  return (
    <ol className="space-y-0">
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        const color =
          s.state === "done"
            ? "bg-green-600 text-white"
            : s.state === "failed"
            ? "bg-red-600 text-white"
            : s.state === "current"
            ? "bg-amber-500 text-white"
            : "bg-muted text-muted-foreground";
        const Icon =
          s.state === "done" ? Check : s.state === "failed" ? (status === "cancelled" ? Ban : X) : Clock;

        return (
          <li key={s.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full ${color}`}>
                <Icon className="h-4 w-4" />
              </span>
              {!last && <span className="h-6 w-0.5 bg-border" />}
            </div>
            <p className={`pt-1 text-sm ${s.state === "idle" ? "text-muted-foreground" : "font-medium"}`}>
              {s.label}
            </p>
          </li>
        );
      })}
    </ol>
  );
}