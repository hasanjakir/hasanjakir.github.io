/** Organisation logo on a small white tile, so dark-text logos stay visible in dark mode */
export function LogoTile({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 ring-1 ring-border dark:ring-white/10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-full w-full object-contain" />
    </span>
  )
}
