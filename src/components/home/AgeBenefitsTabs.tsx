import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ageStages = [
  {
    id: "kids",
    label: "Kids (3–8 yrs)",
    tag: "Early Foundation",
    title: "Understand How Your Child Naturally Learns",
    summary: "Ideal for preschool & primary parents who want stress-free nurturing based on inborn temperament.",
    points: [
      "Identify Visual, Auditory, or Kinesthetic learning preference early",
      "Pick right co-curriculars (music, sports, art, logic) without trial-and-error",
      "Improve parent-child communication by understanding natural behaviour",
    ],
    recommended: "DMIT",
    recommendedLabel: "DMIT Analysis",
  },
  {
    id: "school",
    label: "School (9–14 yrs)",
    tag: "Study Habits & Focus",
    title: "Turn Effort Into Consistent Academic Confidence",
    summary: "Built for middle-school students facing growing syllabus pressure and subject distractions.",
    points: [
      "Pinpoint strong subjects and memory retention techniques",
      "Address concentration gaps with personalized study methods",
      "Build self-confidence without comparing with classmates",
    ],
    recommended: "DMIT",
    recommendedLabel: "DMIT Analysis",
  },
  {
    id: "stream",
    label: "10th & 12th (15–18 yrs)",
    tag: "Most Popular",
    title: "Choose the Right Stream & Career With Clarity",
    summary: "Combines DMIT inborn potential with Psychometric aptitude & personality for high-stakes decisions.",
    points: [
      "Objective Science vs. Commerce vs. Arts & Design clarity",
      "Align college degrees and entrance exams with true aptitude",
      "Resolve parent-student confusion through joint 1-on-1 counselling",
    ],
    recommended: "DMIT + Psychometric",
    recommendedLabel: "DMIT + Psychometric",
  },
  {
    id: "adults",
    label: "College & Adults (18+)",
    tag: "Career & Growth",
    title: "Align Higher Studies, Role Fit & Career Pivots",
    summary: "For graduates and young professionals seeking clarity on specialization, leadership, or career change.",
    points: [
      "Evaluate workplace leadership, execution vs. ideation strengths",
      "Choose MBA/PG specializations or career switches confidently",
      "Understand emotional & adversity resilience under pressure",
    ],
    recommended: "DMIT + Psychometric",
    recommendedLabel: "DMIT + Psychometric",
  },
];

export function AgeBenefitsTabs({ onSelectRecommended }: { onSelectRecommended?: (interest: string) => void }) {
  return (
    <Tabs defaultValue="stream" className="w-full">
      <div className="flex justify-center">
        <TabsList className="grid h-auto w-full max-w-2xl grid-cols-2 gap-1.5 rounded-2xl bg-card p-1.5 shadow-xs sm:grid-cols-4">
          {ageStages.map((stage) => (
            <TabsTrigger
              key={stage.id}
              value={stage.id}
              className="rounded-xl px-3 py-2.5 text-xs font-semibold text-muted-foreground data-[state=active]:bg-forest data-[state=active]:text-primary-foreground sm:text-sm"
            >
              {stage.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {ageStages.map((stage) => (
        <TabsContent key={stage.id} value={stage.id} className="mt-6">
          <Card className="mx-auto max-w-4xl rounded-3xl border-border bg-card shadow-sm">
            <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[1.2fr_0.8fr]">
              <CardHeader className="p-0">
                <Badge variant="secondary" className="w-fit bg-cream text-brand-amber">
                  {stage.tag}
                </Badge>
                <CardTitle className="mt-3 text-xl font-extrabold text-forest sm:text-2xl">
                  {stage.title}
                </CardTitle>
                <CardDescription className="mt-2 text-sm leading-relaxed sm:text-base">
                  {stage.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-4 rounded-2xl bg-background p-5">
                <ul className="flex flex-col gap-2.5 text-sm text-forest">
                  {stage.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-amber" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="mt-1 w-full rounded-xl bg-forest font-semibold hover:bg-brand-green"
                  onClick={() => onSelectRecommended?.(stage.recommended)}
                >
                  <a href="#contact">
                    Book {stage.recommendedLabel} <ArrowRight data-icon="inline-end" />
                  </a>
                </Button>
              </CardContent>
            </div>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}
