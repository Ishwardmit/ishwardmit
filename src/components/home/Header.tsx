import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import logo from "@/assets/ishwar-dmit-logo-emblem.png.asset.json";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const NAV: Array<{ to: "/" | "/franchise" | "/affiliate"; hash?: string; label: string }> = [
  { to: "/", label: "Home" },
  { to: "/", hash: "services", label: "Services" },
  { to: "/", hash: "process", label: "Process" },
  { to: "/", hash: "schools", label: "For Schools" },
  { to: "/franchise", label: "Franchise" },
  { to: "/affiliate", label: "Affiliate" },
  { to: "/", hash: "contact", label: "Contact" },
];

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="ISHWAR DMIT home">
      <img src={logo.url} alt="" width={44} height={44} className="size-10 rounded-full sm:size-11" />
      <span className="leading-tight">
        <span className="block text-base font-extrabold text-forest sm:text-lg">ISHWAR DMIT</span>
        <span className="block text-[9px] font-semibold tracking-[0.2em] text-brand-amber sm:text-[10px]">UNLOCK YOUR POTENTIAL</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-18 sm:px-5">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              {...(n.hash ? { hash: n.hash } : {})}
              activeProps={{ className: "text-forest font-semibold" }}
              className="rounded-md px-1 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-forest focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              {n.label}
            </Link>
          ))}
          <Button asChild size="lg" className="rounded-xl bg-forest px-5 font-semibold hover:bg-brand-green">
            <Link to="/" hash="contact">Book a Test</Link>
          </Button>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              className="size-11 rounded-xl text-forest lg:hidden"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-[82vw] max-w-xs flex-col gap-6 bg-background p-6">
            <SheetHeader className="text-left">
              <SheetTitle className="text-lg font-extrabold text-forest">ISHWAR DMIT</SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV.map((n) => (
                <SheetClose asChild key={n.label}>
                  <Link
                    to={n.to}
                    {...(n.hash ? { hash: n.hash } : {})}
                    className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-forest transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {n.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <SheetClose asChild>
              <Button asChild size="lg" className="mt-auto w-full rounded-xl bg-forest font-semibold hover:bg-brand-green">
                <Link to="/" hash="contact">Book a Test</Link>
              </Button>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>

      <div aria-hidden="true" className="h-[2.5px] w-full overflow-hidden bg-transparent">
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-forest via-brand-green to-brand-amber transition-transform duration-75"
        />
      </div>
    </header>
  );
}
