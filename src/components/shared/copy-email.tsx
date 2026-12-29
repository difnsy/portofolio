"use client";
import { Copy } from "lucide-react";
import { Toaster, toast } from "sonner";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";
export function CopyEmail({
  address,
  label,
  success,
  failure,
}: {
  address: string;
  label: string;
  success: string;
  failure: string;
}) {
  const { resolvedTheme } = useTheme();
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      toast.success(success);
    } catch {
      toast.error(failure);
    }
  }
  return (
    <div className="flex min-w-0 items-center gap-1">
      <span className="wrap-anywhere text-sm">{address}</span>
      <Button onClick={copy} aria-label={label} title={label} size="icon" variant="ghost">
        <Copy />
      </Button>
      <Toaster theme={resolvedTheme === "dark" ? "dark" : "light"} />
    </div>
  );
}
