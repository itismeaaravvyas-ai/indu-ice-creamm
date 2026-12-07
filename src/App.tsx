import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import {
  ADDON_TREATS,
  CRAFT_SLIDES,
  FLAVOUR_SLIDES,
  MASK_SCREENS,
  MENU_STEPS,
  PRIMARY_TUBS,
  OrderOption,
} from './data/induData';
import { InduMark, SafeImage } from './components/InduMark';
import { PhoneShowcase } from './components/PhoneShowcase';
import { Preloader } from './components/Preloader';
import { DialTriangleSvg, RadialDialSvg } from './components/RadialDialSvg';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [featuredMenuItem, setFeaturedMenuItem] = useState<OrderOption>(PRIMARY_TUBS[0]);

  const [craftStep, setCraftStep] = useState(0);
  const [maskStep, setMaskStep] = useState(0);
  const [flavourStep, setFlavourStep] = useState(0);
  const [menuStep, setMenuStep] = useState(0);

  const lenisRef = useRef<Lenis | null>(null);
  const sectionOffsetsRef = useRef<Record<string, number>>({});

  // Section refs for GSAP & ScrollTrigger
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const craftRef = useRef<HTMLElement>(null);
  const maskRef = useRef<HTMLElement>(null);
  const bigPrintRef = useRef<HTMLElement>(null);
  const chooseRef = useRef<HTMLElement>(null);
  const presetsRef = useRef<HTMLElement>(null);
  const controlRef = useRef<HTMLElement>(null);
  const menuCardsRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  // Refs for postcard shrink
  const shrinkMarkerRef = useRef<HTMLDivElement>(null);
  const choosePinRef = useRef<HTMLDivElement>(null);
  const chooseTitleRef = useRef<HTMLHeadingElement>(null);
  const chooseNameWrapRef = useRef<HTMLDivElement>(null);
  const chooseCirclesWrapRef = useRef<HTMLDivElement>(null);
  const chooseFooterRef = useRef<HTMLDivElement>(null);

  // Marker refs
  const craftMarkersRef = useRef<(HTMLDivElement | null)[]>([]);
  const maskMarkersRef = useRef<(HTMLDivElement | null)[]>([]);
  const flavourMarkersRef = useRef<(HTMLDivElement | null)[]>([]);
  const menuMarkersRef = useRef<(HTMLDivElement | null)[]>([]);
  const craftClickOverrideUntilRef = useRef(0);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  // Initialize Lenis smooth scrolling + offset cache for sticky anchors
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const computeOffsets = () => {
      if (window.scrollY > 5) return;
      const ids = ['about', 'craft', 'sizes', 'flavours', 'showcase', 'menu'];
      const map: Record<string, number> = {};
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          map[id] = el.getBoundingClientRect().top + window.scrollY;
        }
      });
      sectionOffsetsRef.current = map;
    };

    computeOffsets();
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      computeOffsets();
    }, 300);

    window.addEventListener('resize', computeOffsets);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', computeOffsets);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Smooth scroll helper that works reliably with sticky sections
  const scrollToSection = useCallback((id: string) => {
    const targetEl = document.getElementById(id);
    const cached = sectionOffsetsRef.current[id];
    let targetY = 0;

    if (id === 'about' && typeof cached === 'number') {
      targetY = cached;
    } else if (targetEl) {
      let top = 0;
      let node: HTMLElement | null = targetEl;
      while (node) {
        top += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      targetY = top || (typeof cached === 'number' ? cached : 0);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY + 8);
    } else {
      window.scrollTo({ top: targetY + 8, behavior: 'smooth' });
    }
  }, []);

  // Hero entrance animation after Preloader finishes
  useEffect(() => {
    if (!preloaderDone) return;
    const hero = heroRef.current;
    if (!hero) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const heroBg = hero.querySelector('.hero_bg-img');
      const navItems = hero.querySelectorAll('.hero_navbar .logo, .hero_navbar .hero_nav-link, .hero_navbar .button');
      const heroTitle = hero.querySelector('.hero_title');
      const heroSubs = hero.querySelectorAll('.hero_sub');
      const heroLogoChars = hero.querySelectorAll('.hero_logo-char');

      if (heroBg) gsap.set(heroBg, { scale: 1.18 });
      if (navItems.length) gsap.set(navItems, { opacity: 0, yPercent: 40 });
      if (heroLogoChars.length) gsap.set(heroLogoChars, { opacity: 0, yPercent: 25 });

      const splitLines: HTMLElement[] = [];

      const runTimeline = () => {
        if (heroTitle) {
          SplitText.create(heroTitle, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'heroTitleLine',
            autoSplit: true,
            onSplit: (self) => {
              gsap.set(self.lines, { yPercent: 100 });
              splitLines.push(...(self.lines as HTMLElement[]));
            },
          });
        }
        heroSubs.forEach((sub) => {
          SplitText.create(sub, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'heroSubLine',
            autoSplit: true,
            onSplit: (self) => {
              gsap.set(self.lines, { yPercent: 100 });
              splitLines.push(...(self.lines as HTMLElement[]));
            },
          });
        });

        const tl = gsap.timeline();
        if (heroBg) {
          tl.to(heroBg, { scale: 1, duration: 1.35, ease: 'power2.out' }, 0);
        }
        if (heroLogoChars.length) {
          tl.to(
            heroLogoChars,
            { opacity: 1, yPercent: 0, duration: 0.75, ease: 'power3.out', stagger: 0.05 },
            0.05
          );
        }
        if (navItems.length) {
          tl.to(
            navItems,
            { opacity: 1, yPercent: 0, duration: 0.65, ease: 'power3.out', stagger: 0.05 },
            0.15
          );
        }
        if (splitLines.length) {
          tl.to(
            splitLines,
            { yPercent: 0, duration: 0.75, ease: 'power3.out', stagger: 0.06 },
            0.22
          );
        }
      };

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(runTimeline);
      } else {
        runTimeline();
      }
    }, hero);

    return () => ctx.revert();
  }, [preloaderDone]);

  // All ScrollTrigger animations (About, Craft bg, Big Print, Section Fades, Footer)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. About section SplitText reveal + fade on overlap
      const about = aboutRef.current;
      if (about) {
        const title = about.querySelector('.about_title');
        const sub = about.querySelector('.about_sub');
        const aboutContent = about.querySelector('.about_content');

        const initAbout = () => {
          let titleLines: Element[] = [];
          let subLines: Element[] = [];

          if (title) {
            SplitText.create(title, {
              type: 'lines',
              mask: 'lines',
              linesClass: 'aboutTitleLine',
              autoSplit: true,
              onSplit: (self) => {
                titleLines = self.lines;
                gsap.set(titleLines, { yPercent: 100 });
              },
            });
          }
          if (sub) {
            SplitText.create(sub, {
              type: 'lines',
              mask: 'lines',
              linesClass: 'aboutSubLine',
              autoSplit: true,
              onSplit: (self) => {
                subLines = self.lines;
                gsap.set(subLines, { yPercent: 100 });
              },
            });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: about,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          });
          if (titleLines.length) {
            tl.to(titleLines, {
              yPercent: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.07,
            });
          }
          if (subLines.length) {
            tl.to(
              subLines,
              { yPercent: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 },
              '-=0.45'
            );
          }
        };

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(initAbout);
        } else {
          initAbout();
        }

        if (aboutContent && craftRef.current) {
          gsap.fromTo(
            aboutContent,
            { opacity: 1 },
            {
              opacity: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: craftRef.current,
                start: 'top bottom',
                end: 'top top',
                scrub: true,
              },
            }
          );
        }
      }

      // 2. Craft background transition
      if (craftRef.current) {
        ScrollTrigger.create({
          trigger: craftRef.current,
          start: 'top top',
          toggleClass: { targets: craftRef.current, className: 'is-active' },
        });
      }

      // 3. Big Print image scale & text reveal
      const bigPrint = bigPrintRef.current;
      if (bigPrint) {
        const img = bigPrint.querySelector('.big-print_img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.2 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: bigPrint,
                start: 'top bottom',
                end: 'top top',
                scrub: true,
              },
            }
          );
        }

        const els = bigPrint.querySelectorAll(
          '.big-print_title, .big-print_size-text, .big-print_size-num, .big-print_sub'
        );
        const initBigPrint = () => {
          const allLines: Element[] = [];
          els.forEach((el) => {
            SplitText.create(el, {
              type: 'lines',
              mask: 'lines',
              linesClass: 'bigPrintLine',
              autoSplit: true,
              onSplit: (self) => {
                gsap.set(self.lines, { yPercent: 100 });
                allLines.push(...self.lines);
              },
            });
          });
          if (allLines.length) {
            gsap.to(allLines, {
              yPercent: 0,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.08,
              scrollTrigger: {
                trigger: bigPrint,
                start: 'top 55%',
                toggleActions: 'play none none reverse',
              },
            });
          }
        };

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(initBigPrint);
        } else {
          initBigPrint();
        }
      }

      // 4. Control section background transition
      if (controlRef.current) {
        ScrollTrigger.create({
          trigger: controlRef.current,
          start: 'top top',
          toggleClass: { targets: controlRef.current, className: 'is-active' },
        });
      }

      // 5. Overlapping section pin fade-out pairs (matching Snapa's fadePairs)
      const fadePairs: [HTMLElement | null, HTMLElement | null][] = [
        [craftRef.current?.querySelector('.feature-scroll_pin') as HTMLElement | null, maskRef.current],
        [maskRef.current?.querySelector('.mask-scroll_pin') as HTMLElement | null, bigPrintRef.current],
        [bigPrintRef.current?.querySelector('.big-print_pin') as HTMLElement | null, chooseRef.current],
        [presetsRef.current?.querySelector('.presets_pin') as HTMLElement | null, controlRef.current],
        [controlRef.current?.querySelector('.control_pin') as HTMLElement | null, menuCardsRef.current],
      ];

      fadePairs.forEach(([pinEl, nextSection]) => {
        if (!pinEl || !nextSection) return;
        gsap.fromTo(
          pinEl,
          { opacity: 1 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: nextSection,
              start: 'top 70%',
              end: 'top top',
              scrub: true,
            },
          }
        );
      });

      // 6. Footer entrance & background zoom
      const footer = footerRef.current;
      if (footer) {
        const bgImg = footer.querySelector('.footer_bg-img');
        const title = footer.querySelector('.footer_title');
        const cols = footer.querySelectorAll(
          '.footer_content-top-col-1, .footer_content-top-col-2, .footer_content-top-col-3'
        );

        if (bgImg) {
          gsap.fromTo(
            bgImg,
            { scale: 1.2 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: footer,
                start: 'top bottom',
                end: 'top 10%',
                scrub: true,
              },
            }
          );
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footer,
            start: 'top 25%',
            toggleActions: 'play none none reverse',
          },
        });
        if (title) {
          tl.fromTo(
            title,
            { opacity: 0, yPercent: 18 },
            {
              opacity: 1,
              yPercent: 0,
              duration: 0.6,
              ease: 'power2.out',
              onComplete: () => title.classList.add('is-visible'),
              onReverseComplete: () => title.classList.remove('is-visible'),
            }
          );
        }
        if (cols.length) {
          tl.fromTo(
            cols,
            { opacity: 0, yPercent: 16 },
            { opacity: 1, yPercent: 0, duration: 0.55, ease: 'power2.out', stagger: 0.1 },
            '-=0.25'
          );
        }
      }
    });

    return () => ctx.revert();
  }, []);

  // IntersectionObservers for Craft, Mask, Flavour, and Menu steps
  useEffect(() => {
    const craftObserver = new IntersectionObserver(
      (entries) => {
        if (performance.now() < craftClickOverrideUntilRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = craftMarkersRef.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setCraftStep(idx);
          }
        });
      },
      { threshold: 0.5 }
    );
    craftMarkersRef.current.forEach((m) => m && craftObserver.observe(m));

    const maskObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = maskMarkersRef.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setMaskStep(idx);
          }
        });
      },
      { threshold: 0.5 }
    );
    maskMarkersRef.current.forEach((m) => m && maskObserver.observe(m));

    const flavourObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = flavourMarkersRef.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setFlavourStep(idx);
          }
        });
      },
      { threshold: 0.5 }
    );
    flavourMarkersRef.current.forEach((m) => m && flavourObserver.observe(m));

    const menuObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = menuMarkersRef.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setMenuStep(idx);
          }
        });
      },
      { threshold: 0.5 }
    );
    menuMarkersRef.current.forEach((m) => m && menuObserver.observe(m));

    return () => {
      craftObserver.disconnect();
      maskObserver.disconnect();
      flavourObserver.disconnect();
      menuObserver.disconnect();
    };
  }, []);

  // Postcard shrink transformation on scroll (Section 6 -> Section 7)
  useEffect(() => {
    let rafId = 0;

    const updateShrink = () => {
      const shrinkMarker = shrinkMarkerRef.current;
      const choosePinEl = choosePinRef.current;
      if (!shrinkMarker || !choosePinEl) return;

      const rect = shrinkMarker.getBoundingClientRect();
      const vh = window.innerHeight;
      let progress = (vh - rect.top) / vh;
      progress = Math.min(1, Math.max(0, progress));

      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const isTablet = !isMobile && window.matchMedia('(max-width: 991px)').matches;
      const rootFontSize = parseFloat(
        getComputedStyle(document.documentElement).fontSize
      );

      let targetWidthRem = 32.8125;
      let targetHeightRem = 29.0625;
      if (isTablet) {
        targetWidthRem = 22.40625;
        targetHeightRem = 25.3125;
      } else if (isMobile) {
        targetWidthRem = 13.5;
        targetHeightRem = 15.1875;
      }

      const targetWidth = targetWidthRem * rootFontSize;
      const targetHeight = targetHeightRem * rootFontSize;

      const width = window.innerWidth - (window.innerWidth - targetWidth) * progress;
      const height = window.innerHeight - (window.innerHeight - targetHeight) * progress;
      const rotate = -5 * progress;

      let extraOffsetVh = -8;
      if (isTablet) extraOffsetVh = 0;
      else if (isMobile) extraOffsetVh = 4;

      const translateY =
        (window.innerHeight - height) / 2 +
        (extraOffsetVh / 100) * window.innerHeight * progress;

      choosePinEl.style.width = `${width}px`;
      choosePinEl.style.height = `${height}px`;
      choosePinEl.style.transform = `translateY(${translateY}px) rotate(${rotate}deg)`;

      // Slide outer dial UI off-screen as the postcard shrinks
      if (chooseTitleRef.current) {
        chooseTitleRef.current.style.transform = isMobile || isTablet
          ? `translateY(${progress * -22}vh)`
          : `translateX(${progress * -50}vw)`;
      }
      if (chooseNameWrapRef.current) {
        chooseNameWrapRef.current.style.transform = isMobile || isTablet
          ? `translateY(${progress * 25}vh)`
          : `translateX(${progress * 35}vw)`;
      }
      if (chooseCirclesWrapRef.current) {
        chooseCirclesWrapRef.current.style.transform = isMobile || isTablet
          ? `translateY(${progress * 45}vh)`
          : `translateX(${progress * 45}vw)`;
      }
      if (chooseFooterRef.current) {
        chooseFooterRef.current.style.opacity = `${Math.min(1, progress * 1.4)}`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateShrink);
    };

    updateShrink();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleCraftClick = (idx: number) => {
    setCraftStep(idx);
    craftClickOverrideUntilRef.current = performance.now() + 1200;
    const marker = craftMarkersRef.current[idx];
    if (marker) {
      const y = marker.getBoundingClientRect().top + window.scrollY + 20;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(y);
      } else {
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  const handleMenuStepClick = (stepNum: number) => {
    setMenuStep(stepNum);
    const marker = menuMarkersRef.current[stepNum];
    if (marker) {
      const y = marker.getBoundingClientRect().top + window.scrollY + 20;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(y);
      } else {
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

      <main className="main-wrapper">
        {/* SECTION 1: HERO */}
        <section id="hero" ref={heroRef} className="section-hero">
          <div className="hero_logo" aria-hidden="true">
            {['I', 'n', 'd', 'u'].map((char, i) => (
              <span key={i} className="hero_logo-char">
                {char}
              </span>
            ))}
          </div>

          <header className="hero_navbar">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}
              className="logo text-[#fffdff]"
              aria-label="Indu Ice Cream Home"
            >
              <InduMark className="w-11 h-7" />
            </a>

            <nav className="hero_nav-links" aria-label="Primary navigation">
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('about');
                }}
                className="hero_nav-link"
              >
                Story
              </a>
              <a
                href="#craft"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('craft');
                }}
                className="hero_nav-link"
              >
                Craft
              </a>
              <a
                href="#flavours"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('flavours');
                }}
                className="hero_nav-link"
              >
                Flavours
              </a>
              <a
                href="#showcase"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('showcase');
                }}
                className="hero_nav-link"
              >
                Palette
              </a>
            </nav>

            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('menu');
              }}
              className="button"
            >
              Menu Card
            </a>
          </header>

          <div className="hero_bottom">
            <div className="hero_bottom-left">
              <div className="hero_bottom-sub-wrap">
                <p className="hero_sub">Ice Cream With Roots</p>
              </div>
              <div className="hero_bottom-sub-wrap">
                <p className="hero_sub">
                  Handcrafted in Bandra West · Mac Ronnels Compound
                </p>
              </div>
            </div>

            <h1 className="hero_title">
              A refreshing palette of ice creams and sorbets made with the cleanest
              ingredients inspired by Indian roots
            </h1>
          </div>

          <div className="hero_bg">
            <SafeImage
              src="./images/indu-hero-scoop.jpg"
              alt="Indu Dark Chocolate Jaggery ice cream scoops drizzled with caramel and toasted sesame"
              fallbackTitle="Indu Ice Cream — Ice Cream With Roots"
              className="hero_bg-img"
            />
            <div className="hero_bg-scrim" />
          </div>
        </section>

        {/* SECTION 2: ABOUT / PHILOSOPHY */}
        <section id="about" ref={aboutRef} className="section-about">
          <div className="about_pin">
            <div className="about_content">
              <h2 className="about_title">
                Indu is small-batch Indian ice cream crafted for people who crave
                honest ingredients and nostalgic warmth.
              </h2>
              <p className="about_sub">
                From slow-simmered malai and South Indian filter kaapi to
                Mahabaleshwar berries—made fresh every morning in Pali Hill.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: CRAFT & INGREDIENTS (Feature Scroll) */}
        <section id="craft" ref={craftRef} className="section-feauture-scroll">
          <div className="feature-scroll_pin">
            <div className="feature-scroll_image-wrap">
              {CRAFT_SLIDES.map((slide, idx) => {
                const stateClass =
                  idx === craftStep
                    ? 'is-active'
                    : idx < craftStep
                    ? 'is-prev'
                    : 'is-next';
                return (
                  <div
                    key={slide.id}
                    className={`feature-scroll_image-slide ${stateClass}`}
                  >
                    <SafeImage
                      src={slide.image}
                      alt={slide.alt}
                      fallbackTitle={slide.title}
                      className="feature-scroll_img"
                    />
                  </div>
                );
              })}
            </div>

            <div className="feature-scroll_list-wrap">
              <h2 className="feuture-scroll_title">How We Craft</h2>
              <div className="feature-scroll_list">
                {CRAFT_SLIDES.map((slide, idx) => {
                  const isActive = idx === craftStep;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => handleCraftClick(idx)}
                      className={`feature-scroll_list-item ${
                        isActive ? 'list-item-active' : ''
                      }`}
                    >
                      <span className="list-item_num">{slide.num}</span>
                      <span className="list-item_title">{slide.title}</span>
                      <span className="list-item_note">{slide.description}</span>
                      <span className="list-item_line" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="feature-scroll_markers" aria-hidden="true">
            {CRAFT_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                ref={(el) => {
                  craftMarkersRef.current[idx] = el;
                }}
                className="feature-scroll_marker"
              />
            ))}
          </div>
        </section>

        {/* SECTION 4: FULL-BLEED MASK SCROLL */}
        <section id="craft-details" ref={maskRef} className="section-mask-scroll">
          <div className="mask-scroll_pin">
            {MASK_SCREENS.map((screen, idx) => (
              <div
                key={screen.id}
                className={`mask-scroll_screen ${idx > maskStep ? 'is-next' : ''}`}
                style={{ zIndex: idx + 1 }}
              >
                <SafeImage
                  src={screen.image}
                  alt={screen.alt}
                  fallbackTitle={screen.title}
                  className="mask-scroll_bg"
                />
                <div className="mask-scroll_scrim" />
                <h2 className="scroll-mask_title">{screen.title}</h2>
                <p className="scroll-mask_sub">{screen.subtitle}</p>
              </div>
            ))}
          </div>

          <div className="mask-scroll_markers" aria-hidden="true">
            {MASK_SCREENS.map((screen, idx) => (
              <div
                key={screen.id}
                ref={(el) => {
                  maskMarkersRef.current[idx] = el;
                }}
                className="mask-scroll_marker"
              />
            ))}
          </div>
        </section>

        {/* SECTION 5: TUB SIZES (Big Print Equivalent) */}
        <section id="sizes" ref={bigPrintRef} className="section-big-print">
          <div className="big-print_pin">
            <div className="big-print_left">
              <h2 className="big-print_title">Small batch</h2>

              <div className="big-print_size">
                <div className="big-print_size-text">Scoop & tub formats:</div>
                <div className="big-print_size-num">
                  250<span className="big-print_size-x">ml</span>
                </div>
                <div className="big-print_size-text">
                  100ml taster · 250ml layered sundae · 500ml family matka
                </div>
              </div>

              <p className="big-print_sub">
                From solo late-night spoons to dinner-table matkas shared at home
              </p>
            </div>

            <div className="big-print_img-wrap">
              <SafeImage
                src="./images/indu-hand-held-tub.jpg"
                alt="Hands holding an Indu Pistachio Baklava 250ml tub topped with flaky filo and rose petals"
                fallbackTitle="Indu 250ml Sundae Tub"
                className="big-print_img"
              />
            </div>
          </div>
        </section>

        {/* SECTION 6: SIGNATURE FLAVOURS DIAL */}
        <section id="flavours" ref={chooseRef} className="section-choose">
          <div ref={choosePinRef} className="choose_pin">
            <div className="choose_circle-screen">
              <h2 ref={chooseTitleRef} className="choose_title">
                Flavours
              </h2>

              <div ref={chooseNameWrapRef} className="choose_name-wrap">
                <div className="choose_name-list">
                  {FLAVOUR_SLIDES.map((flav, idx) => {
                    const posClass =
                      idx < flavourStep
                        ? 'is-prev'
                        : idx > flavourStep
                        ? 'is-next'
                        : '';
                    return (
                      <div key={flav.id} className={`choose_name ${posClass}`}>
                        {flav.name}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div ref={chooseCirclesWrapRef} className="choose_circles-wrap">
                <div className="choose_num">
                  {String(flavourStep + 1).padStart(2, '0')}
                </div>
                <div className="cirlces_lines-wrap">
                  <DialTriangleSvg className="cirlces_triangle" />
                  <div className="cirlces_line-1" />
                  <div className="cirlces_line-2" />
                  <DialTriangleSvg className="cirlces_triangle reverse" />
                  <div className="cirlces_line-3" />
                </div>
                <div
                  className="choose_circle"
                  style={{ transform: `rotate(${flavourStep * -90}deg)` }}
                >
                  <RadialDialSvg className="w-full h-full" />
                </div>
              </div>
            </div>

            {FLAVOUR_SLIDES.map((flav, idx) => (
              <div
                key={flav.id}
                className={`choose_screen ${idx > flavourStep ? 'is-next' : ''}`}
                style={{ zIndex: idx + 2 }}
              >
                <SafeImage
                  src={flav.image}
                  alt={flav.alt}
                  fallbackTitle={flav.name}
                  className="choose_screen-img"
                />
                <div className="choose_screen-scrim" />
              </div>
            ))}

            <div
              ref={chooseFooterRef}
              className="choose_footer"
              style={{ opacity: 0 }}
            >
              <div className="choose_footer-text-wrap">
                <div className="footer_text-1">Bandra West</div>
                <div className="footer_text-2">Mumbai</div>
              </div>
            </div>
          </div>

          <div className="choose_markers" aria-hidden="true">
            {FLAVOUR_SLIDES.map((flav, idx) => (
              <div
                key={flav.id}
                ref={(el) => {
                  flavourMarkersRef.current[idx] = el;
                }}
                className="choose_marker"
              />
            ))}
          </div>

          <div ref={shrinkMarkerRef} className="choose_shrink-marker" aria-hidden="true" />
        </section>

        {/* SECTION 7: POSTCARD PHILOSOPHY (Presets Equivalent) */}
        <section id="philosophy" ref={presetsRef} className="section-presets">
          <div className="presets_pin">
            <h2 className="presets_title">
              Flavours
              <br />
              that feel like home
            </h2>

            <div className="presets_text-row">
              <p className="presets_text text-1">
                Clean dairy, roasted nuts, and single-origin cacao in every spoon.
              </p>
              <p className="presets_text text-2">
                Indian nostalgia reimagined—without heavy gums or artificial syrup.
              </p>
            </div>

            <div className="presets_text-row--bottom">
              <p className="presets_text text-3">
                Terracotta matkas and block-printed fabric designed to keep.
              </p>
              <p className="presets_text text-4">
                Warmth you can share at the table after dinner.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 8: PALETTE SHOWCASE (Control / Mobile App Equivalent) */}
        <section id="showcase" ref={controlRef} className="section-control">
          <div className="control_pin">
            <div className={`control_title-item ${menuStep === 0 ? 'is-active' : ''}`}>
              <h2 className="control_title">
                A Palette Built for Today
              </h2>
              <p className="control_sub">
                From 100ml taster tubs and layered 250ml sundaes to Medjool date
                bites and warm khapli cookies—crafted daily in Pali Hill.
              </p>
            </div>

            {MENU_STEPS.map((step, idx) => {
              const stepNum = idx + 1;
              const isActive = menuStep === stepNum;
              return (
                <div
                  key={step.id}
                  className={`control_item step-${stepNum} ${
                    isActive ? 'is-active' : ''
                  }`}
                >
                  <div className="control_item-line" />
                  <h3 className="control_item-title">{step.title}</h3>
                  <p className="control_item-sub">{step.subtitle}</p>
                </div>
              );
            })}

            <PhoneShowcase activeStep={menuStep === 0 ? 1 : menuStep} />

            <div className="control_steps-wrap" role="tablist" aria-label="Menu sections">
              {MENU_STEPS.map((step, idx) => {
                const stepNum = idx + 1;
                const isActive = menuStep === stepNum;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleMenuStepClick(stepNum)}
                    className={`control_step ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="step_num-wrap">{step.num}</span>
                    <span className={`step_title ${isActive ? 'is-active' : ''}`}>
                      {step.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="control_markers" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                ref={(el) => {
                  menuMarkersRef.current[idx] = el;
                }}
                className="control_marker"
              />
            ))}
          </div>
        </section>

        {/* SECTION 9: MENU CARD */}
        <section id="menu" ref={menuCardsRef} className="section-menu-cards">
          <div className="menu-cards_inner">
            <div className="menu-cards_media">
              <SafeImage
                src={featuredMenuItem.image}
                alt={featuredMenuItem.alt}
                fallbackTitle={featuredMenuItem.name}
                className="menu-cards_media-img"
              />
              <div className="menu-cards_media-caption">
                <p className="text-xs uppercase tracking-widest opacity-75">
                  {featuredMenuItem.size}
                </p>
                <p className="text-2xl font-medium tracking-tight mt-1">
                  {featuredMenuItem.name} · ₹{featuredMenuItem.price}
                </p>
              </div>
            </div>

            <div className="menu-cards_panel">
              <div className="menu-cards_header">
                <h2 className="menu-cards_heading">Menu Card</h2>
                <span className="menu-cards_sub">
                  Unit 3C Mac Ronnels Compound, Pali Hill · Daily 11am–11pm
                </span>
              </div>

              <div className="form_products-list">
                <div className="form_products-group">
                  <div className="form_group-title">01. Signature 250ml Sundaes</div>
                  <div className="form_cards-wrap">
                    {PRIMARY_TUBS.map((tub) => {
                      const active = tub.id === featuredMenuItem.id;
                      return (
                        <button
                          key={tub.id}
                          type="button"
                          onClick={() => setFeaturedMenuItem(tub)}
                          className={`product-card ${active ? 'is-active' : ''}`}
                        >
                          <div>
                            <div className="product-card_title">{tub.name}</div>
                            <div className="product-card_meta">{tub.size}</div>
                          </div>
                          <div className="product-card_bottom">
                            <span className="product-card_price">₹{tub.price}</span>
                            <SafeImage
                              src={tub.image}
                              alt={tub.alt}
                              className="product-card_thumb"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form_products-group">
                  <div className="form_group-title">02. Date Bites, Cookies & Sorbet</div>
                  <div className="form_cards-wrap">
                    {ADDON_TREATS.map((treat) => {
                      const active = treat.id === featuredMenuItem.id;
                      return (
                        <button
                          key={treat.id}
                          type="button"
                          onClick={() => setFeaturedMenuItem(treat)}
                          className={`product-card ${active ? 'is-active' : ''}`}
                        >
                          <div>
                            <div className="product-card_title">{treat.name}</div>
                            <div className="product-card_meta">{treat.size}</div>
                          </div>
                          <div className="product-card_bottom">
                            <span className="product-card_price">₹{treat.price}</span>
                            <SafeImage
                              src={treat.image}
                              alt={treat.alt}
                              className="product-card_thumb"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="form_total">
                <span className="text-xs opacity-65">
                  Prices in INR inclusive of 5% GST · Small-batch Bandra West Kitchen
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 10: FOOTER */}
        <footer id="footer" ref={footerRef} className="footer">
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('menu');
            }}
            className="footer_title no-underline"
          >
            Taste <span className="no-wrap-footer">the Roots</span>
          </a>

          <div className="footer_content">
            <div className="footer_content-top">
              <div className="footer_content-top-col-3">
                <div className="footer_content-box">
                  <div className="footer_link-title">Cloud Kitchen & Pickup</div>
                  <div className="footer_link">
                    Unit 3C, Mac Ronnels Compound, Pali Hill, Bandra West, Mumbai
                  </div>
                </div>
                <div className="footer_content-box">
                  <div className="footer_link-title">Hours & WhatsApp</div>
                  <a
                    href="https://wa.me/918108933501"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer_link"
                  >
                    Daily 11:00 am – 11:00 pm · +91 81089 33501
                  </a>
                </div>
                <div className="footer_content-box">
                  <div className="footer_link-title">Instagram</div>
                  <a
                    href="https://www.instagram.com/induicecream/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer_link"
                  >
                    @induicecream
                  </a>
                </div>
              </div>

              <div className="footer_content-top-col-2">
                <div className="logo text-[#fffdff]">
                  <InduMark className="w-12 h-8" />
                </div>
                <p className="text-sm text-[#fffdff]/70 max-w-[14rem]">
                  Ice cream with roots. Handcrafted in small batches in Mumbai.
                </p>
              </div>

              <div className="footer_content-top-col-1">
                <div className="footer_menu-title">Menu</div>
                <nav className="footer_nav-menu" aria-label="Footer navigation">
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('about');
                    }}
                    className="footer_nav-link"
                  >
                    Our Story
                  </a>
                  <a
                    href="#craft"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('craft');
                    }}
                    className="footer_nav-link"
                  >
                    Craft
                  </a>
                  <a
                    href="#sizes"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('sizes');
                    }}
                    className="footer_nav-link"
                  >
                    Tub Sizes
                  </a>
                  <a
                    href="#flavours"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('flavours');
                    }}
                    className="footer_nav-link"
                  >
                    Flavours
                  </a>
                  <a
                    href="#menu"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('menu');
                    }}
                    className="footer_nav-link"
                  >
                    Menu Card
                  </a>
                </nav>
              </div>
            </div>
          </div>

          <div className="footer_bg">
            <SafeImage
              src="./images/indu-fridge-shot.jpg"
              alt="Indu Ice Cream Bandra freezer stocked with cloth-wrapped terracotta matka tubs"
              fallbackTitle="Indu Ice Cream"
              className="footer_bg-img"
            />
            <div className="footer_bg-scrim" />
          </div>
        </footer>
      </main>
    </>
  );
}
