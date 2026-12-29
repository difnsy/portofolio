"use client";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type ImageDialogProps = { title: string; src: string; alt: string; preview: string; close: string };
export function ImageDialog({ title, src, alt, preview, close }: ImageDialogProps) {
  return (
    <Dialog>
      <DialogTrigger
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border bg-muted"
        aria-label={preview + " · " + title}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 40vw, 95vw"
          className="object-contain transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute right-3 bottom-3 rounded-lg border bg-background p-2">
          <ZoomIn size={18} />
        </span>
      </DialogTrigger>
      <DialogContent className="lightbox" closeLabel={close}>
        <DialogTitle className="mb-5 pr-9 font-medium">{title}</DialogTitle>
        <div className="relative h-[65dvh]">
          <Image src={src} fill sizes="95vw" className="object-contain" alt={alt} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
