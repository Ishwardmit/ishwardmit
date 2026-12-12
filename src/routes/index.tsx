import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Fingerprint,
  Brain,
  BarChart3,
  Compass,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  CalendarCheck,
  ScanLine,
  FileText,
  Users,
  School,
  GraduationCap,
  Presentation,
  HeartHandshake,
  Check,
  Sprout,
  Building2,
  Share2,
  Sparkles,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MagicCard } from "@/components/ui/magic-card";
import { Marquee } from "@/components/ui/marquee";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import heroImg from "@/assets/child-discovery-hero.jpg.asset.json";
import logo from "@/assets/ishwar-dmit-logo-emblem.png.asset.json";
import dmitImg from "@/assets/service-dmit.jpg.asset.json";
import psychoImg from "@/assets/service-psychometric.jpg.asset.json";
import counselImg from "@/assets/service-counselling.jpg.asset.json";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { Reveal, SectionHeading } from "@/components/home/Reveal";
import { EnquiryForm } from "@/components/home/EnquiryForm";
import { AgeBenefitsTabs } from "@/components/home/AgeBenefitsTabs";
import { ReportPreviewDialog } from "@/components/home/ReportPreviewDialog";
import { smoothScrollTo } from "@/components/home/SmoothScroll";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ISHWAR DMIT — Uncover Your Child's Natural Talents | Nashik" },
      { name: "description", content: "DMIT and psychometric assessments in Nashik to understand your child's strengths, learning style, personality and career direction." },
      { property: "og:title", content: "ISHWAR DMIT — Unlock Your Potential" },
      { property: "og:description", content: "DMIT, psychometric assessment and guidance in Nashik, Maharashtra." },
    ],
    links: [{ rel: "preload", as: "image", href: heroImg.url }],
  }),
  component: Index,
});

const services = [
  {
    icon: Fingerprint,
    image: dmitImg.url,
    imageAlt: "Child fingerprint scanning for DMIT multiple intelligence analysis",
    title: "DMIT Analysis",
    interest: "DMIT",
    badge: "Inborn Potential",
    text: "Discover inborn strengths, VAK learning style, and multiple intelligences.",
    price: "₹5,000",
    bg: "bg-cream",
    tone: "text-forest",
  },
  {
    icon: Brain,
    image: psychoImg.url,
    imageAlt: "Student taking a psychometric aptitude and personality assessment",
    title: "Psychometric Test",
    interest: "Psychometric Assessment",
    badge: "Aptitude & Interest",
    text: "Map personality traits, aptitude, and career inclination clearly.",
    price: "₹2,999",
    bg: "bg-accent",
    tone: "text-brand-green",
  },
  {
    icon: BarChart3,
    image: counselImg.url,
    imageAlt: "Counsellor reviewing combined DMIT and psychometric report with parents and student",
    title: "DMIT + Psychometric",
    interest: "DMIT + Psychometric",
    badge: "Most Complete",
    text: "Combined biometric + aptitude profile with 1-on-1 consulting.",
    price: "₹5,999",
    bg: "bg-cream",
    tone: "text-brand-amber",
  },
];

const unique = [
  { icon: Compass, t: "Right Career Clarity", d: "Stream & career fit aligned to innate talent." },
  { icon: Lightbulb, t: "Smarter Study Style", d: "Learn via Visual, Auditory, or Kinesthetic strength." },
  { icon: ShieldCheck, t: "Lasting Confidence", d: "Zero peer-pressure comparison or guesswork." },
  { icon: TrendingUp, t: "Personal Growth Plan", d: "Actionable roadmap for parents and students." },
];

const steps = [
  { icon: CalendarCheck, t: "Booking", d: "Pick a test and book online or at our Nashik centre." },
  { icon: ScanLine, t: "Fingerprint Scan", d: "Quick, painless 10-finger biometric scan." },
  { icon: Brain, t: "Profile Analysis", d: "Detailed evaluation of ridge patterns & aptitude." },
  { icon: FileText, t: "Full Report", d: "Clear, parent-friendly intelligence & career report." },
  { icon: Users, t: "1-on-1 Guidance", d: "Personal consultation to put insights into action." },
];

const schools = [
  { icon: GraduationCap, t: "Career Guidance Camps", d: "Stream clarity for 8th–12th students." },
  { icon: School, t: "On-Campus Testing", d: "Fast batch scanning at your school." },
  { icon: Presentation, t: "Student Workshops", d: "Interactive seminars on study & focus." },
  { icon: HeartHandshake, t: "Parent & Teacher Support", d: "Practical insights for educators." },
];

const marqueeHighlights = [
  { label: "VAK Learning Style", sub: "Visual · Auditory · Kinesthetic" },
  { label: "8 Multiple Intelligences", sub: "Howard Gardner Framework" },
  { label: "5 Core Quotients", sub: "IQ · EQ · AQ · CQ · SQ" },
  { label: "10th & 12th Stream Clarity", sub: "Science · Commerce · Arts" },
  { label: "Left & Right Brain Balance", sub: "Analytical vs. Creative Mapping" },
  { label: "1-on-1 Counselling", sub: "Nashik In-Person & Online" },
];

const faqs = [
  { q: "What is DMIT?", a: "DMIT (Dermatoglyphics Multiple Intelligence Test) studies fingerprint patterns to understand learning preferences. We use it alongside counselling, not as a standalone verdict on a child's ability." },
  { q: "Which age groups do you work with?", a: "We work with school and college students. The right assessment depends on age and goals — we'll recommend one when you book." },
  { q: "How is a psychometric test different from DMIT?", a: "A psychometric test uses questionnaires answered by the student, exploring personality, interests and aptitude. DMIT is based on fingerprint patterns." },
  { q: "Do parents need to attend?", a: "We strongly encourage it. Results are most useful when parents and students discuss them together." },
  { q: "Are sessions available online?", a: "Guidance sessions can be held in person in Nashik or online. Fingerprint scanning is done in person." },
];

const c = "mx-auto max-w-6xl px-4 sm:px-5";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.16em] text-brand-amber sm:text-sm";

function Index() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [formHighlighted, setFormHighlighted] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const heroImgWrapRef = useRef<HTMLDivElement>(null);
  const heroBadgeRef = useRef<HTMLDivElement>(null);
  const processListRef = useRef<HTMLOListElement>(null);
  const timelineFillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (heroImgWrapRef.current) {
        gsap.to(heroImgWrapRef.current, {
          y: 36,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: "#top",
            start: "top top",
            end: "750px top",
            scrub: true,
          },
        });
      }

      if (heroBadgeRef.current) {
        gsap.to(heroBadgeRef.current, {
          y: -26,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: "#top",
            start: "top top",
            end: "750px top",
            scrub: true,
          },
        });
      }

      if (processListRef.current && timelineFillRef.current) {
        gsap.fromTo(
          timelineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: processListRef.current,
              start: "top 75%",
              end: "bottom 65%",
              scrub: true,
            },
          },
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!formHighlighted) return;
    const id = window.setTimeout(() => setFormHighlighted(false), 1600);
    return () => window.clearTimeout(id);
  }, [formHighlighted]);

  function handleSelectService(interest: string) {
    setSelectedService(interest);
    setFormHighlighted(true);
  }

  function scrollToContact() {
    smoothScrollTo("#contact");
  }

  return (
    <div ref={pageRef} id="top" className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <main>
        {/* Hero — instant SSR paint; photo-first on mobile/tablet */}
        <section className="overflow-hidden">
          <div className={`${c} grid items-center gap-5 pt-4 md:pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-14`}>
            <div className="order-1 relative mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
              <div ref={heroImgWrapRef} className="will-change-transform">
                <img
                  src={heroImg.url}
                  alt="A boy looking upward, imagining books, music and ideas"
                  width={1152}
                  height={1440}
                  fetchPriority="high"
                  decoding="sync"
                  className="aspect-[4/5] max-h-[44svh] w-full rounded-3xl object-cover object-top [mask-image:linear-gradient(to_bottom,black_80%,transparent)] sm:max-h-[52svh] lg:max-h-none lg:object-center"
                />
              </div>
              <div ref={heroBadgeRef} className="absolute bottom-3 left-2 will-change-transform sm:bottom-10 sm:left-0">
                <div className="animate-float flex items-center gap-2.5 rounded-2xl border border-border/60 bg-card/95 px-3.5 py-2.5 shadow-xl shadow-forest/10 backdrop-blur sm:gap-3 sm:p-4">
                  <Fingerprint className="size-7 text-brand-amber sm:size-9" aria-hidden="true" />
                  <p className="text-xs font-semibold leading-tight text-forest sm:text-sm">Every child is<br />unique</p>
                </div>
              </div>
            </div>

            <div className="order-2 pb-8 lg:order-1 lg:pb-16">
              <p className={eyebrow}>Discover · Understand · Grow</p>
              <h1 className="mt-2.5 text-[1.95rem] font-extrabold leading-[1.1] text-foreground sm:mt-4 sm:text-5xl lg:mt-5 lg:text-[3.5rem]">
                Uncover Your Child's <span className="text-brand-green">Natural Talents</span> with <span className="text-brand-green">DMIT</span>
              </h1>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg">
                Fingerprint analysis and psychometric guidance to reveal strengths, learning style, and career direction.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center">
                <ShimmerButton
                  type="button"
                  onClick={scrollToContact}
                  background="var(--forest)"
                  shimmerColor="#f5c26b"
                  borderRadius="12px"
                  className="h-12 px-7 text-sm font-semibold shadow-md shadow-forest/15 sm:text-base"
                >
                  <span className="inline-flex items-center gap-2">
                    Book a Test <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </ShimmerButton>
                <Button asChild variant="outline" size="lg" className="h-12 rounded-xl border-border bg-card px-6 text-sm font-semibold text-forest hover:border-forest sm:text-base">
                  <a href="#services">Explore Services</a>
                </Button>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-forest sm:mt-9 sm:gap-x-8 sm:gap-y-3 sm:text-sm">
                {["40+ Page Profile Report", "8+ Intelligences Mapped", "Nashik & Online Guidance"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5 sm:gap-2">
                    <Check className="size-4 text-brand-amber" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* What we provide */}
        <section id="services" className={`${c} scroll-mt-20 py-14 md:py-20`}>
          <SectionHeading
            eyebrow="Our services"
            title="What We Provide"
            intro="Clear, science-backed assessments designed to unlock true potential."
            center
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 75}
                direction="scale"
                className="last:sm:col-span-2 last:sm:mx-auto last:sm:w-full last:sm:max-w-md lg:last:col-span-1 lg:last:max-w-none"
              >
                <Card className={`group flex h-full flex-col overflow-hidden rounded-3xl border-border/70 ${s.bg} text-center shadow-xs transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-forest/10`}>
                  <CardHeader className="p-5 pb-0 sm:p-6 sm:pb-0">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-card">
                      <img
                        src={s.image}
                        alt={s.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-xl bg-card shadow-md">
                        <s.icon className={`size-5 ${s.tone}`} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                    </div>
                    <Badge variant="secondary" className="mx-auto mt-4 w-fit bg-card text-muted-foreground">
                      {s.badge}
                    </Badge>
                    <CardTitle className="mt-2.5 text-xl font-bold text-forest">{s.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-3 p-5 pt-2 sm:p-6 sm:pt-2">
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{s.text}</p>
                    <p className="mt-auto pt-2 text-sm font-semibold text-brand-amber">
                      Starting from <span className="text-lg">{s.price}</span>
                    </p>
                  </CardContent>
                  <CardFooter className="justify-center p-5 pt-0 sm:p-6 sm:pt-0">
                    <Button
                      asChild
                      variant="ghost"
                      className="font-semibold text-forest hover:bg-card/70"
                      onClick={() => handleSelectService(s.interest)}
                    >
                      <a href="#contact">
                        Learn More <ArrowRight className="transition group-hover:translate-x-1" data-icon="inline-end" />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <ReportPreviewDialog onBook={scrollToContact} />
          </div>
        </section>

        {/* Age-Group Interactive Tabs */}
        <section id="stages" className="scroll-mt-20 bg-cream/60 py-14 md:py-20">
          <div className={c}>
            <SectionHeading
              eyebrow="Tailored by age"
              title="How DMIT Helps at Every Stage"
              intro="Select your current stage to see the exact insights and outcomes."
              center
            />
            <div className="mt-8 sm:mt-10">
              <AgeBenefitsTabs onSelectRecommended={handleSelectService} />
            </div>
          </div>
        </section>

        {/* Unique band */}
        <section id="about" className="scroll-mt-20 bg-forest py-14 text-primary-foreground md:py-20">
          <div className={`${c} text-center`}>
            <Reveal>
              <h2 className="text-2xl font-extrabold sm:text-3xl md:text-4xl">Because Every Child is Unique</h2>
              <p className="mx-auto mt-2.5 max-w-xl text-sm text-primary-foreground/75 sm:mt-3 sm:text-base">
                Choose the right path based on natural strengths, not trends.
              </p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {unique.map((b, i) => (
                <Reveal key={b.t} delay={i * 70} direction="scale" className="h-full">
                  <div className="group flex h-full flex-col items-center rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-brand-amber/60 sm:p-6">
                    <div className="grid size-12 place-items-center rounded-2xl border border-primary-foreground/25 text-brand-amber transition duration-300 group-hover:scale-110 sm:size-14">
                      <b.icon className="size-5 sm:size-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3.5 text-sm font-bold sm:text-base">{b.t}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75 sm:text-sm">{b.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className={`${c} scroll-mt-20 py-14 md:py-22`}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="How it works"
                title="Simple Process, Powerful Insights"
                intro="From quick scanning to clear 1-on-1 career guidance."
              />
              <Reveal className="mt-7 hidden lg:block">
                <Button asChild size="lg" className="h-12 rounded-xl bg-forest px-6 font-semibold hover:bg-brand-green">
                  <a href="#contact">
                    Book a Test Now <ArrowRight data-icon="inline-end" />
                  </a>
                </Button>
              </Reveal>
            </div>
            <ol ref={processListRef} className="relative flex flex-col gap-5 sm:gap-6">
              <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-px bg-border" />
              <span
                ref={timelineFillRef}
                aria-hidden="true"
                className="absolute bottom-6 left-5 top-6 w-0.5 -translate-x-[0.5px] origin-top scale-y-0 bg-gradient-to-b from-forest via-brand-green to-brand-amber"
              />
              {steps.map((s, i) => (
                <Reveal key={s.t} delay={i * 60} direction="right">
                  <li className="group relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-transparent p-2 transition hover:border-border hover:bg-card/60 sm:gap-5">
                    <span className="z-10 grid size-10 place-items-center rounded-full bg-forest text-sm font-bold text-primary-foreground transition-transform duration-300 group-hover:scale-110">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-forest sm:text-lg">{s.t}</h3>
                      <p className="text-xs text-muted-foreground sm:text-sm">{s.d}</p>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-brand-amber transition-transform duration-300 group-hover:scale-110 sm:size-12">
                      <s.icon className="size-4 sm:size-5" aria-hidden="true" />
                    </span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Magic UI Highlights Marquee */}
        <section aria-label="Assessment highlights" className="border-y border-border/70 bg-card/70 py-8">
          <div className="relative mx-auto max-w-6xl overflow-hidden px-4 sm:px-5">
            <Marquee pauseOnHover className="[--duration:32s]">
              {marqueeHighlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-2.5 shadow-2xs"
                >
                  <Sparkles className="size-4 shrink-0 text-brand-amber" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-forest sm:text-sm">{item.label}</p>
                    <p className="text-[11px] text-muted-foreground">{item.sub}</p>
                  </div>
                </div>
              ))}
            </Marquee>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent" />
          </div>
        </section>

        {/* Founder */}
        <section id="founder" className="scroll-mt-20 overflow-hidden bg-cream py-14 md:py-22">
          <div className={`${c} grid items-center gap-8 md:grid-cols-[2fr_3fr] md:gap-14`}>
            <Reveal direction="left" className="mx-auto w-full max-w-[260px] md:max-w-none">
              <div className="grid aspect-square place-items-center rounded-3xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 md:aspect-[4/5]">
                <img src={logo.url} alt="ISHWAR DMIT emblem" width={212} height={212} loading="lazy" className="w-1/2 rounded-full" />
              </div>
            </Reveal>
            <Reveal direction="right" delay={70}>
              <p className={eyebrow}>Meet the Founder</p>
              <h2 className="mt-2.5 text-2xl font-extrabold text-forest sm:text-3xl md:text-4xl">Hi, I'm Ishwar,</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                On a mission to help students and parents discover natural strengths through DMIT and psychometric analysis—replacing confusion with clarity and confidence.
              </p>
              <p className="mt-5 text-2xl italic text-forest" style={{ fontFamily: "cursive" }}>Ishwar</p>
              <p className="text-xs font-semibold text-muted-foreground sm:text-sm">Ishwar R. Hiran (Jain) · Founder, ISHWAR DMIT</p>
            </Reveal>
          </div>
        </section>

        {/* Schools */}
        <section id="schools" className={`${c} scroll-mt-20 py-14 md:py-22`}>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <SectionHeading
                eyebrow="Partner with us"
                title="For Schools & Institutions"
                intro="Campus assessments and seminars to guide students toward the right academic stream."
              />
              <Reveal className="mt-6">
                <Button asChild size="lg" className="h-12 rounded-xl bg-forest px-6 font-semibold hover:bg-brand-green">
                  <a
                    href={whatsappLink("Hello ISHWAR DMIT, I'd like to discuss a programme for our school/institution.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-5" /> Partner With Us
                  </a>
                </Button>
              </Reveal>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {schools.map((s, i) => (
                <Reveal key={s.t} delay={i * 60} direction="scale" className="h-full">
                  <Card className="group flex h-full items-start gap-3.5 rounded-2xl border-border bg-card p-5 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-brand-green hover:shadow-md">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-brand-green transition-transform duration-300 group-hover:scale-110">
                      <s.icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-forest">{s.t}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{s.d}</p>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 bg-card py-14 md:py-20">
          <div className={`${c} max-w-3xl`}>
            <SectionHeading eyebrow="FAQ" title="Common Questions" center />
            <Reveal className="mt-8 sm:mt-10">
              <Accordion type="single" collapsible className="rounded-3xl border border-border bg-background px-5 sm:px-6">
                {faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`f${i}`}>
                    <AccordionTrigger className="py-4 text-left text-sm font-semibold text-forest hover:no-underline sm:py-5 sm:text-base">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Bottom Cards Group 1: Grow With Us (MagicCard + consistent equal heights) */}
        <section className={`${c} pt-14 md:pt-20`}>
          <SectionHeading
            eyebrow="Opportunities"
            title="Grow With ISHWAR DMIT"
            intro="Start a counselling centre or earn by referring students and schools."
            center
          />
          <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2">
            <Reveal direction="scale" delay={40} className="h-full">
              <MagicCard
                gradientFrom="#236946"
                gradientTo="#c97a16"
                gradientColor="rgba(35, 105, 70, 0.07)"
                className="h-full rounded-3xl shadow-xs"
              >
                <div className="flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <Badge variant="secondary" className="w-fit gap-1.5 bg-cream text-brand-amber">
                      <Building2 className="size-3.5" aria-hidden="true" /> Franchise Partner
                    </Badge>
                    <h3 className="mt-4 text-xl font-extrabold text-forest sm:text-2xl">Start Your Own DMIT Centre</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Low-investment setup with report software, practical training, and school-camp support.
                    </p>
                  </div>
                  <Button asChild size="lg" className="mt-6 h-12 w-full rounded-xl bg-forest font-semibold hover:bg-brand-green sm:w-fit">
                    <Link to="/franchise">
                      Explore Franchise <ArrowRight data-icon="inline-end" />
                    </Link>
                  </Button>
                </div>
              </MagicCard>
            </Reveal>

            <Reveal direction="scale" delay={100} className="h-full">
              <MagicCard
                gradientFrom="#236946"
                gradientTo="#c97a16"
                gradientColor="rgba(35, 105, 70, 0.07)"
                className="h-full rounded-3xl shadow-xs"
              >
                <div className="flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <Badge variant="secondary" className="w-fit gap-1.5 bg-accent text-brand-green">
                      <Share2 className="size-3.5" aria-hidden="true" /> Affiliate Program
                    </Badge>
                    <h3 className="mt-4 text-xl font-extrabold text-forest sm:text-2xl">Refer & Earn Rewards</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Zero investment—connect parents, students, or schools and earn per completed test.
                    </p>
                  </div>
                  <Button asChild size="lg" className="mt-6 h-12 w-full rounded-xl bg-forest font-semibold hover:bg-brand-green sm:w-fit">
                    <Link to="/affiliate">
                      Join Affiliate Program <ArrowRight data-icon="inline-end" />
                    </Link>
                  </Button>
                </div>
              </MagicCard>
            </Reveal>
          </div>
        </section>

        {/* Bottom Cards Group 2: Contact (Equal-Height Cards) */}
        <section id="contact" className={`${c} scroll-mt-20 py-14 md:py-22`}>
          <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            <Reveal direction="scale" delay={40} className="h-full">
              <Card className="flex h-full flex-col justify-between rounded-3xl border-border bg-accent p-6 text-center shadow-sm sm:p-8 lg:text-left">
                <div>
                  <Sprout className="mx-auto size-10 text-brand-green lg:mx-0" aria-hidden="true" />
                  <h2 className="mt-4 text-2xl font-extrabold leading-tight text-forest sm:text-3xl md:text-4xl">
                    Ready to Discover Your Potential?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Share your details and our Nashik team will connect with the best assessment plan.
                  </p>
                  <div className="mt-6 flex flex-col gap-1.5 text-forest">
                    <p>
                      <a href="tel:+918208963473" className="text-base font-bold transition-colors hover:text-brand-green sm:text-lg">
                        +91 82089 63473
                      </a>
                    </p>
                    <p className="text-sm text-muted-foreground">Nashik, Maharashtra, India</p>
                  </div>
                </div>
                <Button asChild size="lg" className="mx-auto mt-7 h-12 w-full rounded-xl bg-forest font-semibold hover:bg-brand-green sm:w-fit lg:mx-0">
                  <a
                    href={whatsappLink("Hello ISHWAR DMIT, I'd like to know more.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-5" /> Chat on WhatsApp
                  </a>
                </Button>
              </Card>
            </Reveal>

            <Reveal direction="scale" delay={100} className="h-full">
              <EnquiryForm selectedInterest={selectedService} highlighted={formHighlighted} />
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
