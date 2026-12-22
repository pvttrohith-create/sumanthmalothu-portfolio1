import { useEffect } from 'react';
import { BriefBuilder } from './BriefBuilder';
import { CloseIcon } from './Icons';

interface BookingDrawerProps {
  open: boolean;
  initialPackage: string;
  onClose: () => void;
}

export function BookingDrawer({
  open,
  initialPackage,
  onClose,
}: BookingDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0B0205]/80 backdrop-blur-sm flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="drawer-animate bg-[#210810] border-l border-[#421523] w-full max-w-[460px] h-full overflow-y-auto p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#421523] mb-6">
          <div>
            <p className="text-xs font-medium text-[#BFA0AA] mb-1">
              Direct booking
            </p>
            <h2
              id="booking-drawer-title"
              className="font-display font-semibold text-2xl tracking-tight text-[#FAF2F4]"
            >
              Book a cut
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="w-10 h-10 rounded-full border border-[#421523] flex items-center justify-center text-[#FAF2F4] hover:border-[#FAF2F4]/40 transition-colors cursor-pointer shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <BriefBuilder initialPackage={initialPackage} compact />
      </div>
    </div>
  );
}
