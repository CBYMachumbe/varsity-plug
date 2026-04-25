import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BookOpen,
  Calculator,
  HelpCircle,
  Lock,
  Mail,
  MessageCircle,
  Receipt,
  School,
  Sparkles,
  UserCog,
} from "lucide-react";

const faqs = {
  gettingStarted: [
    {
      q: "What is Varsity Plug?",
      a: "Varsity Plug is a free platform built for South African matric students. It helps you calculate your Admission Point Score (APS), discover university courses you qualify for, and plan your higher education journey — all in one place.",
    },
    {
      q: "Do I need an account to use Varsity Plug?",
      a: "You can browse the platform without an account, but you'll need to sign up to save your subjects, see personalised course matches, and access premium features. Registration is free and takes less than a minute.",
    },
    {
      q: "How do I get started after signing up?",
      a: "After you register, complete the onboarding steps: set your preferences (interests, career goals, and preferred cities), then head to the APS Calculator to enter your subject marks. Once your marks are saved, the platform will match you to courses you qualify for.",
    },
    {
      q: "Is Varsity Plug free?",
      a: "Yes — the core features are completely free. You can calculate your APS, browse all 26 South African universities, and see up to 3 course matches at no cost. A Premium plan unlocks unlimited matches, gap analysis, PDF reports, fit scores, and deadline reminders.",
    },
  ],
  apsCalculator: [
    {
      q: "What is an APS (Admission Point Score)?",
      a: "Your APS is a numerical score calculated from your final matric subject marks. Most South African universities use APS as one of the key entry requirements for their courses. Different subjects and mark ranges earn different APS points.",
    },
    {
      q: "How does the APS calculator work?",
      a: "Enter the percentage mark you achieved (or expect to achieve) in each of your subjects. The calculator converts each mark into an APS point value and adds them up for your total score. Life Orientation contributes a half-value in most university calculations.",
    },
    {
      q: "Which subjects should I enter?",
      a: "Enter all the subjects you are taking for matric, including Home Language, First Additional Language, Mathematics or Mathematical Literacy, and your three elective subjects. Life Orientation should also be included — most universities count it at half value.",
    },
    {
      q: "Can I use my predicted marks if I haven't written exams yet?",
      a: "Absolutely. You can enter your predicted or current school marks to see what courses you would qualify for. Update your marks after you receive your final results to get the most accurate matches.",
    },
    {
      q: "My APS seems too low — what should I do?",
      a: "A lower APS doesn't close all doors. Browse university courses to find programmes that match your current score, and use the Gap Analysis (Premium) to see exactly how much you'd need to improve specific subjects to qualify for your dream course.",
    },
  ],
  courseMatching: [
    {
      q: "How does course matching work?",
      a: "Once your subject marks are saved, Varsity Plug compares your APS and individual subject marks against the entry requirements of thousands of courses across 26 South African universities. Any course where you meet the minimum requirements appears in your matches.",
    },
    {
      q: "Why can I only see 3 matches on the free plan?",
      a: "The free plan shows you a sample of your matches so you can see how the feature works. Upgrading to Premium unlocks your full list of qualifying courses across all universities.",
    },
    {
      q: "A course I expect to qualify for is not showing up — why?",
      a: "Some courses have subject-specific requirements beyond APS (for example, a minimum mark in Mathematics or Physical Sciences). Make sure all your subjects are entered correctly in the calculator. If the issue persists, contact us.",
    },
    {
      q: "Does Varsity Plug guarantee admission to a course?",
      a: "No. Varsity Plug shows you courses where you meet the published minimum requirements, but admission decisions are made by each university and depend on the number of applicants, available spots, and sometimes additional criteria like interviews or portfolios.",
    },
  ],
  accountProfile: [
    {
      q: "How do I update my name or profile picture?",
      a: "If you signed up with Google or Discord, your name and photo are pulled from your linked account. To change them, update the details in your Google or Discord account and they will sync the next time you log in.",
    },
    {
      q: "How do I change my preferences?",
      a: "Go to Preferences (accessible from the user menu in the top right). From there you can update your career interests, areas of study, and preferred university cities at any time.",
    },
    {
      q: "How do I delete my account?",
      a: "We're working on a self-serve account deletion option. In the meantime, email us at support@varsityplug.co.za with the subject line \"Account Deletion Request\" and we will remove your account and data within 5 business days.",
    },
    {
      q: "Is my data private and secure?",
      a: "Yes. Varsity Plug complies with the Protection of Personal Information Act (POPIA). We do not sell your data to third parties. Your subject marks and personal details are used only to power your experience on the platform. See our Privacy Policy for full details.",
    },
  ],
  premiumBilling: [
    {
      q: "What does Premium include?",
      a: "Premium unlocks: unlimited course matches, Gap Analysis (see exactly how to improve to qualify for any course), a downloadable personalised PDF report, Fit Scores for each course, and application deadline reminders.",
    },
    {
      q: "How much does Premium cost?",
      a: "Premium is billed annually. Visit the Billing page or the pricing section on the homepage for the current price. We offer one of the most affordable education planning tools in South Africa.",
    },
    {
      q: "How do I pay for Premium?",
      a: "Payments are processed securely through PayFast, which supports major South African payment methods including credit/debit cards, Instant EFT, and SnapScan. You do not need a PayFast account to pay.",
    },
    {
      q: "Will my Premium subscription renew automatically?",
      a: "No. Varsity Plug Premium is a one-time annual purchase — it will not auto-renew. You will receive a reminder before your subscription expires so you can choose to renew.",
    },
    {
      q: "Can I get a refund?",
      a: "If you experience a technical issue that prevents you from accessing Premium features, contact us within 7 days of payment and we will resolve the issue or issue a refund. Please include your payment reference from the Billing page.",
    },
    {
      q: "Where can I see my payment history?",
      a: "Go to Billing from the user menu. You will see your current plan status and a full history of all payments with dates, amounts, and payment references.",
    },
  ],
  technical: [
    {
      q: "I can't log in — what do I do?",
      a: "Make sure you're using the same sign-in method you registered with (Google or Discord). If you registered with Google, clicking 'Sign in with Discord' will not find your account. Clear your browser cache and try again. If the problem persists, email support@varsityplug.co.za.",
    },
    {
      q: "The page is loading slowly or not working properly.",
      a: "Try refreshing the page or clearing your browser cache. Varsity Plug works best on up-to-date versions of Chrome, Firefox, Safari, or Edge. If you're on a slow connection, allow a few extra seconds for data to load.",
    },
    {
      q: "I paid for Premium but my account still shows Free.",
      a: "PayFast payments usually reflect within a few minutes. If your plan hasn't updated after 15 minutes, check your Billing page for a payment record. If the payment shows there but your plan is still Free, email us with your payment reference and we'll sort it out immediately.",
    },
    {
      q: "My PDF report isn't downloading.",
      a: "Make sure your browser allows pop-ups and file downloads from varsityplug.co.za. Try a different browser if the issue continues. If you're on mobile, the file should open in your browser's built-in PDF viewer.",
    },
  ],
};

interface FaqSectionProps {
  title: string;
  icon: React.ReactNode;
  items: { q: string; a: string }[];
  valuePrefix: string;
}

function FaqSection({ title, icon, items, valuePrefix }: FaqSectionProps) {
  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="flex items-center gap-3 border-b border-border px-6 py-4">
        <span className="text-primary">{icon}</span>
        <h2 className="text-sm font-semibold">{title}</h2>
      </div>
      <div className="px-6 py-2">
        <Accordion type="single" collapsible>
          {items.map((item, i) => (
            <AccordionItem key={i} value={`${valuePrefix}-${i}`}>
              <AccordionTrigger className="text-left text-sm font-medium">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default function HelpPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <header className="mb-8 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <HelpCircle className="size-6 text-primary" />
          <h1 className="text-2xl font-bold">Help & Support</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Everything you need to make the most of Varsity Plug — from calculating
          your APS to managing your account.
        </p>
      </header>

      <div className="space-y-6">
        <FaqSection
          title="Getting Started"
          icon={<BookOpen className="size-4" />}
          items={faqs.gettingStarted}
          valuePrefix="start"
        />

        <FaqSection
          title="APS Calculator"
          icon={<Calculator className="size-4" />}
          items={faqs.apsCalculator}
          valuePrefix="aps"
        />

        <FaqSection
          title="Course Matching"
          icon={<School className="size-4" />}
          items={faqs.courseMatching}
          valuePrefix="courses"
        />

        <FaqSection
          title="Account & Profile"
          icon={<UserCog className="size-4" />}
          items={faqs.accountProfile}
          valuePrefix="account"
        />

        <FaqSection
          title="Premium & Billing"
          icon={<Sparkles className="size-4" />}
          items={faqs.premiumBilling}
          valuePrefix="billing"
        />

        <FaqSection
          title="Technical Issues"
          icon={<Receipt className="size-4" />}
          items={faqs.technical}
          valuePrefix="tech"
        />

        {/* Contact section */}
        <section className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <MessageCircle className="size-4 text-primary" />
            <h2 className="text-sm font-semibold">Still need help?</h2>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Can't find what you're looking for? Our support team is happy to
            help. We typically respond within one business day.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <Mail className="size-4 text-muted-foreground" />
            <a
              href="mailto:support@varsityplug.co.za"
              className="text-sm font-medium text-primary hover:underline"
            >
              support@varsityplug.co.za
            </a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            When contacting us about a billing issue, please include your
            payment reference number from the{" "}
            <a href="/billing" className="underline underline-offset-2">
              Billing page
            </a>{" "}
            to help us resolve your query faster.
          </p>
        </section>

        {/* Privacy & Legal */}
        <section className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <Lock className="size-4 text-primary" />
            <h2 className="text-sm font-semibold">Privacy & Legal</h2>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Varsity Plug is committed to protecting your personal information
            in line with the Protection of Personal Information Act (POPIA).
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <a
              href="/privacy-policy"
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              className="font-medium text-primary hover:underline"
            >
              Terms of Service
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
