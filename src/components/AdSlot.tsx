import { site } from "@/config/site";
// Disabled unless NEXT_PUBLIC_ADS_ENABLED=true and a publisher ID is set. Place only in content areas, never over tool controls.
export default function AdSlot({ slot, className = "" }: { slot: string; className?: string }) {
  if (!site.adsEnabled || !site.adsenseClient) return null;
  return (
    <aside aria-label="Advertisement" className={className}>
      <ins className="adsbygoogle block" data-ad-client={site.adsenseClient} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  );
}
