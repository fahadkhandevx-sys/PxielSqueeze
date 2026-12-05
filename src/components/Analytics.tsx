import Script from "next/script";
import { site } from "@/config/site";
// Renders nothing unless NEXT_PUBLIC_GA_ID is set. If you serve visitors in the EU/UK, add a consent banner before enabling.
export default function Analytics() {
  if (!site.gaId) return null;
  return (<>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
    <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.gaId}',{anonymize_ip:true});`}</Script>
  </>);
}
