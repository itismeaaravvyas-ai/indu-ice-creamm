import { MENU_STEPS } from '../data/induData';
import { InduMark, SafeImage } from './InduMark';

interface PhoneShowcaseProps {
  activeStep: number;
}

export function PhoneShowcase({ activeStep }: PhoneShowcaseProps) {
  const currentIndex = Math.max(0, activeStep - 1);

  return (
    <div className="control_phone-wrap">
      {/* Sleek Device Chassis */}
      <div
        className="relative w-full h-full rounded-[2.75rem] bg-[#0d1117] p-[0.55rem] shadow-[0_24px_64px_rgba(1,13,24,0.28)] border border-black/25 flex flex-col"
        aria-label="Indu Ice Cream mobile menu preview"
      >
        {/* Inner Display Screen */}
        <div className="relative w-full h-full rounded-[2.25rem] overflow-hidden bg-[#faf3ef] text-[#010d18]">
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 w-24 h-6 rounded-full bg-[#0d1117] flex items-center justify-end px-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1b2430] ring-1 ring-white/10" />
          </div>

          {MENU_STEPS.map((step, index) => {
            const isActive = index === currentIndex;
            return (
              <div
                key={step.id}
                className="absolute inset-0 flex flex-col justify-between transition-all duration-500 ease-out"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'scale(1)' : 'scale(0.96)',
                  pointerEvents: isActive ? 'auto' : 'none',
                  zIndex: isActive ? 10 : 1,
                }}
              >
                {/* Top App Header + Image */}
                <div className="relative h-[58%] w-full overflow-hidden bg-[#2c1e16]">
                  <SafeImage
                    src={step.image}
                    alt={step.alt}
                    fallbackTitle={step.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(1,13,24,0.52) 0%, rgba(1,13,24,0.08) 45%, rgba(1,13,24,0.72) 100%)',
                    }}
                  />
                  <div className="absolute top-11 left-4 right-4 flex items-center justify-between text-[#fffdff]">
                    <InduMark className="w-9 h-5" />
                    <span className="text-[11px] font-medium tracking-tight opacity-90 tabular-nums">
                      {step.num} / 04
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-[#fffdff]">
                    <p className="text-[11px] uppercase tracking-wider opacity-80">
                      Bandra West · Mumbai
                    </p>
                    <p className="text-xl font-medium tracking-tight leading-tight mt-0.5">
                      {step.shortTitle}
                    </p>
                  </div>
                </div>

                {/* Bottom Menu Card */}
                <div className="flex-1 bg-[#faf3ef] p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between border-b border-[#de2900]/20 pb-2 mb-2.5">
                      <span className="text-xs font-medium text-[#de2900]">
                        Menu Card
                      </span>
                      <span className="text-xs font-semibold text-[#010d18] tabular-nums">
                        {step.priceRange}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#010d18]/85 p-0 list-none">
                      {step.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center justify-between py-0.5 border-b border-black/5 last:border-0"
                        >
                          <span>{item}</span>
                          <span className="text-[#de2900] text-[11px]">Small Batch</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-[11px] text-[#010d18]/60 tracking-tight">
                    Unit 3C Mac Ronnels Compound · Daily 11am–11pm
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
