import { cn } from "~/lib/utils";

const artwork = import.meta.glob<string>("../fleet-brand.private/fleet-code.svg", {
  eager: true,
  import: "default",
  query: "?url",
})["../fleet-brand.private/fleet-code.svg"];

export function FleetLockup({ className }: { readonly className?: string }) {
  return artwork ? (
    <span
      aria-hidden
      className={cn(
        "inline-block aspect-[807/167] shrink-0 bg-current mask-contain mask-center mask-no-repeat",
        className,
      )}
      style={{ maskImage: `url("${artwork}")` }}
    />
  ) : (
    <span aria-hidden className={cn("inline-flex items-center font-fleet-display", className)}>
      Fleet Code
    </span>
  );
}
