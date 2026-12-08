import { useState } from "react";
import type { ImgHTMLAttributes } from "react";
import { ImageOff } from "lucide-react";

type PhotoImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "alt" | "src"> & {
  alt: string;
  src: string;
  fallbackIconOnly?: boolean;
};

export function PhotoImage({
  alt,
  src,
  className,
  decoding = "async",
  fallbackIconOnly = false,
  height,
  loading = "lazy",
  onError,
  style,
  width,
  ...props
}: PhotoImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  if (failedSource === src) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt ? `${alt} — image unavailable` : undefined}
        aria-hidden={alt ? undefined : true}
        className={`photo-fallback flex w-full items-center justify-center gap-2 bg-card px-3 text-center font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground ${className ?? ""}`}
        style={style ?? (width && height ? { aspectRatio: `${width} / ${height}` } : undefined)}
      >
        <ImageOff className="h-4 w-4 shrink-0" aria-hidden />
        {fallbackIconOnly ? null : <span>Photo unavailable</span>}
      </div>
    );
  }

  return (
    <img
      {...props}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      className={className}
      style={style}
      onError={(event) => {
        onError?.(event);
        setFailedSource(src);
      }}
    />
  );
}