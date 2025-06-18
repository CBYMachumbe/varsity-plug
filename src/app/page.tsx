import { HydrateClient } from "@/trpc/server";
import { School, Calculator, Search, GraduationCap, Mail } from "lucide-react";
import Link from "next/link";
import APSCalculatorButton from "../components/calculate-aps-button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default async function Home() {
  return (
    <HydrateClient>
      <main>
        <section className="px-8">
          <div className="container mx-auto flex flex-col justify-center p-6 sm:py-12 lg:flex-row lg:justify-between lg:py-24">
            <div className="flex flex-col justify-center rounded-sm p-6 text-center lg:max-w-md lg:text-left xl:max-w-xl">
              <h1 className="text-5xl font-bold leading-none sm:text-6xl">
                <span className="text-3xl tracking-tighter sm:text-5xl xl:text-5xl/none">
                  Discover Your Perfect University Match with&nbsp;
                </span>
                <span className="block text-primary">Varsity Plug</span>
              </h1>

              <p className="mb-8 mt-4 text-lg sm:mb-12">
                Calculate your APS score and unlock personalized course and
                university recommendations tailored to your academic strengths.
              </p>
              <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-center sm:space-x-4 sm:space-y-0 lg:justify-start">
                <APSCalculatorButton className="p-6" size="lg" />
                <Link rel="noopener noreferrer" href="/varsities">
                  <Button variant="secondary" className="p-6" size="lg">
                    <School className="mr-2 size-5" />
                    Explore Universities
                  </Button>
                </Link>
              </div>
            </div>
            <div className="xl:h-112 2xl:h-128 mt-8 hidden h-72 items-center justify-center p-6 sm:h-80 md:flex lg:mt-0 lg:h-96">
              <img
                className="xl:h-112 2xl:h-128 h-72 object-contain sm:h-80 lg:h-96"
                src="/images/hero.svg"
                alt="Your Name"
              />
            </div>
          </div>
        </section>
        <section className="bg-secondary p-8 dark:bg-[#18161c]">
          <div className="container mx-auto">
            <span className="mb-2 block text-center text-xs font-medium uppercase tracking-widest text-primary">
              How it works
            </span>
            <h2 className="mb-10 text-center text-5xl font-bold">
              Your dream varsity awaits.
            </h2>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {[
                {
                  icon: Calculator,
                  title: "Calculate Your APS",
                  description:
                    "Enter your subject grades to instantly calculate your Admission Point Score.",
                },
                {
                  icon: Search,
                  title: "Get Course Suggestions",
                  description:
                    "Receive personalized course recommendations based on your APS score and interests.",
                },
                {
                  icon: GraduationCap,
                  title: "Find Matching Universities",
                  description:
                    "Discover universities that offer your chosen courses and match your APS score.",
                },
              ].map((step, index) => (
                <Card
                  key={index}
                  className="relative flex-col overflow-hidden border-hidden"
                >
                  <div className="absolute left-4 top-4 flex size-16 items-center justify-center rounded-full bg-secondary font-bold text-primary">
                    {index + 1}
                  </div>
                  <CardContent className="px-8 pb-8 pt-24">
                    <div className="absolute right-0 top-0 p-2">
                      <step.icon className="mb-4 size-20 text-secondary md:size-32" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
                    <p>{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        <section className="p-8">
          <div className="container mx-auto">
            <h2 className="mb-12 text-center text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Frequently Asked Questions
            </h2>
            <Accordion
              type="single"
              collapsible
              className="mx-auto w-full max-w-3xl"
            >
              {[
                {
                  question: "What is an APS score?",
                  answer:
                    "APS stands for Admission Point Score. It's a standardized way of calculating a student's academic performance for university admissions. The score is typically calculated based on your high school subject grades.",
                },
                {
                  question:
                    "How accurate are the course and university suggestions?",
                  answer:
                    "Our suggestions are based on your APS score, interests, and the latest admission requirements from universities. While we strive for accuracy, it's always best to verify with the specific institution as requirements may change.",
                },
                {
                  question: "Can I save my APS score and suggestions?",
                  answer:
                    "Yes! You can create an account to save your APS score, course suggestions, and university matches. This allows you to track your options and update your information as needed.",
                },
                {
                  question: "Is this service free?",
                  answer:
                    "Our basic APS calculation and general suggestions are free. We also offer premium features for more detailed analysis and personalized guidance.",
                },
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
        <section className="hidden bg-secondary p-8 dark:bg-[#18161c]">
          <div className="container mx-auto">
            <div className="flex flex-col items-center space-y-4">
              <div className="mb-2 space-y-2 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Contact Us
                </h2>
                <p className="max-w-[600px]md:text-xl">
                  {`Have questions or need assistance? We're here to help!`}
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <form className="flex flex-col space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      placeholder="Your email"
                      type="email"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Your message"
                      required
                    />
                  </div>
                  <Button variant="outline" type="submit" className="w-full">
                    <Mail className="mr-2 h-4 w-4" /> Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </HydrateClient>
  );
}
