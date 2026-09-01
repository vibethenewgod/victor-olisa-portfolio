import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Small uppercase mono metadata — the connective tissue of the layout. */
export default function Label({
  children,
  className,
  muted = true,
}: {
  children: ReactNode;
  className?: string;
  muted?: boolean;
}) {
  return (
    <span className={cn("label", muted && "text-muted", className)}>
      {children}
    </span>
  );
}
