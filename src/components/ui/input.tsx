import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-[2px] border border-line-strong bg-paper px-3 text-base text-ink transition-colors duration-150 outline-none placeholder:text-ink-2 hover:border-ink focus-visible:border-ink aria-invalid:border-destructive aria-invalid:hover:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
