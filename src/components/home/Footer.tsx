import { Link } from "@tanstack/react-router";
import { Logo, NAV } from "@/components/home/Header";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

const c = "mx-auto max-w-6xl px-4 sm:px-5";

export function Footer() {
  return (
    <>
      <footer className="bg-forest py-12 pb-24 text-primary-foreground sm:pb-12">
        <div className={`${c} flex flex-col gap-8 md:flex-row md:items-center md:justify-between`}>
          <div className="w-fit rounded-xl bg-background px-3 py-2">
            <Logo />
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                {...(n.hash ? { hash: n.hash } : {})}
                className="rounded-sm text-sm text-primary-foreground/80 transition hover:text-primary-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-primary-foreground/80">
            Nashik, Maharashtra · © {new Date().getFullYear()} ISHWAR DMIT
          </p>
        </div>
      </footer>

      <a
        href={whatsappLink("Hello ISHWAR DMIT!")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-[#15803D] text-white shadow-lg shadow-forest/30 ring-2 ring-white/90 transition duration-300 hover:scale-105 hover:bg-[#166534] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}
