import { CONTACT_INFO } from '../data/gtplCatalog';
import { MediaServiceLogo } from './MediaServiceLogo';

export function Footer() {
  return (
    <footer className="bg-[#f8fafc] border-t border-[#e2e8f0] mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-2.5">
          <div className="md:hidden">
            <MediaServiceLogo
              logoClassName="h-8 w-auto"
              sloganClassName="text-xs"
              align="center"
            />
          </div>
          <div className="hidden md:block">
            <MediaServiceLogo
              logoClassName="h-8 w-auto"
              sloganClassName="text-xs"
              align="start"
            />
          </div>
          <p className="font-body text-sm text-[#0f172a] font-medium">
            {CONTACT_INFO.address} ·{' '}
            <a
              href={CONTACT_INFO.phoneHref}
              className="text-[#1a5ba0] hover:underline tabular-nums"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
          </p>
          <p className="font-body text-xs text-[#94a3b8]">
            *T&amp;C Apply. Speeds and channel availability vary by area. © 2026 Media Service · Powered by GTPL Hathway Ltd.
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#475569]"
        >
          <a href="#plans" className="hover:text-[#0f172a] transition-colors">
            Combo Plans
          </a>
          <a href="#applications" className="hover:text-[#0f172a] transition-colors">
            Applications &amp; OTT
          </a>
          <a href="#channels" className="hover:text-[#0f172a] transition-colors">
            Channel Packs
          </a>
          <a href="#local-offers" className="hover:text-[#0f172a] transition-colors">
            Guwahati Offers
          </a>
          <a
            href={CONTACT_INFO.phoneHref}
            className="hover:text-[#0f172a] transition-colors tabular-nums"
          >
            Call {CONTACT_INFO.phoneDisplay}
          </a>
        </nav>
      </div>
    </footer>
  );
}
