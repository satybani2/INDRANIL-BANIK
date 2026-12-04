import { useMemo, useState } from 'react';
import {
  CHANNEL_GENRES,
  ChannelGenre,
  FEATURED_CHANNELS,
  STITCH_ASSETS,
} from '../data/gtplCatalog';
import { ResilientImage } from './ResilientImage';

export function CableTvSection() {
  const [selectedGenre, setSelectedGenre] = useState<ChannelGenre>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChannels = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FEATURED_CHANNELS.filter((channel) => {
      const matchesGenre =
        selectedGenre === 'All' || channel.genre === selectedGenre;
      const matchesQuery =
        !query ||
        channel.name.toLowerCase().includes(query) ||
        channel.language.toLowerCase().includes(query) ||
        String(channel.number).includes(query);
      return matchesGenre && matchesQuery;
    });
  }, [selectedGenre, searchQuery]);

  return (
    <section id="channels" className="flex flex-col gap-6 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Stitch Cable TV Showcase Banner */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="rounded-xl overflow-hidden border border-[#e2e8f0] shadow-sm bg-white">
            <ResilientImage
              src={STITCH_ASSETS.cableTvBanner}
              alt="GTPL Digital Cable TV Best Value Packs Banner"
              className="w-full h-auto object-cover block"
              fallbackTitle="GTPL Digital Cable TV Packs"
              fallbackSubtitle="500+ HD & SD channels covering Sports, Blockbuster Movies, Kids, and Regional Favorites."
              fallbackKind="tv"
            />
          </div>
          <p className="font-body text-sm text-[#475569] text-center lg:text-left text-pretty">
            Watch live cricket, blockbuster premieres, and regional favorites in crisp HD.
          </p>
        </div>

        {/* Interactive Channel Bouquet Explorer */}
        <div className="lg:col-span-7 bg-white border border-[#e2e8f0] rounded-xl p-5 sm:p-6 flex flex-col gap-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-headline font-semibold text-xl sm:text-2xl text-[#0f172a]">
                Explore Popular HD &amp; SD Channels
              </h2>
              <p className="font-body text-xs sm:text-sm text-[#475569] mt-0.5">
                Filter featured channels included in GTPL combo bouquets
              </p>
            </div>

            <div className="relative w-full sm:w-56">
              <span
                className="material-symbols-outlined text-[#94a3b8] text-lg absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search channel or language"
                aria-label="Search channels"
                className="w-full pl-9 pr-3 py-2 min-h-[40px] text-sm bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#1a5ba0] focus:ring-2 focus:ring-[#1a5ba0]/15"
              />
            </div>
          </div>

          {/* Genre Filter Controls */}
          <div
            role="tablist"
            aria-label="Channel categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {CHANNEL_GENRES.map((genre) => {
              const active = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1a5ba0] ${
                    active
                      ? 'bg-[#1a5ba0] text-white'
                      : 'bg-[#f1f5f9] text-[#475569] hover:bg-[#e2e8f0] hover:text-[#0f172a]'
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>

          {/* Clean Tabular Channel Listing */}
          {filteredChannels.length === 0 ? (
            <div className="py-8 text-center text-sm text-[#475569] bg-[#f8fafc] rounded-lg border border-[#e2e8f0]">
              No matching channels found for “{searchQuery}”. Try clearing the filter.
            </div>
          ) : (
            <div className="divide-y divide-[#f1f5f9] border-t border-[#e2e8f0] max-h-[300px] overflow-y-auto pr-1">
              {filteredChannels.map((channel) => (
                <div
                  key={channel.number}
                  className="py-2.5 flex items-center justify-between gap-3 text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-body text-xs font-medium text-[#94a3b8] tabular-nums w-9 shrink-0">
                      #{channel.number}
                    </span>
                    <div className="min-w-0">
                      <div className="font-medium text-[#0f172a] truncate">
                        {channel.name}
                      </div>
                      <div className="text-xs text-[#475569]">
                        {channel.genre} · {channel.language}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold tabular-nums shrink-0 ${
                      channel.quality === 'HD'
                        ? 'text-[#1a5ba0]'
                        : 'text-[#475569]'
                    }`}
                  >
                    {channel.quality}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
