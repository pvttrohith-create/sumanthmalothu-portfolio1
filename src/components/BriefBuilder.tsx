import { useEffect, useState } from 'react';
import {
  CONTACT_PLACEHOLDERS,
  COUPON_CODES,
  INSTAGRAM_URL,
  PRICING_TIERS,
  type CouponCode,
} from '../data/portfolio';
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
} from './Icons';

const REEL_STYLES = [
  'Instagram Reel',
  'Text-on-Beat Edit',
  'Bike & Ride Film',
  'Trip Recap',
];

function formatINR(amount: number): string {
  return `₹${Math.max(0, Math.round(amount)).toLocaleString('en-IN')}`;
}

function calculateDiscount(coupon: CouponCode, basePrice: number): number {
  if (basePrice < coupon.minAmount) return 0;
  if (coupon.type === 'percent') {
    return Math.round((basePrice * coupon.value) / 100);
  }
  return Math.min(coupon.value, basePrice);
}

interface BriefBuilderProps {
  initialPackage?: string;
  compact?: boolean;
}

export function BriefBuilder({
  initialPackage = 'Signature Reel',
  compact = false,
}: BriefBuilderProps) {
  const [selectedPkg, setSelectedPkg] = useState(initialPackage);
  const [selectedStyle, setSelectedStyle] = useState(REEL_STYLES[0]);
  const [note, setNote] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<CouponCode | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  useEffect(() => {
    if (initialPackage) setSelectedPkg(initialPackage);
  }, [initialPackage]);

  const activeTier =
    PRICING_TIERS.find((t) => t.name === selectedPkg) ?? PRICING_TIERS[1];

  const discountAmount = appliedCoupon
    ? calculateDiscount(appliedCoupon, activeTier.basePrice)
    : 0;
  const finalPrice = Math.max(0, activeTier.basePrice - discountAmount);
  const couponIneligible =
    appliedCoupon !== null && activeTier.basePrice < appliedCoupon.minAmount;

  const applyCode = (raw: string) => {
    const normalized = raw.trim().toUpperCase();
    if (!normalized) {
      setCouponError('Enter a promo code first.');
      return;
    }
    const found = COUPON_CODES.find((c) => c.code === normalized);
    if (!found) {
      setCouponError(`"${normalized}" isn't a valid code. Try FIRST50, REEL100, or PACK15.`);
      setAppliedCoupon(null);
      return;
    }
    setCouponInput(found.code);
    setAppliedCoupon(found);
    if (activeTier.basePrice < found.minAmount) {
      setCouponError(
        `${found.code} needs at least ${formatINR(found.minAmount)}. Switch package to unlock ${found.label}.`,
      );
    } else {
      setCouponError(null);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponError(null);
  };

  const priceSummaryText =
    appliedCoupon && discountAmount > 0
      ? `${formatINR(finalPrice)} (code ${appliedCoupon.code} — ${formatINR(discountAmount)} off ${formatINR(activeTier.basePrice)})`
      : formatINR(activeTier.basePrice);

  const briefText = `Hey Sumanth, I'd like to book the ${selectedPkg} (${priceSummaryText}) for a ${selectedStyle}.${
    note.trim() ? ` Idea / track: ${note.trim()}` : ''
  } I have raw clips ready to share.`;

  const copyValue = (key: string, text: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((cur) => (cur === key ? null : cur));
    }, 1800);
  };

  return (
    <div className="space-y-6">
      {/* Package Selector */}
      <div>
        <label className="block text-xs font-medium text-[#BFA0AA] mb-2.5">
          Scope
        </label>
        <div
          className={`grid gap-2.5 ${
            compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
          }`}
        >
          {PRICING_TIERS.map((tier) => {
            const active = selectedPkg === tier.name;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => {
                  setSelectedPkg(tier.name);
                  if (appliedCoupon && tier.basePrice >= appliedCoupon.minAmount) {
                    setCouponError(null);
                  } else if (appliedCoupon) {
                    setCouponError(
                      `${appliedCoupon.code} needs at least ${formatINR(appliedCoupon.minAmount)}. Switch package to unlock ${appliedCoupon.label}.`,
                    );
                  }
                }}
                className={`px-4 py-3.5 rounded-xl text-left text-sm transition-colors cursor-pointer border flex flex-col gap-1 ${
                  active
                    ? 'bg-[#330D19] border-[#C83E63] text-[#FAF2F4]'
                    : 'bg-[#210810] border-[#421523] text-[#BFA0AA] hover:border-[#5E2034] hover:text-[#FAF2F4]'
                }`}
              >
                <span className="flex items-baseline justify-between gap-2 w-full">
                  <span className="font-medium truncate">{tier.name}</span>
                  <span
                    className={`font-mono-tc text-sm font-semibold shrink-0 ${
                      active ? 'text-[#FAF2F4]' : 'text-[#E6CFD6]'
                    }`}
                  >
                    {tier.price}
                  </span>
                </span>
                <span
                  className={`text-[11px] ${
                    tier.featured ? 'text-[#E87998]' : 'text-[#9E7884]'
                  }`}
                >
                  {tier.note}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-[#BFA0AA]">
          {activeTier.tagline}
        </p>
      </div>

      {/* Reel Style Selector */}
      <div>
        <label className="block text-xs font-medium text-[#BFA0AA] mb-2.5">
          Reel style
        </label>
        <div className="flex flex-wrap gap-2">
          {REEL_STYLES.map((style) => {
            const active = selectedStyle === style;
            return (
              <button
                key={style}
                type="button"
                onClick={() => setSelectedStyle(style)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                  active
                    ? 'bg-[#9E2244] text-[#FAF2F4] border-[#9E2244]'
                    : 'bg-transparent border-[#421523] text-[#E6CFD6] hover:border-[#7A2B43]'
                }`}
              >
                {style}
              </button>
            );
          })}
        </div>
      </div>

      {/* Promo / Coupon Code Section */}
      <div>
        <label
          htmlFor={compact ? 'drawer-coupon' : 'contact-coupon'}
          className="block text-xs font-medium text-[#BFA0AA] mb-2"
        >
          Promo code
        </label>
        <div className="flex gap-2">
          <input
            id={compact ? 'drawer-coupon' : 'contact-coupon'}
            type="text"
            value={couponInput}
            onChange={(e) => {
              setCouponInput(e.target.value.toUpperCase());
              if (couponError) setCouponError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                applyCode(couponInput);
              }
            }}
            placeholder="e.g. FIRST50"
            className="flex-1 min-w-0 rounded-xl bg-[#140408] border border-[#421523] px-4 py-2.5 text-sm font-mono-tc text-[#FAF2F4] placeholder:text-[#9E7884] focus:border-[#C83E63] uppercase transition-colors"
          />
          <button
            type="button"
            onClick={() => applyCode(couponInput)}
            className="btn-outline px-5 py-2.5 text-xs font-medium min-h-[42px] whitespace-nowrap cursor-pointer shrink-0"
          >
            Apply
          </button>
        </div>

        {/* Clickable Available Coupon Codes */}
        <div className="flex flex-wrap gap-2 mt-2.5">
          {COUPON_CODES.map((coupon) => {
            const isApplied = appliedCoupon?.code === coupon.code && !couponIneligible;
            return (
              <button
                key={coupon.code}
                type="button"
                onClick={() => applyCode(coupon.code)}
                className={`px-3 py-1.5 rounded-lg border border-dashed text-[11px] font-mono-tc transition-colors cursor-pointer whitespace-nowrap ${
                  isApplied
                    ? 'bg-[#330D19] border-[#E87998] text-[#FAF2F4]'
                    : 'bg-[#140408] border-[#5E2034] text-[#E6CFD6] hover:border-[#E87998]'
                }`}
              >
                {coupon.code} · {coupon.label}
              </button>
            );
          })}
        </div>

        {couponError && (
          <p className="mt-2 text-xs text-[#E87998]" role="alert">
            {couponError}
          </p>
        )}

        {appliedCoupon && discountAmount > 0 && (
          <div className="mt-3 rounded-xl bg-[#330D19]/75 border border-[#C83E63]/60 px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#FAF2F4]">
                {appliedCoupon.code} applied — you save {formatINR(discountAmount)}
              </p>
              <p className="text-[11px] text-[#E6CFD6] mt-0.5">
                {appliedCoupon.description}
              </p>
            </div>
            <button
              type="button"
              onClick={removeCoupon}
              aria-label={`Remove promo code ${appliedCoupon.code}`}
              className="w-7 h-7 rounded-full border border-[#5E2034] flex items-center justify-center text-[#E6CFD6] hover:text-[#FAF2F4] hover:border-[#E87998] cursor-pointer shrink-0"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Project Note */}
      <div>
        <label
          htmlFor={compact ? 'drawer-brief-note' : 'contact-brief-note'}
          className="block text-xs font-medium text-[#BFA0AA] mb-2"
        >
          Idea or song link (optional)
        </label>
        <textarea
          id={compact ? 'drawer-brief-note' : 'contact-brief-note'}
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Fast bike ride reel, moody night grade, trending track..."
          className="w-full rounded-xl bg-[#140408] border border-[#421523] px-4 py-3 text-sm text-[#FAF2F4] placeholder:text-[#9E7884] focus:border-[#C83E63] resize-none transition-colors"
        />
      </div>

      {/* Live Total Estimate + Ready-to-Send DM Preview */}
      <div className="rounded-xl bg-[#140408] border border-[#421523] p-4 space-y-3">
        <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[#421523]">
          <span className="text-xs font-medium text-[#BFA0AA]">
            Estimated total
          </span>
          <div className="flex items-baseline gap-2 font-mono-tc">
            {discountAmount > 0 && (
              <span className="text-xs text-[#9E7884] line-through">
                {formatINR(activeTier.basePrice)}
              </span>
            )}
            <span className="text-lg font-semibold text-[#FAF2F4]">
              {formatINR(finalPrice)}
            </span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-medium text-[#BFA0AA]">
              Ready-to-send DM
            </span>
            <button
              type="button"
              onClick={() => copyValue('brief', briefText)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF2F4] hover:text-[#E87998] transition-colors cursor-pointer"
            >
              {copiedKey === 'brief' ? (
                <>
                  <CheckIcon className="w-3.5 h-3.5 text-[#E87998]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="w-3.5 h-3.5" />
                  <span>Copy text</span>
                </>
              )}
            </button>
          </div>
          <p className="text-sm leading-relaxed text-[#E6CFD6]">{briefText}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-1">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-amber w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm min-h-[46px] whitespace-nowrap"
        >
          <InstagramIcon className="w-4 h-4" />
          <span>Open Instagram DM</span>
        </a>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => copyValue('email', CONTACT_PLACEHOLDERS.email)}
            className="btn-outline inline-flex items-center justify-center gap-2 px-4 py-3 text-xs min-h-[44px] cursor-pointer whitespace-nowrap"
          >
            {copiedKey === 'email' ? (
              <CheckIcon className="w-3.5 h-3.5 text-[#E87998]" />
            ) : (
              <MailIcon className="w-3.5 h-3.5 text-[#BFA0AA]" />
            )}
            <span className="truncate">
              {copiedKey === 'email' ? 'Copied' : CONTACT_PLACEHOLDERS.email}
            </span>
          </button>

          <button
            type="button"
            onClick={() => copyValue('wa', CONTACT_PLACEHOLDERS.whatsapp)}
            className="btn-outline inline-flex items-center justify-center gap-2 px-4 py-3 text-xs min-h-[44px] cursor-pointer whitespace-nowrap"
          >
            {copiedKey === 'wa' ? (
              <CheckIcon className="w-3.5 h-3.5 text-[#E87998]" />
            ) : (
              <PhoneIcon className="w-3.5 h-3.5 text-[#BFA0AA]" />
            )}
            <span className="truncate">
              {copiedKey === 'wa' ? 'Copied' : CONTACT_PLACEHOLDERS.whatsapp}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
