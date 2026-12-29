import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-[var(--radius)] whitespace-nowrap font-medium transition duration-200 disabled:opacity-50 disabled:pointer-events-none [&_svg]:size-[1.1em] [&_svg]:shrink-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[inset_0_1px_0_var(--highlight)] hover:bg-primary-hover hover:-translate-y-0.5",
        outline:
          "border border-strong bg-surface hover:border-muted-foreground hover:-translate-y-0.5",
        ghost: "hover:bg-muted hover:text-foreground",
      },
      size: {
        default: "min-h-12 px-5 text-[0.9375rem]",
        sm: "min-h-10 px-3.5 text-sm",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };
export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
