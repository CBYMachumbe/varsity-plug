import { HydrateClient } from "@/trpc/server";
import {
  School,
  Calculator,
  Search,
  GraduationCap,
  Check,
  X,
  ArrowRight,
  BookOpen,
  Target,
  Bell,
  FileText,
  Star,
  TrendingUp,
  Users,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import APSCalculatorButton from "../components/calculate-aps-button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function Home() {
  return (
    <HydrateClient>
      <main className="overflow-x-hidden">

        {/* ── Hero ── */}
        <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
          {/* subtle gradient blob */}
          <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

          <div className="container mx-auto flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between">
            {/* Text */}
            <div className="max-w-xl text-center lg:text-left">
              <Badge variant="secondary" className="mb-4 gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
                <TrendingUp className="size-3" /> Free to start
              </Badge>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
                Know exactly which{" "}
                <span className="text-primary">universities &amp; courses</span>{" "}
                you qualify for
              </h1>

              <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
                Calculate your APS score in seconds and get personalised course matches from every South African university — so you apply with confidence, not guesswork.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <APSCalculatorButton className="h-12 px-8 text-base font-semibold" size="lg" />
                <Link href="/varsities">
                  <Button variant="outline" className="h-12 gap-2 px-8 text-base font-semibold" size="lg">
                    <School className="size-5" />
                    Browse Universities
                  </Button>
                </Link>
              </div>

              {/* micro social proof */}
              <div className="mt-8 flex flex-col items-center gap-2 sm:flex-row sm:gap-6 lg:items-start lg:justify-start">
                <div className="flex -space-x-2">
                  {["bg-blue-400", "bg-green-400", "bg-purple-400", "bg-yellow-400", "bg-pink-400"].map((c, i) => (
                    <div key={i} className={`size-8 rounded-full border-2 border-background ${c}`} />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Join <span className="font-semibold text-foreground">thousands of matric learners</span> planning their future with Varsity Plug
                </p>
              </div>
            </div>

            {/* Illustration */}
            <div className="hidden w-full max-w-md lg:block xl:max-w-lg">
              <img
                className="h-auto w-full object-contain drop-shadow-xl"
                src="/images/hero.svg"
                alt="Student planning university applications"
              />
            </div>
          </div>
        </section>

        {/* ── Stats bar ── */}
        <section className="border-y bg-secondary/60 py-6 dark:bg-[#18161c]">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { value: "26+", label: "Universities" },
                { value: "500+", label: "Courses covered" },
                { value: "Free", label: "APS calculator" },
                { value: "Instant", label: "Personalised matches" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-0.5 text-center">
                  <span className="text-2xl font-extrabold text-primary sm:text-3xl">{s.value}</span>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Pain points → Solution ── */}
        <section className="px-4 py-16 sm:px-8 sm:py-24">
          <div className="container mx-auto">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-primary">The problem we solve</span>
              <h2 className="text-3xl font-extrabold sm:text-4xl">Applying to university shouldn&apos;t feel like a gamble</h2>
              <p className="mt-4 text-muted-foreground">
                Most learners apply without knowing whether their APS score actually meets entry requirements — and miss out on their first-choice courses.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Calculator,
                  title: "Instant APS calculation",
                  description: "Enter your subject marks and get your accurate APS score immediately — no spreadsheets, no maths.",
                  cta: "Calculate now",
                  href: "#aps",
                },
                {
                  icon: Target,
                  title: "See every course you qualify for",
                  description: "We match your score against real entry requirements from universities across South Africa.",
                  cta: "See courses",
                  href: "/varsities",
                },
                {
                  icon: BookOpen,
                  title: "Close the gap on dream courses",
                  description: "Not there yet? We show you exactly which subjects to improve and by how much to qualify.",
                  cta: "Learn more",
                  href: "#pricing",
                },
                {
                  icon: Bell,
                  title: "Never miss a deadline",
                  description: "Get reminders for application windows so you apply on time, every time.",
                  cta: "Get reminded",
                  href: "#pricing",
                },
                {
                  icon: FileText,
                  title: "Downloadable PDF report",
                  description: "Share your personalised university match report with parents, teachers, or a career counsellor.",
                  cta: "Upgrade",
                  href: "#pricing",
                },
                {
                  icon: Search,
                  title: "Filter by faculty &amp; location",
                  description: "Browse universities by province, faculty, or tuition language to narrow down the right fit.",
                  cta: "Explore",
                  href: "/varsities",
                },
              ].map((feature) => (
                <Card key={feature.title} className="group border transition-shadow hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/10">
                      <feature.icon className="size-5 text-primary" />
                    </div>
                    <h3 className="mb-2 text-base font-bold">{feature.title}</h3>
                    <p className="mb-4 text-sm text-muted-foreground">{feature.description}</p>
                    <Link href={feature.href} className="flex items-center gap-1 text-sm font-semibold text-primary transition-gap group-hover:gap-2">
                      {feature.cta} <ChevronRight className="size-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="bg-secondary px-4 py-16 dark:bg-[#18161c] sm:px-8 sm:py-24">
          <div className="container mx-auto">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-primary">How it works</span>
              <h2 className="text-3xl font-extrabold sm:text-4xl">Three steps to your dream varsity</h2>
            </div>

            <div className="relative grid gap-8 lg:grid-cols-3">
              {/* connector line (desktop only) */}
              <div className="absolute left-1/3 right-1/3 top-10 hidden h-px bg-primary/20 lg:block" />

              {[
                {
                  icon: Calculator,
                  step: "01",
                  title: "Enter your marks",
                  description: "Type in your subject marks for any combination. Varsity Plug calculates your APS score instantly using the official formula.",
                },
                {
                  icon: Search,
                  step: "02",
                  title: "Get personalised matches",
                  description: "We compare your score against every qualifying course — sorted by best fit, not just eligibility.",
                },
                {
                  icon: GraduationCap,
                  step: "03",
                  title: "Apply with confidence",
                  description: "Know your options, track deadlines, and download your report — then submit your applications knowing you qualify.",
                },
              ].map((step) => (
                <div key={step.step} className="relative flex flex-col items-center gap-4 text-center">
                  <div className="relative flex size-20 items-center justify-center rounded-2xl bg-primary/10 shadow">
                    <step.icon className="size-8 text-primary" />
                    <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground shadow">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="max-w-xs text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <APSCalculatorButton className="h-12 gap-2 px-8 text-base font-semibold" size="lg" />
            </div>
          </div>
        </section>

        {/* ── Testimonials ── */}
        <section className="px-4 py-16 sm:px-8 sm:py-24">
          <div className="container mx-auto">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-primary">Student stories</span>
              <h2 className="text-3xl font-extrabold sm:text-4xl">Learners who found their path</h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: "Ayanda M.",
                  institution: "Now studying at UCT",
                  quote: "I had no idea my marks could get me into a Commerce degree. Varsity Plug showed me exactly where I stood and which courses I qualified for. I applied and got in!",
                  stars: 5,
                },
                {
                  name: "Lesego K.",
                  institution: "Now studying at Wits",
                  quote: "The gap analysis was a game changer. I improved my Maths by 10% in my final year after seeing exactly what I needed for Engineering. Worth every cent.",
                  stars: 5,
                },
                {
                  name: "Priya N.",
                  institution: "Now studying at UKZN",
                  quote: "My parents and I used the PDF report to plan everything together. It made the conversation about my future so much easier. Highly recommend.",
                  stars: 5,
                },
              ].map((t) => (
                <Card key={t.name} className="border bg-card">
                  <CardContent className="p-6">
                    <div className="mb-3 flex gap-0.5">
                      {Array.from({ length: t.stars }).map((_, i) => (
                        <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">"{t.quote}"</p>
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.institution}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── Pricing ── */}
        <section id="pricing" className="bg-secondary px-4 py-16 dark:bg-[#18161c] sm:px-8 sm:py-24">
          <div className="container mx-auto">
            <div className="mx-auto mb-4 max-w-2xl text-center">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-primary">Pricing</span>
              <h2 className="text-3xl font-extrabold sm:text-4xl">Simple, honest pricing</h2>
            </div>
            <p className="mx-auto mb-14 max-w-xl text-center text-muted-foreground">
              Start for free. Upgrade once to unlock your complete picture — no monthly fees, no surprises.
            </p>

            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              {/* Free */}
              <div className="flex flex-col rounded-2xl border bg-card p-8">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Free</p>
                <p className="mb-1 text-4xl font-extrabold">R0</p>
                <p className="mb-6 text-sm text-muted-foreground">Forever free, no credit card needed</p>
                <ul className="mb-8 flex-1 space-y-3">
                  {[
                    { text: "APS score calculator", included: true },
                    { text: "Up to 3 eligible course matches", included: true },
                    { text: "University overview", included: true },
                    { text: "All eligible course matches", included: false },
                    { text: "Gap analysis for not-yet-eligible courses", included: false },
                    { text: "Fit score for every course", included: false },
                    { text: "Application deadline reminders", included: false },
                    { text: "Downloadable PDF report", included: false },
                  ].map((item) => (
                    <li key={item.text} className="flex items-start gap-3 text-sm">
                      {item.included
                        ? <Check className="mt-0.5 size-4 shrink-0 text-green-500" />
                        : <X className="mt-0.5 size-4 shrink-0 text-muted-foreground/40" />}
                      <span className={item.included ? "" : "text-muted-foreground"}>{item.text}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/authentication/register">
                  <Button variant="outline" className="w-full" size="lg">Get started free</Button>
                </Link>
              </div>

              {/* Premium */}
              <div className="relative flex flex-col rounded-2xl border-2 border-primary bg-card p-8">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <Badge className="px-3 py-1 text-xs font-bold uppercase tracking-wider">Most popular</Badge>
                </div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">Premium</p>
                <div className="mb-1 flex items-end gap-1.5">
                  <p className="text-4xl font-extrabold">R{process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR}</p>
                  <span className="mb-1 text-sm text-muted-foreground">/ once off</span>
                </div>
                <p className="mb-6 text-sm text-muted-foreground">One payment, full access for your entire matric year</p>
                <ul className="mb-8 flex-1 space-y-3">
                  {[
                    "APS score calculator",
                    "All eligible course matches",
                    "Gap analysis for not-yet-eligible courses",
                    "Fit score for every course",
                    "University overview",
                    "Application deadline reminders",
                    "Downloadable PDF report",
                  ].map((text) => (
                    <li key={text} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-green-500" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/authentication/register">
                  <Button className="w-full gap-2" size="lg">
                    Get Premium — R{process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR}
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="px-4 py-16 sm:px-8 sm:py-24">
          <div className="container mx-auto">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-primary">FAQ</span>
              <h2 className="text-3xl font-extrabold sm:text-4xl">Questions learners ask</h2>
            </div>
            <Accordion type="single" collapsible className="mx-auto w-full max-w-3xl">
              {[
                {
                  question: "What is an APS score and why does it matter?",
                  answer:
                    "APS stands for Admission Point Score — the number universities use to decide if you qualify for a specific course. It's calculated from your best subject marks (usually 6 subjects). Getting your APS right is the first step to knowing which universities and courses are open to you.",
                },
                {
                  question: "Which universities and courses does Varsity Plug cover?",
                  answer:
                    "We cover all 26 South African public universities and hundreds of undergraduate courses, including Medicine, Law, Engineering, Commerce, Education, and more. Our entry requirements are updated regularly to reflect the latest admission criteria.",
                },
                {
                  question: "How accurate are the course match results?",
                  answer:
                    "Our data is sourced directly from university prospectuses and updated each application cycle. That said, requirements can shift — we always recommend confirming with the institution before submitting your application.",
                },
                {
                  question: "What is the gap analysis feature?",
                  answer:
                    "The gap analysis (Premium) shows you courses you don't yet qualify for and tells you exactly which subject marks you'd need to improve — and by how much — to meet the entry requirements. It's a roadmap to get into your dream course.",
                },
                {
                  question: "Is my data safe?",
                  answer:
                    "Yes. Your subject marks and personal details are only used to generate your recommendations. We never sell your data to third parties. You can delete your account at any time.",
                },
                {
                  question: "I'm in Grade 11 — can I still use Varsity Plug?",
                  answer:
                    "Absolutely. Entering your predicted marks gives you a planning head start. You can update your marks as results come in and adjust your course shortlist throughout the year.",
                },
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="relative overflow-hidden bg-primary px-4 py-16 sm:px-8 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 to-transparent" />
          <div className="container relative mx-auto text-center">
            <Users className="mx-auto mb-4 size-10 text-primary-foreground/70" />
            <h2 className="mb-4 text-3xl font-extrabold text-primary-foreground sm:text-4xl md:text-5xl">
              Your future starts with one calculation
            </h2>
            <p className="mx-auto mb-10 max-w-xl text-lg text-primary-foreground/80">
              Free to start. Takes 60 seconds. Thousands of learners already know their APS — do you?
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <APSCalculatorButton
                className="h-12 gap-2 bg-white px-8 text-base font-bold text-primary hover:bg-white/90"
                size="lg"
              />
              <Link href="/authentication/register">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 gap-2 border-white/50 bg-transparent px-8 text-base font-semibold text-primary-foreground hover:bg-white/10"
                >
                  Create free account <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </HydrateClient>
  );
}
