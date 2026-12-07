import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const preloader = preloaderRef.current;
    const logo = logoRef.current;
    if (!preloader || !logo) {
      onComplete();
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      preloader.style.display = 'none';
      onComplete();
      return;
    }

    const chars = Array.from(logo.querySelectorAll<HTMLElement>('.preloader_char'));
    gsap.set(logo, { opacity: 1 });
    gsap.set(chars, { yPercent: 110, opacity: 0 });

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      gsap.to(chars, {
        yPercent: -110,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.in',
        stagger: 0.04,
      });
      gsap.to(preloader, {
        opacity: 0,
        duration: 0.55,
        delay: 0.2,
        ease: 'power2.out',
        onComplete: () => {
          preloader.style.display = 'none';
          onComplete();
        },
      });
    };

    const tl = gsap.timeline();
    tl.to(chars, {
      yPercent: 0,
      opacity: 1,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.06,
    }).to(
      chars,
      {
        yPercent: -15,
        duration: 0.35,
        ease: 'power2.inOut',
        stagger: 0.05,
        yoyo: true,
        repeat: 1,
        onComplete: finish,
      },
      '+=0.1'
    );

    const fallbackTimer = window.setTimeout(finish, 2600);

    return () => {
      window.clearTimeout(fallbackTimer);
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="preloader" aria-hidden="true">
      <div ref={logoRef} className="preloader_logo">
        {['I', 'n', 'd', 'u'].map((letter, idx) => (
          <span
            key={idx}
            className="inline-block overflow-hidden leading-[0.88] py-2"
          >
            <span className="preloader_char inline-block">{letter}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
