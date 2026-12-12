import { Brain, Compass, Eye, FileText, Gauge, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const reportModules = [
  {
    icon: Brain,
    title: "Brain Dominance & 5 Lobes",
    badge: "Neuro-Mapping",
    text: "Left vs. right hemisphere balance plus Prefrontal, Frontal, Parietal, Temporal & Occipital potential.",
  },
  {
    icon: Eye,
    title: "VAK Learning Style Split",
    badge: "Study Method",
    text: "Exact percentage of Visual, Auditory, and Kinesthetic retention so study habits match how your child learns fastest.",
  },
  {
    icon: Layers,
    title: "8 Multiple Intelligences",
    badge: "Howard Gardner",
    text: "Ranked profile across Logical, Linguistic, Spatial, Musical, Bodily-Kinesthetic, Interpersonal, Intrapersonal & Naturalistic.",
  },
  {
    icon: Gauge,
    title: "5 Core Quotients (IQ · EQ · AQ · CQ · SQ)",
    badge: "Whole-Child",
    text: "Balances cognitive sharpness with emotional resilience, creativity, adversity handling, and social intelligence.",
  },
  {
    icon: Compass,
    title: "Stream & Career Roadmap",
    badge: "Action Plan",
    text: "Clear subject stream guidance (Science, Commerce, Arts) and career clusters discussed 1-on-1 with parents.",
  },
];

export function ReportPreviewDialog({ onBook }: { onBook?: () => void }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="rounded-xl border-forest/25 bg-card font-semibold text-forest hover:border-forest hover:bg-accent">
          <FileText data-icon="inline-start" />
          Preview What's Inside the Report
        </Button>
      </DialogTrigger>
      <DialogContent data-lenis-prevent className="max-h-[85svh] max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8">
        <DialogHeader className="text-left">
          <Badge variant="secondary" className="w-fit bg-cream text-brand-amber">
            Sample Report Overview
          </Badge>
          <DialogTitle className="mt-2 text-2xl font-extrabold text-forest">
            What You Receive in Your DMIT & Career Report
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed sm:text-base">
            Every assessment includes a comprehensive, parent-friendly profile followed by a 1-on-1 counselling session in Nashik or online.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 py-2">
          {reportModules.map((m) => (
            <div key={m.title} className="flex items-start gap-3.5 rounded-2xl border border-border bg-background p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-brand-green">
                <m.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-forest sm:text-base">{m.title}</h3>
                  <Badge variant="outline" className="text-[11px] font-medium text-muted-foreground">
                    {m.badge}
                  </Badge>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{m.text}</p>
              </div>
            </div>
          ))}
        </div>

        <DialogFooter className="gap-2 pt-2 sm:justify-between">
          <DialogClose asChild>
            <Button variant="ghost" className="rounded-xl">
              Close
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              asChild
              size="lg"
              className="rounded-xl bg-forest font-semibold hover:bg-brand-green"
              onClick={onBook}
            >
              <a href="#contact">Book Your Assessment</a>
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
