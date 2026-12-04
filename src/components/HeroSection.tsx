import { useState } from 'react';
import { ATTACHED_MEDIA, CONTACT_INFO } from '../data/gtplCatalog';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

type HeroMediaTab = 'ad-banner' | 'video' | 'living-room';

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const [activeMedia, setActiveMedia] = useState<HeroMediaTab>('ad-banner');

  return (
    <section
      id="top"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
    >
      {/* Visual Media Showcase: Banner, 45s Commercial Video, and Smart Home Fiber */}
      <div className="lg:col-span-6 lg:order-2 flex flex-col gap-3">
        <div className="rounded-xl overflow-hidden border border-[#e2e8f0] shadow-sm bg-[#0f172a]">
          {activeMedia === 'video' ? (
            <video
              src={ATTACHED_MEDIA.promoVideo}
              poster={ATTACHED_MEDIA.smartLivingRoom}
              controls
              playsInline
              preload="metadata"
              className="w-full aspect-video object-contain bg-black block"
            >
              Your browser does not support embedded video playback.
            </video>
          ) : activeMedia === 'living-room' ? (
            <ResilientImage
              src={ATTACHED_MEDIA.smartLivingRoom}
              alt="GTPL Fiber Smart Home Entertainment"
              className="w-full aspect-[16/10] object-cover block"
              fallbackTitle="GTPL Real Fiber Home Experience"
              fallbackSubtitle="Ultra-fast Wi-Fi and crystal-clear HD entertainment for the whole family."
              fallbackKind="banner"
            />
          ) : (
            <ResilientImage
              src={ATTACHED_MEDIA.applicationsBanner}
              alt="Broadband Applications Better with GTPL Fiber - Call 7002255367"
              className="w-full h-auto object-cover block"
              fallbackTitle="Broadband Applications — Better with GTPL Fiber"
              fallbackSubtitle="Work from home, video conference, OTT streaming, online study, and gaming."
              fallbackKind="banner"
            />
          )}
        </div>

        <div
          role="tablist"
          aria-label="Hero showcase media"
          className="flex items-center gap-1.5 p-1 bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMedia === 'ad-banner'}
            onClick={() => setActiveMedia('ad-banner')}
            className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activeMedia === 'ad-banner'
                ? 'bg-white text-[#0f172a] shadow-sm'
                : 'text-[#475569] hover:text-[#0f172a]'
            }`}
          >
            Broadband Showcase
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMedia === 'video'}
            onClick={() => setActiveMedia('video')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activeMedia === 'video'
                ? 'bg-white text-[#0f172a] shadow-sm'
                : 'text-[#475569] hover:text-[#0f172a]'
            }`}
          >
            <span
              className="material-symbols-outlined text-sm text-[#f16335]"
              aria-hidden="true"
            >
              play_circle
            </span>
            <span>Watch 45s Combo Ad</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMedia === 'living-room'}
            onClick={() => setActiveMedia('living-room')}
            className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activeMedia === 'living-room'
                ? 'bg-white text-[#0f172a] shadow-sm'
                : 'text-[#475569] hover:text-[#0f172a]'
            }`}
          >
            Smart Home
          </button>
        </div>
      </div>

      {/* Hero Copy, Key Metrics & Primary CTA */}
      <div className="lg:col-span-6 lg:order-1 flex flex-col gap-5">
        <div className="flex flex-col gap-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1a5ba0]">
            <span
              className="material-symbols-outlined text-base text-[#f16335]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              location_on
            </span>
            <span>{CONTACT_INFO.address}</span>
          </div>

          <h1 className="font-headline font-bold text-[36px] leading-[1.2] sm:text-[44px] lg:text-[48px] text-[#0f172a] text-balance tracking-tight">
            One Connection. Endless Entertainment.
          </h1>

          <p className="font-body text-base leading-[1.6] text-[#475569] text-pretty max-w-xl">
            Pair ultra-fast GTPL Real Fiber Broadband with 700+ Digital Cable TV channels and 30+ OTT apps—backed by local support in Guwahati.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#f7f9ff] border border-[#e2e8f0] rounded-lg p-4 flex items-center gap-3">
            <span
              className="material-symbols-outlined text-[#1a5ba0] text-2xl shrink-0"
              aria-hidden="true"
            >
              speed
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-headline font-semibold text-xl text-[#0f172a] tabular-nums">
                Up to 500 Mbps
              </span>
              <span className="font-body text-xs font-medium text-[#475569]">
                Real Fiber Speed
              </span>
            </div>
          </div>

          <div className="bg-[#f7f9ff] border border-[#e2e8f0] rounded-lg p-4 flex items-center gap-3">
            <span
              className="material-symbols-outlined text-[#f16335] text-2xl shrink-0"
              aria-hidden="true"
            >
              live_tv
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-headline font-semibold text-xl text-[#0f172a] tabular-nums">
                700+
              </span>
              <span className="font-body text-xs font-medium text-[#475569]">
                HD &amp; SD Channels
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={onBookClick}
            className="w-full sm:w-auto bg-[#f16335] hover:bg-[#ab3500] active:scale-[0.99] text-white font-headline font-semibold text-lg py-3.5 px-7 min-h-[48px] rounded-full shadow-md flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f16335]"
          >
            <span
              className="material-symbols-outlined text-xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              touch_app
            </span>
            <span>Book Combo Connection</span>
          </button>

          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm font-semibold text-[#1a5ba0] bg-[#f7f9ff] hover:bg-[#eef4fc] border border-[#e2e8f0] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              call
            </span>
            <span>Call {CONTACT_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
