import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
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
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid phone number"),
  interest: z.string().min(1, "Choose a service"),
  message: z.string().trim().max(500, "Keep it under 500 characters").optional(),
});
type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const INTEREST_OPTIONS = [
  "DMIT",
  "Psychometric Assessment",
  "DMIT + Psychometric",
  "Counselling & Guidance",
  "School / Institution programme",
];

export function EnquiryForm({
  selectedInterest,
  highlighted = false,
}: {
  selectedInterest?: string | undefined;
  highlighted?: boolean | undefined;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [interest, setInterest] = useState(selectedInterest ?? "");

  useEffect(() => {
    if (selectedInterest) setInterest(selectedInterest);
  }, [selectedInterest]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      interest,
      message: String(formData.get("message") ?? ""),
    };
    const r = schema.safeParse(payload);
    if (!r.success) {
      const errs: Errors = {};
      for (const i of r.error.issues) errs[i.path[0] as keyof Errors] ??= i.message;
      setErrors(errs);
      toast.error("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    const d = r.data;
    const text = `Hello ISHWAR DMIT, I'd like to enquire.\nName: ${d.name}\nPhone: ${d.phone}\nInterested in: ${d.interest}${d.message ? `\nMessage: ${d.message}` : ""}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
    toast.success("WhatsApp opened with your enquiry details!");
  }

  const err = (k: keyof Errors) =>
    errors[k] && (
      <p id={`${k}-err`} role="alert" className="text-xs font-medium text-destructive">
        {errors[k]}
      </p>
    );

  return (
    <Card
      className={`flex h-full flex-col justify-between rounded-3xl border-border bg-card shadow-sm transition duration-500 ${
        highlighted ? "ring-2 ring-brand-green ring-offset-2 ring-offset-background" : ""
      }`}
    >
      <CardHeader className="p-6 pb-4 sm:p-8 sm:pb-4">
        <CardTitle className="text-xl font-bold text-forest sm:text-2xl">Book Your Session</CardTitle>
        <CardDescription>Share your details and connect directly on WhatsApp.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 p-6 pt-0 sm:p-8 sm:pt-0">
        <form onSubmit={onSubmit} noValidate className="flex h-full flex-col justify-between gap-4 text-left">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name" className="font-semibold text-forest">
                Parent / student name
              </Label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="e.g. Rajesh Sharma"
                className="h-11 rounded-xl bg-background"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-err" : undefined}
              />
              {err("name")}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone" className="font-semibold text-forest">
                Phone number
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98XXXXXXXX"
                className="h-11 rounded-xl bg-background"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-err" : undefined}
              />
              {err("phone")}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="interest-trigger" className="font-semibold text-forest">
                Interested in
              </Label>
              <Select value={interest} onValueChange={setInterest}>
                <SelectTrigger
                  id="interest-trigger"
                  className="h-11 rounded-xl bg-background"
                  aria-invalid={!!errors.interest}
                  aria-describedby={errors.interest ? "interest-err" : undefined}
                >
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {INTEREST_OPTIONS.map((opt) => (
                      <SelectItem key={opt} value={opt}>
                        {opt}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              {err("interest")}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="message" className="font-semibold text-forest">
                Message <span className="font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={3}
                placeholder="Child's age / class or preferred time..."
                className="rounded-xl bg-background"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-err" : undefined}
              />
              {err("message")}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <Button type="submit" size="lg" className="h-12 w-full rounded-xl bg-forest text-base font-semibold hover:bg-brand-green">
              <WhatsAppIcon className="size-5" />
              Send enquiry on WhatsApp
            </Button>
            {sent && (
              <p role="status" className="text-center text-sm text-accent-foreground">
                Thanks! WhatsApp opened with your details — just press send.
              </p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
