import React, { useState } from 'react';

export function InduMark({ className = 'w-11 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Indu Ice Cream monogram"
    >
      <path
        d="M5 4V24M14 24V11.5C14 8.5 16.5 6.5 19.5 6.5C22.5 6.5 24.5 8.5 24.5 11.5V24M38 4V24M38 14.5C38 10 34.8 6.5 31 6.5C27.2 6.5 24.5 10 24.5 15.2C24.5 20.4 27.2 24 31 24C34.8 24 38 20.5 38 16M45 7V18C45 21.5 47.4 24 50.8 24C54.2 24 57 21.5 57 18V7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="5" cy="4" r="1.5" fill="currentColor" />
    </svg>
  );
}

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#2c1e16] via-[#3c2419] to-[#1a100b] text-[#faf3ef] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="space-y-2 max-w-xs">
          <InduMark className="w-12 h-6 mx-auto opacity-75" />
          <p className="text-sm font-medium tracking-tight opacity-85">
            {fallbackTitle || alt}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
