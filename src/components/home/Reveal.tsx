import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

type Direction = "up" | "left" | "right" | "scale";

const fromByDirection: Record<Direction, gsap.TweenVars> = {
  up: { opacity: 0, y: 24, scale: 0.985 },
  left: { opacity: 0, x: -24, y: 6 },
  right: { opacity: 0, x: 24, y: 6 },
  scale: { opacity: 0, y: 18, scale: 0.94 },
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-visible");
      return;
    }

    // Never hide content that is already in or above the current viewport (e.g. Fast 4G or #hash jump)
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.98) {
      el.classList.add("is-visible");
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(el, {
        ...fromByDirection[direction],
        duration: 0.54,
        delay: delay / 1000,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
          once: true,
          onEnter: () => el.classList.add("is-visible"),
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, direction]);

  return (
    <div ref={ref} className={cn("reveal", className)}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber sm:text-sm">{eyebrow}</p>
      <h2 className="mt-2.5 text-2xl font-extrabold leading-tight text-forest sm:mt-3 sm:text-3xl md:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
