import NextImage, { type ImageProps as NextImageProps } from "next/image";

import { cn } from "@/lib/utils/cn";

export interface ImageProps extends Omit<NextImageProps, "alt"> {
  alt: string;
}

/**
 * Functional wrapper over next/image.
 * Enforces accessible alt tags and responsive sizes fallback.
 * Zero visual styling opinions.
 */
export function Image({ alt, sizes, className, ...props }: ImageProps) {
  const resolvedSizes =
    sizes ?? (props.fill ? "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" : undefined);

  return <NextImage alt={alt} sizes={resolvedSizes} className={cn(className)} {...props} />;
}
