import Image from "next/image"
import { cn } from "@/lib/utils"

type ActivityNavImageProps = {
  src: string
  alt: string
  className?: string
}

/** Dropdown thumbnails: native img for remote/data URLs so Pexels/Unsplash always render. */
export function ActivityNavImage({ src, alt, className }: ActivityNavImageProps) {
  const cover = cn("absolute inset-0 h-full w-full object-cover", className)

  if (src.startsWith("http") || src.startsWith("data:")) {
    return <img src={src} alt={alt} className={cover} loading="lazy" />
  }

  return <Image src={src} alt={alt} fill className="object-cover" unoptimized />
}