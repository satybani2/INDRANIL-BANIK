import { FormEvent, useMemo, useState } from 'react';
import {
  BILLING_OPTIONS,
  BillingCycle,
  COMBO_PLANS,
  CONTACT_INFO,
  GENIE_ADDON,
  SERVICE_CITIES,
} from '../data/gtplCatalog';

interface BookingSectionProps {
  selectedPlanId: string;
  billingCycle: BillingCycle;
  includeGenieOtt: boolean;
  onSelectPlanId: (planId: string) => void;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  onToggleGenieOtt: () => void;
}

interface BookingReceipt {
  referenceId: string;
  fullName: string;
  phone: string;
  city: string;
  pincode: string;
  planName: string;
  billingLabel: string;
  totalPrice: number;
  includeGenieOtt: boolean;
  slot: string;
  installEta: string;
}

const INSTALLATION_SLOTS = [
  'Morning (9 AM – 1 PM)',
  'Afternoon (1 PM – 5 PM)',
  'Evening (5 PM – 8 PM)',
];

export function BookingSection({
  selectedPlanId,
  billingCycle,
  includeGenieOtt,
  onSelectPlanId,
  onBillingCycleChange,
  onToggleGenieOtt,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<string>(CONTACT_INFO.defaultCity);
  const [pincode, setPincode] = useState<string>(CONTACT_INFO.defaultPincode);
  const [slot, setSlot] = useState(INSTALLATION_SLOTS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const selectedPlan = useMemo(
    () => COMBO_PLANS.find((p) => p.id === selectedPlanId) ?? COMBO_PLANS[1],
    [selectedPlanId],
  );

  const billingOption = useMemo(
    () => BILLING_OPTIONS.find((b) => b.id === billingCycle) ?? BILLING_OPTIONS[0],
    [billingCycle],
  );

  const selectedCityInfo = useMemo(
    () => SERVICE_CITIES.find((c) => c.name === city) ?? SERVICE_CITIES[0],
    [city],
  );

  const totalPackPrice = useMemo(() => {
    const base = selectedPlan.prices[billingCycle];
    const ott = includeGenieOtt
      ? GENIE_ADDON.monthlyPrice * billingOption.months
      : 0;
    return base + ott;
  }, [billingCycle, billingOption.months, includeGenieOtt, selectedPlan]);

  const pincodeMatch = useMemo(() => {
    const trimmed = pincode.trim();
    if (!/^\d{6}$/.test(trimmed)) return null;
    const matchedCity = SERVICE_CITIES.find((c) =>
      trimmed.startsWith(c.pincodePrefix),
    );
    return matchedCity ?? selectedCityInfo;
  }, [pincode, selectedCityInfo]);

  const handleCityChange = (nextCity: string) => {
    setCity(nextCity);
    const cityObj = SERVICE_CITIES.find((c) => c.name === nextCity);
    if (cityObj) {
      setPincode(
        cityObj.pincodePrefix === '781' ? '781018' : `${cityObj.pincodePrefix}001`,
      );
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.pincode;
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone =
        'Enter a valid 10-digit Indian mobile number starting with 6–9.';
    }
    const cleanPin = pincode.trim();
    if (!/^\d{6}$/.test(cleanPin)) {
      nextErrors.pincode = 'Enter a valid 6-digit area pincode.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const refNumber = `GTPL-${Math.floor(100000 + Math.random() * 900000)}`;

    setReceipt({
      referenceId: refNumber,
      fullName: fullName.trim(),
      phone: cleanPhone,
      city,
      pincode: cleanPin,
      planName: selectedPlan.name,
      billingLabel: billingOption.label,
      totalPrice: totalPackPrice,
      includeGenieOtt,
      slot,
      installEta: selectedCityInfo.installEta,
    });
  };

  return (
    <section
      id="book-now"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch scroll-mt-20"
    >
      {/* Left: Direct Helpline & Guwahati Address Card */}
      <div className="lg:col-span-5 bg-[#1a5ba0] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-md">
        <div className="flex flex-col gap-3">
          <h2 className="font-headline font-semibold text-2xl sm:text-[28px] text-white text-balance">
            Get Connected in 24 Hours
          </h2>
          <p className="font-body text-sm sm:text-base text-white/90 text-pretty leading-relaxed">
            Call or give a missed call on our Guwahati desk for same-day fiber &amp; cable TV installation.
          </p>

          <div className="mt-2 pt-4 border-t border-white/15 flex flex-col gap-2 text-sm text-white/90">
            <div className="flex items-center justify-between gap-2">
              <span>Selected Combo</span>
              <span className="font-semibold text-white">{selectedPlan.name}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Fiber Speed</span>
              <span className="font-semibold text-white tabular-nums">
                {selectedPlan.speedMbps} Mbps
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>OTT Add-on</span>
              <span className="font-semibold text-white">
                {includeGenieOtt ? 'GTPL Genie+ (30+ OTTs)' : 'None selected'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Total ({billingOption.label})</span>
              <span className="font-headline font-semibold text-lg text-white tabular-nums">
                ₹{totalPackPrice.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="mt-2 pt-4 border-t border-white/15 flex items-start gap-2.5 text-sm text-white/90">
            <span className="material-symbols-outlined text-xl text-[#f16335] shrink-0" aria-hidden="true">
              location_on
            </span>
            <div>
              <div className="font-semibold text-white">Local Service Office</div>
              <div>{CONTACT_INFO.address}</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <a
            href={CONTACT_INFO.phoneHref}
            className="w-full bg-[#f16335] hover:bg-[#ab3500] text-white font-headline font-semibold text-lg py-3.5 px-6 min-h-[48px] rounded-full flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              call
            </span>
            <span className="tabular-nums">Call {CONTACT_INFO.phoneDisplay}</span>
          </a>
          <p className="text-xs text-white/80 text-center">
            Local Support · Bhaskarnagar, Binovanagar, Guwahati, Assam
          </p>
        </div>
      </div>

      {/* Right: Validated Callback & Installation Form */}
      <div className="lg:col-span-7 bg-white border border-[#e2e8f0] rounded-xl p-6 sm:p-8 shadow-sm flex flex-col justify-center">
        {receipt ? (
          <div className="flex flex-col gap-4" role="status" aria-live="polite">
            <div className="flex items-center gap-2.5 text-[#10b981]">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                verified
              </span>
              <h3 className="font-headline font-semibold text-xl text-[#0f172a]">
                Installation Request Confirmed
              </h3>
            </div>

            <p className="text-sm text-[#475569]">
              Thank you, <span className="font-medium text-[#0f172a]">{receipt.fullName}</span>. Our Guwahati team will reach out to{' '}
              <span className="font-medium text-[#0f172a] tabular-nums">{receipt.phone}</span>{' '}
              shortly (or call us directly at{' '}
              <a href={CONTACT_INFO.phoneHref} className="font-semibold text-[#1a5ba0] underline">
                {CONTACT_INFO.phoneDisplay}
              </a>
              ).
            </p>

            <dl className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs text-[#475569]">Reference ID</dt>
                <dd className="font-semibold text-[#1a5ba0] tabular-nums">
                  {receipt.referenceId}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Selected Plan</dt>
                <dd className="font-semibold text-[#0f172a]">
                  {receipt.planName} ({receipt.billingLabel})
                  {receipt.includeGenieOtt ? ' + Genie+' : ''}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Estimated Total</dt>
                <dd className="font-semibold text-[#0f172a] tabular-nums">
                  ₹{receipt.totalPrice.toLocaleString('en-IN')} (Incl. GST*)
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Service Area</dt>
                <dd className="font-medium text-[#0f172a] tabular-nums">
                  {receipt.city} — {receipt.pincode}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#475569]">Expected Installation</dt>
                <dd className="font-medium text-[#0f172a]">
                  {receipt.installEta} · {receipt.slot}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="px-5 py-2.5 min-h-[44px] bg-[#1a5ba0] hover:bg-[#1e69b8] text-white text-sm font-medium rounded-full transition-colors duration-150 cursor-pointer"
              >
                Book Another Connection
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline font-semibold text-xl text-[#0f172a]">
                Request Instant Callback
              </h3>
              <p className="text-sm text-[#475569]">
                Check fiber availability in Bhaskarnagar, Binovanagar &amp; Guwahati and lock in combo pricing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-plan"
                  className="text-xs font-medium text-[#0f172a]"
                >
                  Combo Plan
                </label>
                <select
                  id="booking-plan"
                  value={selectedPlan.id}
                  onChange={(e) => onSelectPlanId(e.target.value)}
                  className="px-3 py-2.5 min-h-[44px] text-sm bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-[#0f172a] focus:outline-none focus:border-[#1a5ba0] focus:ring-2 focus:ring-[#1a5ba0]/15"
                >
                  {COMBO_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} (₹{plan.prices[billingCycle].toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-tenure"
                  className="text-xs font-medium text-[#0f172a]"
                >
                  Billing Tenure
                </label>
                <select
                  id="booking-tenure"
                  value={billingCycle}
                  onChange={(e) =>
                    onBillingCycleChange(e.target.value as BillingCycle)
                  }
                  className="px-3 py-2.5 min-h-[44px] text-sm bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-[#0f172a] focus:outline-none focus:border-[#1a5ba0] focus:ring-2 focus:ring-[#1a5ba0]/15"
                >
                  {BILLING_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] cursor-pointer">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={includeGenieOtt}
                  onChange={onToggleGenieOtt}
                  className="h-4 w-4 rounded border-[#cbd5e1] text-[#1a5ba0] focus:ring-[#1a5ba0]"
                />
                <span className="text-sm font-medium text-[#0f172a]">
                  Include GTPL Genie+ (30+ OTTs)
                </span>
              </div>
              <span className="text-xs font-semibold text-[#1a5ba0] tabular-nums">
                +₹299/mo
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-name"
                  className="text-xs font-medium text-[#0f172a]"
                >
                  Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Bikram Kalita"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`px-3 py-2.5 min-h-[44px] text-sm bg-[#f8fafc] border rounded-lg text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 ${
                    errors.fullName
                      ? 'border-[#ef4444] focus:ring-[#ef4444]/15'
                      : 'border-[#e2e8f0] focus:border-[#1a5ba0] focus:ring-[#1a5ba0]/15'
                  }`}
                />
                {errors.fullName ? (
                  <span className="inline-flex items-center gap-1 text-xs text-[#ef4444]">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      error
                    </span>
                    {errors.fullName}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-phone"
                  className="text-xs font-medium text-[#0f172a]"
                >
                  Mobile Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(errors.phone)}
                  className={`px-3 py-2.5 min-h-[44px] text-sm bg-[#f8fafc] border rounded-lg text-[#0f172a] tabular-nums placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 ${
                    errors.phone
                      ? 'border-[#ef4444] focus:ring-[#ef4444]/15'
                      : 'border-[#e2e8f0] focus:border-[#1a5ba0] focus:ring-[#1a5ba0]/15'
                  }`}
                />
                {errors.phone ? (
                  <span className="inline-flex items-center gap-1 text-xs text-[#ef4444]">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      error
                    </span>
                    {errors.phone}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-city"
                  className="text-xs font-medium text-[#0f172a]"
                >
                  Area / City
                </label>
                <select
                  id="booking-city"
                  value={city}
                  onChange={(e) => handleCityChange(e.target.value)}
                  className="px-3 py-2.5 min-h-[44px] text-sm bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-[#0f172a] focus:outline-none focus:border-[#1a5ba0] focus:ring-2 focus:ring-[#1a5ba0]/15"
                >
                  {SERVICE_CITIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}, {c.state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-pincode"
                  className="text-xs font-medium text-[#0f172a]"
                >
                  Area Pincode
                </label>
                <input
                  id="booking-pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="6-digit pincode"
                  aria-invalid={Boolean(errors.pincode)}
                  className={`px-3 py-2.5 min-h-[44px] text-sm bg-[#f8fafc] border rounded-lg text-[#0f172a] tabular-nums placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 ${
                    errors.pincode
                      ? 'border-[#ef4444] focus:ring-[#ef4444]/15'
                      : 'border-[#e2e8f0] focus:border-[#1a5ba0] focus:ring-[#1a5ba0]/15'
                  }`}
                />
                {errors.pincode ? (
                  <span className="inline-flex items-center gap-1 text-xs text-[#ef4444]">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      error
                    </span>
                    {errors.pincode}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-slot"
                  className="text-xs font-medium text-[#0f172a]"
                >
                  Preferred Slot
                </label>
                <select
                  id="booking-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="px-3 py-2.5 min-h-[44px] text-sm bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-[#0f172a] focus:outline-none focus:border-[#1a5ba0] focus:ring-2 focus:ring-[#1a5ba0]/15"
                >
                  {INSTALLATION_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {pincodeMatch ? (
              <div className="flex items-center gap-2 text-xs text-[#10b981] font-medium">
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  check_circle
                </span>
                <span>
                  Fiber &amp; Digital Cable TV serviceable in {pincodeMatch.name} ·{' '}
                  {pincodeMatch.installEta}
                </span>
              </div>
            ) : null}

            <button
              type="submit"
              className="mt-1 w-full bg-[#1a5ba0] hover:bg-[#1e69b8] active:scale-[0.99] text-white font-headline font-semibold text-base py-3.5 px-6 min-h-[48px] rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a5ba0]"
            >
              Confirm Callback Request
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
