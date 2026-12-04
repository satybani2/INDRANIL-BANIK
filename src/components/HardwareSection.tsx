import { useState } from 'react';
import { HARDWARE_ITEMS } from '../data/gtplCatalog';
import { ResilientImage } from './ResilientImage';

export function HardwareSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleSpecs = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="hardware" className="flex flex-col gap-5 scroll-mt-20">
      <div className="flex flex-col gap-1">
        <h2 className="font-headline font-semibold text-2xl sm:text-[28px] text-[#0f172a] text-balance">
          Hardware Included
        </h2>
        <p className="font-body text-sm text-[#475569]">
          Pre-configured customer premises equipment installed by a certified GTPL technician.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {HARDWARE_ITEMS.map((item) => {
          const isExpanded = expandedId === item.id;
          return (
            <article
              key={item.id}
              className="bg-white border border-[#e2e8f0] rounded-xl p-5 flex flex-col gap-4 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 shrink-0 bg-[#f8fafc] rounded-lg p-2 flex items-center justify-center border border-[#f1f5f9]">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                    fallbackTitle={item.title}
                    fallbackKind={item.fallbackIcon}
                  />
                </div>
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <h3 className="font-headline font-semibold text-xl text-[#0f172a]">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-[#475569] text-pretty">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#f1f5f9] flex items-center justify-between">
                <span className="text-xs font-medium text-[#475569]">
                  Included with combo connection
                </span>
                <button
                  type="button"
                  onClick={() => toggleSpecs(item.id)}
                  aria-expanded={isExpanded}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1a5ba0] hover:text-[#1e69b8] py-1.5 px-2 min-h-[36px] rounded-md cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1a5ba0]"
                >
                  <span>{isExpanded ? 'Hide specs' : 'View specs'}</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    {isExpanded ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
              </div>

              {isExpanded ? (
                <dl className="grid grid-cols-1 gap-2 bg-[#f8fafc] rounded-lg p-3.5 border border-[#e2e8f0] text-xs">
                  {item.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-3"
                    >
                      <dt className="text-[#475569]">{spec.label}</dt>
                      <dd className="font-medium text-[#0f172a] text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
