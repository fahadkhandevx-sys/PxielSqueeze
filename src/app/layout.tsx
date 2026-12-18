import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import { site } from "@/config/site";
import ThemeToggle from "@/components/ThemeToggle";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} – ${site.tagline}`, template: `%s | ${site.name}` },
  openGraph: { siteName: site.name, type: "website" },
};
const nav = [["/tools/image-compressor", "Image Compressor"], ["/tools/resize-image", "Resize Image"], ["/tools/convert-image", "Convert Image"], ["/tools", "All Tools"], ["/blog", "Blog"]];
const foot = [["/tools/image-size-calculator", "Image size calculator"], ["/about", "About"], ["/contact", "Contact"], ["/privacy-policy", "Privacy Policy"], ["/terms-of-service", "Terms"], ["/tools", "Tools"], ["/blog", "Blog"]];
const themeInit = "try{var t=localStorage.theme;if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body className="min-h-screen bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
        <header className="border-b border-neutral-200 dark:border-neutral-800">
          <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-1 px-4 py-3 text-sm">
            <Link href="/" className="mr-auto text-lg font-bold">{site.name}</Link>
            {nav.map(([h, l]) => <Link key={h} href={h} className="hover:underline">{l}</Link>)}
            <ThemeToggle />
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="border-t border-neutral-200 py-6 text-center text-sm text-neutral-500 dark:border-neutral-800">
          <nav aria-label="Footer" className="mb-2 flex flex-wrap justify-center gap-4">{foot.map(([h, l]) => <Link key={l} href={h} className="hover:underline">{l}</Link>)}</nav>
          © {new Date().getFullYear()} {site.name}. Images are processed in your browser.
        </footer>
        <Analytics />
        {site.adsEnabled && site.adsenseClient && <Script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`} crossOrigin="anonymous" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
