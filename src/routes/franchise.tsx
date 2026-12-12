import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { ArrowRight, Award, Building2, Check, FileSpreadsheet, GraduationCap, Headphones, Laptop, MapPin, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { Reveal, SectionHeading } from "@/components/home/Reveal";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/franchise")({
  head: () => ({
    meta: [
      { title: "DMIT Franchise & Business Partner Program | ISHWAR DMIT" },
      { name: "description", content: "Start your own DMIT & career counselling centre with ISHWAR DMIT. Low investment, software & scanner guidance, training, and marketing support across India." },
      { property: "og:title", content: "Partner with ISHWAR DMIT — Start a Career Guidance Centre" },
      { property: "og:description", content: "Low-investment DMIT & psychometric franchise opportunity with complete training, report software support, and territory growth." },
    ],
  }),
  component: FranchisePage,
});

const highlights = [
  { icon: TrendingUp, title: "Low Investment, High Margin", text: "Start from home, an existing coaching class, or a dedicated studio with lean setup cost." },
  { icon: Laptop, title: "Report Software & Portal", text: "Fast fingerprint analysis workflow with comprehensive, easy-to-explain DMIT & psychometric reports." },
  { icon: GraduationCap, title: "Full Counsellor Training", text: "Practical training on fingerprint scanning, report interpretation, and parent/student counselling." },
  { icon: MapPin, title: "City & School Expansion", text: "Run individual assessments plus bulk DMIT camps for schools, colleges, and tuition institutes." },
];

const inclusions = [
  "Biometric fingerprint scanner setup guidance & onboarding",
  "Certified training on DMIT & psychometric interpretation",
  "Branded digital marketing creatives, brochures & pitch deck",
  "Dedicated WhatsApp & analyst support for complex reports",
  "School camp proposal templates to pitch local principals",
  "Zero recurring royalty options on basic partner plans",
];

const models = [
  {
    name: "Associate Partner",
    badge: "Best for Teachers & Tutors",
    desc: "Ideal for individual educators, home tutors, and counsellors starting part-time.",
    points: ["Low one-time onboarding", "Pay-per-report flexibility", "Online counselling training", "Digital marketing kit"],
  },
  {
    name: "Authorized Centre",
    badge: "Most Popular",
    desc: "Built for coaching institutes, career centres, and edupreneurs building a full city presence.",
    points: ["Priority area exclusivity support", "School & college camp toolkit", "Discounted bulk report credits", "Dedicated mentor support"],
  },
  {
    name: "Master / District Partner",
    badge: "For B2B Expansion",
    desc: "Lead a district or region by onboarding schools, sub-partners, and workshops.",
    points: ["District-level partner network", "Highest report margin slabs", "Co-branded workshop support", "Direct founder strategy calls"],
  },
];

const franchiseSteps = [
  { t: "Enquire & Discovery Call", d: "Discuss your city, background, and preferred partnership tier on a quick call." },
  { t: "Onboarding & Kit Setup", d: "Receive software access, scanner compatibility guidance, and marketing templates." },
  { t: "Training & Certification", d: "Complete hands-on training to scan fingerprints and counsel parents confidently." },
  { t: "Launch & First Camps", d: "Start taking bookings locally and pitching nearby schools with our support." },
];

const faqs = [
  { q: "Do I need a psychology degree to start an ISHWAR DMIT franchise?", a: "No prior degree is mandatory. Teachers, coaching owners, HR professionals, and passionate educators can join—we provide complete practical training on DMIT report interpretation and counselling etiquette." },
  { q: "How much space or office setup is required?", a: "You can begin from a home office, an existing tuition centre, or a dedicated cabin with a laptop and a compatible fingerprint scanner." },
  { q: "How long does it take to launch after registering?", a: "Most partners complete onboarding and training within 5–7 days and start taking student assessments right away." },
  { q: "Can I also conduct school and college workshops?", a: "Yes. School camps and parent seminars are one of the fastest ways for our partners to scale. We provide ready presentation decks and camp workflows." },
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid WhatsApp number"),
  city: z.string().trim().max(80).optional(),
  plan: z.string().min(1),
});
type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const c = "mx-auto max-w-6xl px-4 sm:px-5";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.16em] text-brand-amber sm:text-sm";

function FranchisePage() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState("Authorized Centre");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const r = schema.safeParse({ name, phone, city, plan });
    if (!r.success) {
      const errs: Errors = {};
      for (const i of r.error.issues) errs[i.path[0] as keyof Errors] ??= i.message;
      setErrors(errs);
      toast.error("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    const d = r.data;
    const msg = `Hello ISHWAR DMIT, I'm interested in the Franchise Partnership.\nName: ${d.name}\nCity: ${d.city || "Not specified"}\nPhone: ${d.phone}\nInterested Model: ${d.plan}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
    toast.success("WhatsApp opened with your franchise enquiry!");
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-cream/70 to-background py-14 md:py-20">
          <div className={`${c} grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]`}>
            <div>
              <p className={eyebrow}>Franchise & Business Opportunity</p>
              <h1 className="mt-3 text-3xl font-extrabold leading-[1.1] text-foreground sm:text-5xl">
                Start Your Own <span className="text-brand-green">DMIT & Career Guidance</span> Centre
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Partner with ISHWAR DMIT to build a meaningful, high-trust education business in your city—backed by software support, practical counsellor training, and ready school-camp blueprints.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 rounded-xl bg-forest px-6 font-semibold hover:bg-brand-green">
                  <a href="#franchise-apply">
                    Request Franchise Deck <ArrowRight data-icon="inline-end" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 rounded-xl border-border bg-card px-6 font-semibold text-forest hover:border-forest">
                  <a
                    href={whatsappLink("Hello ISHWAR DMIT, please share franchise investment & training details.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-5 text-[#16A34A]" /> Chat on WhatsApp
                  </a>
                </Button>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-forest">
                {["Low setup investment", "Complete training included", "Pan-India support"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="size-4 text-brand-amber" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <Card className="rounded-3xl border-border bg-card p-7 shadow-xl shadow-forest/5 sm:p-8">
              <div className="flex items-center gap-3 text-forest">
                <span className="grid size-11 place-items-center rounded-xl bg-accent text-brand-green">
                  <Building2 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-amber">Who Can Partner?</p>
                  <h2 className="text-lg font-bold">Ideal Partner Profiles</h2>
                </div>
              </div>
              <ul className="mt-6 flex flex-col gap-3.5 text-sm text-muted-foreground">
                {[
                  "Coaching classes, tuition teachers & school educators",
                  "Career counsellors, life coaches & psychologists",
                  "Preschool owners & activity centre founders",
                  "Edupreneurs seeking a meaningful, flexible business",
                ].map((who) => (
                  <li key={who} className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{who}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {/* Why Partner */}
        <section className={`${c} py-16 md:py-24`}>
          <SectionHeading
            eyebrow="Why ISHWAR DMIT"
            title="Everything You Need to Launch Confidently"
            intro="We focus on practical training, ethical counselling, and sustainable local growth rather than selling software and disappearing."
            center
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 65} direction="scale" className="h-full">
                <Card className="h-full rounded-3xl border-border bg-card p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-brand-green hover:shadow-lg hover:shadow-forest/5 sm:p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent text-brand-green">
                    <h.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-forest">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Models */}
        <section className="bg-forest py-16 text-primary-foreground md:py-24">
          <div className={c}>
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className={eyebrow}>Partnership Tiers</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Flexible Franchise Models</h2>
              <p className="mt-4 text-primary-foreground/75">Choose the scale that matches your current reach and goals.</p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {models.map((m, i) => (
                <Reveal key={m.name} delay={i * 75} direction="scale" className="h-full">
                  <article className="flex h-full flex-col rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 backdrop-blur sm:p-7">
                    <Badge variant="secondary" className="w-fit bg-brand-amber/20 text-brand-amber">
                      {m.badge}
                    </Badge>
                    <h3 className="mt-4 text-2xl font-bold">{m.name}</h3>
                    <p className="mt-2 text-sm text-primary-foreground/75">{m.desc}</p>
                    <ul className="mt-6 flex flex-col gap-2.5 text-sm">
                      {m.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <Check className="size-4 shrink-0 text-brand-amber" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#franchise-apply"
                      onClick={() => setPlan(m.name)}
                      className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-brand-amber hover:underline"
                    >
                      Get {m.name} Pricing <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Inclusions & Onboarding */}
        <section className={`${c} py-16 md:py-24`}>
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal direction="left">
              <p className={eyebrow}>Support & Kit</p>
              <h2 className="mt-3 text-3xl font-extrabold text-forest">What's Included in Partner Support</h2>
              <ul className="mt-6 flex flex-col gap-3.5">
                {inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm font-medium text-forest">
                    <Award className="mt-0.5 size-5 shrink-0 text-brand-amber" aria-hidden="true" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal direction="right" delay={70}>
              <p className={eyebrow}>4-Step Launch</p>
              <h2 className="mt-3 text-3xl font-extrabold text-forest">How You Get Started</h2>
              <ol className="mt-6 flex flex-col gap-5">
                {franchiseSteps.map((s, i) => (
                  <li key={s.t} className="flex items-start gap-4 rounded-2xl bg-cream p-5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-bold text-forest">{s.t}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-card py-16 md:py-20">
          <div className={`${c} max-w-3xl`}>
            <SectionHeading eyebrow="Franchise FAQ" title="Common Partner Questions" center />
            <Reveal className="mt-10">
              <Accordion type="single" collapsible className="rounded-3xl border border-border bg-background px-6">
                {faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`ff${i}`}>
                    <AccordionTrigger className="py-5 text-left text-base font-semibold text-forest hover:no-underline">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Apply */}
        <section id="franchise-apply" className={`${c} scroll-mt-20 py-16 md:py-24`}>
          <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
            <Reveal direction="scale" delay={40} className="h-full">
              <Card className="flex h-full flex-col justify-between rounded-3xl border-border bg-accent p-6 shadow-sm sm:p-8">
                <div>
                  <Users className="size-10 text-brand-green" aria-hidden="true" />
                  <h2 className="mt-4 text-2xl font-extrabold text-forest sm:text-3xl">Request Franchise Details</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Share your city and model—get investment details, sample reports, and training dates on WhatsApp.
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-2 text-sm text-forest">
                  <p className="flex items-center gap-2 font-semibold">
                    <Headphones className="size-4 text-brand-green" aria-hidden="true" />
                    <a href="tel:+918208963473" className="hover:text-brand-green">+91 82089 63473</a>
                  </p>
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <FileSpreadsheet className="size-4 text-brand-green" aria-hidden="true" />
                    Nashik HQ · Serving Partners Across India
                  </p>
                </div>
              </Card>
            </Reveal>

            <Reveal direction="scale" delay={100} className="h-full">
              <Card className="flex h-full flex-col justify-between rounded-3xl border-border bg-card shadow-sm">
                <CardHeader className="p-6 pb-4 sm:p-8 sm:pb-4">
                  <CardTitle className="text-xl font-bold text-forest">Partner Application</CardTitle>
                  <CardDescription>Instant brochure & fee breakdown via WhatsApp.</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 p-6 pt-0 sm:p-8 sm:pt-0">
                  <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between gap-4">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="fr-name" className="font-semibold text-forest">Your Name</Label>
                        <Input
                          id="fr-name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="h-11 rounded-xl bg-background"
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && <p role="alert" className="text-xs font-medium text-destructive">{errors.name}</p>}
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <Label htmlFor="fr-phone" className="font-semibold text-forest">WhatsApp Number</Label>
                          <Input
                            id="fr-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98XXXXXXXX"
                            className="h-11 rounded-xl bg-background"
                            aria-invalid={!!errors.phone}
                          />
                          {errors.phone && <p role="alert" className="text-xs font-medium text-destructive">{errors.phone}</p>}
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <Label htmlFor="fr-city" className="font-semibold text-forest">City & State</Label>
                          <Input
                            id="fr-city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="e.g. Pune, Maharashtra"
                            className="h-11 rounded-xl bg-background"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="fr-plan-trigger" className="font-semibold text-forest">Preferred Model</Label>
                        <Select value={plan} onValueChange={setPlan}>
                          <SelectTrigger id="fr-plan-trigger" className="h-11 rounded-xl bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="Associate Partner">Associate Partner</SelectItem>
                              <SelectItem value="Authorized Centre">Authorized Centre</SelectItem>
                              <SelectItem value="Master / District Partner">Master / District Partner</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button type="submit" size="lg" className="h-12 w-full rounded-xl bg-forest text-base font-semibold hover:bg-brand-green">
                      <WhatsAppIcon className="size-5" />
                      Get Franchise Brochure on WhatsApp
                    </Button>
                    {sent && <p role="status" className="text-center text-sm text-accent-foreground">WhatsApp opened with your franchise enquiry!</p>}
                  </form>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
