"use client";
import * as Primitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

export const Dialog = Primitive.Root;
export const DialogTitle = Primitive.Title;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;

export function DialogContent({
  children,
  className,
  closeLabel,
  ...props
}: ComponentProps<typeof Primitive.Content> & { closeLabel: string }) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className="dialog-overlay fixed inset-0 z-50 bg-black/65 backdrop-blur-sm" />
      <Primitive.Content
        aria-describedby={undefined}
        className={cn(
          "dialog-content fixed z-50 max-h-[90dvh] overflow-y-auto rounded-2xl border bg-surface p-5 shadow-xl",
          className,
        )}
        {...props}
      >
        {children}
        <Primitive.Close asChild>
          <Button
            aria-label={closeLabel}
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2"
          >
            <X />
          </Button>
        </Primitive.Close>
      </Primitive.Content>
    </Primitive.Portal>
  );
}
