import { MediaServiceLogo } from './MediaServiceLogo';

interface HeaderProps {
  onInquireClick: () => void;
}

export function Header({ onInquireClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e2e8f0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a5ba0] rounded-sm"
        >
          <MediaServiceLogo
            logoClassName="h-7 sm:h-8 w-auto"
            sloganClassName="text-[10px] sm:text-[11px]"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]"
        >
          <a
            href="#plans"
            className="hover:text-[#0f172a] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
          >
            Combo Plans
          </a>
          <a
            href="#applications"
            className="hover:text-[#0f172a] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
          >
            Applications &amp; OTT
          </a>
          <a
            href="#channels"
            className="hover:text-[#0f172a] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
          >
            Cable TV
          </a>
          <a
            href="#local-offers"
            className="hover:text-[#0f172a] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
          >
            Guwahati Offers
          </a>
          <a
            href="#hardware"
            className="hover:text-[#0f172a] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
          >
            Hardware
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onInquireClick}
            className="bg-[#1a5ba0] hover:bg-[#1e69b8] active:scale-[0.98] text-white font-body text-sm font-medium px-4 py-2.5 min-h-[40px] rounded-full transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a5ba0]"
          >
            Inquire Now
          </button>
        </div>
      </div>
    </header>
  );
}
