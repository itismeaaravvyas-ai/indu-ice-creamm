export function RadialDialSvg({ className = '' }: { className?: string }) {
  const ticks = Array.from({ length: 72 }, (_, idx) => {
    const angle = idx * 5;
    const isMajor = idx % 9 === 0;
    const isMedium = idx % 3 === 0;
    const outerR = 490;
    const innerR = isMajor ? 450 : isMedium ? 466 : 478;
    const rad = (angle * Math.PI) / 180;
    const x1 = 500 + innerR * Math.cos(rad);
    const y1 = 500 + innerR * Math.sin(rad);
    const x2 = 500 + outerR * Math.cos(rad);
    const y2 = 500 + outerR * Math.sin(rad);
    return (
      <line
        key={idx}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth={isMajor ? 2.5 : 1.2}
        strokeOpacity={isMajor ? 0.9 : 0.45}
      />
    );
  });

  return (
    <svg
      viewBox="0 0 1000 1000"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="500"
        cy="500"
        r="490"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.3"
      />
      <circle
        cx="500"
        cy="500"
        r="438"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.18"
      />
      {ticks}
    </svg>
  );
}

export function DialTriangleSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 8L0 15.5V0.5L12 8Z" fill="#D69716" />
    </svg>
  );
}
