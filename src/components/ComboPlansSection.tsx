import {
  BILLING_OPTIONS,
  BillingCycle,
  COMBO_PLANS,
  ComboPlan,
  GENIE_ADDON,
} from '../data/gtplCatalog';

interface ComboPlansSectionProps {
  selectedPlanId: string;
  billingCycle: BillingCycle;
  includeGenieOtt: boolean;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  onSelectPlan: (plan: ComboPlan) => void;
}

export function ComboPlansSection({
  selectedPlanId,
  billingCycle,
  includeGenieOtt,
  onBillingCycleChange,
  onSelectPlan,
}: ComboPlansSectionProps) {
  const activeBillingOption =
    BILLING_OPTIONS.find((opt) => opt.id === billingCycle) ?? BILLING_OPTIONS[0];

  return (
    <section id="plans" className="flex flex-col gap-6 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline font-semibold text-2xl sm:text-[28px] text-[#0f172a] text-balance">
            Super Value. Super Speed. Super Combo.
          </h2>
          <p className="font-body text-sm text-[#475569] text-pretty">
            50 Mbps, 100 Mbps, and 200 Mbps Real Fiber + Royal HD Combo packs (including GST).
          </p>
        </div>

        {/* Interactive Billing Tenure Switch */}
        <div className="flex flex-col items-start md:items-end gap-1.5">
          <div
            role="group"
            aria-label="Billing tenure"
            className="inline-flex items-center gap-1 p-1 bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg overflow-x-auto max-w-full"
          >
            {BILLING_OPTIONS.map((option) => {
              const isActive = billingCycle === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onBillingCycleChange(option.id)}
                  aria-pressed={isActive}
                  className={`px-3 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1a5ba0] ${
                    isActive
                      ? 'bg-white text-[#0f172a] shadow-sm'
                      : 'text-[#475569] hover:text-[#0f172a]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#475569]">
            {activeBillingOption.shortNote}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
        {COMBO_PLANS.map((plan) => {
          const isSelected = selectedPlanId === plan.id;
          const totalPackPrice = plan.prices[billingCycle];
          const monthlyEquivalent = Math.round(
            totalPackPrice / activeBillingOption.months,
          );
          const isHighlighted = Boolean(plan.popular);
          const ottAddonTotal = includeGenieOtt
            ? GENIE_ADDON.monthlyPrice * activeBillingOption.months
            : 0;

          return (
            <article
              key={plan.id}
              className={`rounded-xl p-6 flex flex-col justify-between gap-5 transition-all duration-150 ${
                isHighlighted
                  ? 'bg-[#f7f9ff] border-2 border-[#1a5ba0] shadow-md'
                  : isSelected
                    ? 'bg-white border-2 border-[#f16335] shadow-sm'
                    : 'bg-white border border-[#e2e8f0] shadow-sm'
              }`}
            >
              <div className="flex flex-col gap-4">
                {plan.offerNote || isSelected ? (
                  <div className="flex items-center justify-between gap-2 text-xs font-medium">
                    <span className="text-[#1a5ba0] font-semibold">
                      {isSelected ? 'Selected Plan' : plan.offerNote}
                    </span>
                    <span className="text-[#ab3500] tabular-nums">
                      {activeBillingOption.label}
                    </span>
                  </div>
                ) : null}

                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline font-semibold text-xl text-[#0f172a]">
                      {plan.name}
                    </h3>
                    <span className="font-body text-sm text-[#475569]">
                      {plan.subtitle}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-headline font-semibold text-2xl text-[#1a5ba0] tabular-nums">
                      ₹{(totalPackPrice + ottAddonTotal).toLocaleString('en-IN')}
                    </span>
                    <span className="block font-body text-xs text-[#94a3b8]">
                      /{activeBillingOption.label.toLowerCase()}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-[#475569] tabular-nums border-t border-[#e2e8f0] pt-2.5 flex items-center justify-between gap-2">
                  <span>
                    Effective ₹{monthlyEquivalent + (includeGenieOtt ? GENIE_ADDON.monthlyPrice : 0)}/mo
                  </span>
                  {includeGenieOtt ? (
                    <span className="text-[#10b981] font-medium">+ Genie+ 30+ OTTs</span>
                  ) : (
                    <span>Incl. GST*</span>
                  )}
                </div>

                <ul className="flex flex-col gap-2.5 font-body text-sm text-[#475569]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className="material-symbols-outlined text-[#10b981] text-lg shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(plan)}
                className={`w-full font-body text-sm font-medium py-3 px-4 min-h-[44px] rounded-full text-center transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a5ba0] ${
                  isHighlighted
                    ? 'bg-[#1a5ba0] hover:bg-[#1e69b8] text-white'
                    : isSelected
                      ? 'bg-[#f16335] hover:bg-[#ab3500] text-white'
                      : 'bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f172a] border border-[#e2e8f0]'
                }`}
              >
                {isSelected ? `Selected: ${plan.name}` : plan.ctaLabel}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
