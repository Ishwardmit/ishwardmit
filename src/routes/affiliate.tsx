import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { ArrowRight, BadgeIndianRupee, Check, Handshake, Megaphone, Share2, ShieldCheck, Sparkles, Users } from "lucide-react";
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

export const Route = createFileRoute("/affiliate")({
  head: () => ({
    meta: [
      { title: "Affiliate & Referral Partner Program | ISHWAR DMIT" },
      { name: "description", content: "Join the ISHWAR DMIT Affiliate Program. Zero investment—refer students, parents, or schools for DMIT & psychometric testing and earn per booking." },
      { property: "og:title", content: "Earn as an ISHWAR DMIT Affiliate Partner" },
      { property: "og:description", content: "Zero-investment referral program for teachers, parents, and creators. Connect students to scientific career guidance and earn rewards." },
    ],
  }),
  component: AffiliatePage,
});

const whoCanJoin = [
  { icon: Users, title: "Teachers & Tuition Tutors", text: "Recommend scientific stream & career guidance to students and parents who already trust you." },
  { icon: Handshake, title: "Parents & Homemakers", text: "Share your child's experience within parent groups, housing societies, and school communities." },
  { icon: Megaphone, title: "Creators & Education Voices", text: "Promote meaningful student guidance on Instagram, YouTube, or WhatsApp communities." },
  { icon: Sparkles, title: "College Ambassadors & Coaches", text: "Connect school principals, coaching institutes, or college peers looking for career clarity." },
];

const steps = [
  { n: "01", title: "Register Free on WhatsApp", desc: "Share your name, city, and background. Receive your unique referral ID and intro kit at zero cost." },
  { n: "02", title: "Refer Parents, Students or Schools", desc: "Share our assessment link or introduce interested parents/schools directly to our team." },
  { n: "03", title: "We Handle Testing & Counselling", desc: "Our team conducts the fingerprint scan, psychometric test, and 1-on-1 counselling session." },
  { n: "04", title: "Receive Transparent Payouts", desc: "Earn a confirmed commission per completed assessment or school camp directly via UPI/Bank." },
];

const tiers = [
  {
    title: "Individual Student Referral",
    tag: "Per Completed Test",
    highlight: "DMIT / Psychometric / Combo",
    details: [
      "Zero joining fee & zero monthly targets",
      "Works for both offline (Nashik) & online counselling",
      "Ready-to-share WhatsApp flyers & scripts",
    ],
    bg: "bg-cream",
  },
  {
    title: "Group / Tuition Batch",
    tag: "5+ Students",
    highlight: "Higher Slab Commission",
    details: [
      "Bonus payout slab when referring 5+ students together",
      "On-campus/tuition batch scanning support in Nashik",
      "Free parent orientation mini-session",
    ],
    bg: "bg-accent",
  },
  {
    title: "School & College Tie-Up",
    tag: "Institution Lead",
    highlight: "Volume Referral Rewards",
    details: [
      "Connect us with school principals or management",
      "Dedicated presentation & demo handled by our team",
      "Substantial institutional referral payout on confirmation",
    ],
    bg: "bg-cream",
  },
];

const faqs = [
  { q: "Is there any registration fee to become an affiliate?", a: "No. Joining the ISHWAR DMIT Affiliate Program is 100% free with zero investment or equipment needed." },
  { q: "Do I have to do the fingerprint scanning or counselling myself?", a: "Not at all. Your role is simply to introduce and refer interested parents, students, or schools. Our certified team handles the assessment, report, and guidance." },
  { q: "When and how do affiliate payouts happen?", a: "Once a referred student completes their assessment booking, commissions are settled directly via UPI or bank transfer on a transparent weekly/bi-weekly cycle." },
  { q: "Can I upgrade from Affiliate to a full Franchise later?", a: "Yes! Many associates start by referring a few families and later upgrade to an Authorized Franchise Centre once they see strong local demand." },
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid WhatsApp number"),
  city: z.string().trim().max(80).optional(),
  role: z.string().min(1),
});
type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const c = "mx-auto max-w-6xl px-4 sm:px-5";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.16em] text-brand-amber sm:text-sm";

function AffiliatePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [role, setRole] = useState("Teacher / Tutor");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const r = schema.safeParse({ name, phone, city, role });
    if (!r.success) {
      const errs: Errors = {};
      for (const i of r.error.issues) errs[i.path[0] as keyof Errors] ??= i.message;
      setErrors(errs);
      toast.error("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    const d = r.data;
    const msg = `Hello ISHWAR DMIT, I want to join the Affiliate Partner Program.\nName: ${d.name}\nPhone: ${d.phone}\nCity: ${d.city || "Not specified"}\nProfile: ${d.role}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
    toast.success("WhatsApp opened with your affiliate registration!");
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-accent/70 to-background py-14 md:py-20">
          <div className={`${c} grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]`}>
            <div>
              <p className={eyebrow}>Zero-Investment Affiliate Program</p>
              <h1 className="mt-3 text-3xl font-extrabold leading-[1.1] text-foreground sm:text-5xl">
                Refer Students & Parents, <span className="text-brand-green">Earn With Purpose</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Help families make confident career and learning decisions with DMIT & psychometric guidance—and earn assured referral rewards on every completed booking, with zero setup cost.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 rounded-xl bg-forest px-6 font-semibold hover:bg-brand-green">
                  <a href="#affiliate-join">
                    Join Free Now <ArrowRight data-icon="inline-end" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 rounded-xl border-border bg-card px-6 font-semibold text-forest hover:border-forest">
                  <a
                    href={whatsappLink("Hello ISHWAR DMIT, please share affiliate commission details & referral link.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-5 text-[#16A34A]" /> Ask on WhatsApp
                  </a>
                </Button>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-forest">
                {["₹0 Joining Fee", "We handle scanning & counselling", "Direct UPI / Bank payouts"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="size-4 text-brand-amber" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <Card className="rounded-3xl border-border bg-card p-7 shadow-xl shadow-forest/5 sm:p-8">
              <div className="flex items-center gap-3 text-forest">
                <span className="grid size-11 place-items-center rounded-xl bg-cream text-brand-amber">
                  <BadgeIndianRupee className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-amber">Simple & Transparent</p>
                  <h2 className="text-lg font-bold">Why Affiliates Love Working With Us</h2>
                </div>
              </div>
              <ul className="mt-6 flex flex-col gap-3.5 text-sm text-muted-foreground">
                {[
                  "High-value ethical service that genuinely helps children",
                  "Ready WhatsApp status images, reels & brochure messages",
                  "Earn from individual students, batches, or school tie-ups",
                  "Zero technical setup or counselling workload on your side",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {/* Who Can Join */}
        <section className={`${c} py-16 md:py-24`}>
          <SectionHeading
            eyebrow="Who Is It For?"
            title="Built for Connectors & Educators"
            intro="Anyone who regularly interacts with parents, students, or schools can start earning in minutes."
            center
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whoCanJoin.map((w, i) => (
              <Reveal key={w.title} delay={i * 65} direction="scale" className="h-full">
                <Card className="h-full rounded-3xl border-border bg-card p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-brand-green hover:shadow-lg hover:shadow-forest/5 sm:p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent text-brand-green">
                    <w.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-forest">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-forest py-16 text-primary-foreground md:py-24">
          <div className={c}>
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className={eyebrow}>How It Works</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">4 Simple Steps to Earn</h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 65} direction="scale" className="h-full">
                  <div className="h-full rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-6">
                    <span className="text-2xl font-extrabold text-brand-amber">{s.n}</span>
                    <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Reward Tiers */}
        <section className={`${c} py-16 md:py-24`}>
          <SectionHeading
            eyebrow="Earning Categories"
            title="Multiple Ways to Earn"
            intro="Refer single families or introduce entire classrooms and schools—commission grows with scale."
            center
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal key={t.title} delay={i * 75} direction="scale" className="h-full">
                <Card className={`flex h-full flex-col rounded-3xl border-border/80 ${t.bg} p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8`}>
                  <Badge variant="secondary" className="w-fit bg-card text-brand-amber shadow-2xs">
                    {t.tag}
                  </Badge>
                  <h3 className="mt-4 text-xl font-bold text-forest">{t.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-green">{t.highlight}</p>
                  <ul className="mt-5 flex flex-col gap-2.5 text-sm text-muted-foreground">
                    {t.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand-amber" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#affiliate-join" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-forest hover:underline">
                    Get Commission Slab <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-card py-16 md:py-20">
          <div className={`${c} max-w-3xl`}>
            <SectionHeading eyebrow="Affiliate FAQ" title="Frequently Asked Questions" center />
            <Reveal className="mt-10">
              <Accordion type="single" collapsible className="rounded-3xl border border-border bg-background px-6">
                {faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`af${i}`}>
                    <AccordionTrigger className="py-5 text-left text-base font-semibold text-forest hover:no-underline">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Join Form */}
        <section id="affiliate-join" className={`${c} scroll-mt-20 py-16 md:py-24`}>
          <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
            <Reveal direction="scale" delay={40} className="h-full">
              <Card className="flex h-full flex-col justify-between rounded-3xl border-border bg-cream p-6 shadow-sm sm:p-8">
                <div>
                  <Share2 className="size-10 text-brand-amber" aria-hidden="true" />
                  <h2 className="mt-4 text-2xl font-extrabold text-forest sm:text-3xl">Activate Your Affiliate ID</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Sign up in 30 seconds to get shareable creatives, your referral code, and payout slabs on WhatsApp.
                  </p>
                </div>
                <p className="mt-6 text-sm font-semibold text-forest">
                  Direct Helpline: <a href="tel:+918208963473" className="hover:text-brand-green">+91 82089 63473</a>
                </p>
              </Card>
            </Reveal>

            <Reveal direction="scale" delay={100} className="h-full">
              <Card className="flex h-full flex-col justify-between rounded-3xl border-border bg-card shadow-sm">
                <CardHeader className="p-6 pb-4 sm:p-8 sm:pb-4">
                  <CardTitle className="text-xl font-bold text-forest">Affiliate Registration</CardTitle>
                  <CardDescription>Zero joining fee · instant WhatsApp onboarding.</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 p-6 pt-0 sm:p-8 sm:pt-0">
                  <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between gap-4">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="af-name" className="font-semibold text-forest">Full Name</Label>
                        <Input
                          id="af-name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="h-11 rounded-xl bg-background"
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && <p role="alert" className="text-xs font-medium text-destructive">{errors.name}</p>}
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <Label htmlFor="af-phone" className="font-semibold text-forest">WhatsApp Number</Label>
                          <Input
                            id="af-phone"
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
                          <Label htmlFor="af-city" className="font-semibold text-forest">City</Label>
                          <Input
                            id="af-city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="e.g. Nashik"
                            className="h-11 rounded-xl bg-background"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="af-role-trigger" className="font-semibold text-forest">Your Background</Label>
                        <Select value={role} onValueChange={setRole}>
                          <SelectTrigger id="af-role-trigger" className="h-11 rounded-xl bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="Teacher / Tutor">Teacher / Tutor</SelectItem>
                              <SelectItem value="Parent / Community Connector">Parent / Community Connector</SelectItem>
                              <SelectItem value="Content Creator / Influencer">Content Creator / Influencer</SelectItem>
                              <SelectItem value="School / College Representative">School / College Representative</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button type="submit" size="lg" className="h-12 w-full rounded-xl bg-forest text-base font-semibold hover:bg-brand-green">
                      <WhatsAppIcon className="size-5" />
                      Join Affiliate Program on WhatsApp
                    </Button>
                    {sent && <p role="status" className="text-center text-sm text-accent-foreground">WhatsApp opened with your affiliate registration details!</p>}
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
