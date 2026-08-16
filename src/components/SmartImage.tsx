import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  placeholderLabel?: string;
  loading?: "lazy" | "eager";
  sizes?: string;
};

export function SmartImage({
  src,
  alt,
  className,
  containerClassName,
  placeholderLabel,
  loading = "lazy",
  sizes,
}: SmartImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <div className={cn("relative w-full overflow-hidden bg-foreground/5", containerClassName)}>
      {status !== "loaded" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-background via-[--electric]/10 to-background text-foreground/40"
        >
          <ImageIcon className="h-6 w-6" strokeWidth={1.5} />
          <span className="max-w-[80%] truncate text-xs">
            {placeholderLabel ?? "الصورة ستظهر قريبًا"}
          </span>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        sizes={sizes}
        decoding="async"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={cn(
          "h-full w-full transition-opacity duration-300",
          status === "loaded" ? "opacity-100" : "opacity-0",
          className,
        )}
      />
    </div>
  );
}
