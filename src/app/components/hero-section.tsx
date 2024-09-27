"use client";

import { Button } from "@/app/components/ui/button";
import { GraduationCap, School } from "lucide-react";
import Link from "next/link";
import APSCalculatorButton from "./calculate-aps-button";

export function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-b from-blue-50 to-white py-12 md:py-24 lg:py-32 xl:py-48">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Discover Your Perfect University Match
              </h1>
              <p className="max-w-[600px] text-zinc-500 dark:text-zinc-400 md:text-xl">
                Calculate your APS score and unlock personalized course and
                university recommendations tailored to your academic strengths.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <APSCalculatorButton />

              <Link href="/universities">
                <Button
                  variant="outline"
                  className="inline-flex items-center justify-center"
                >
                  <School className="mr-2 h-4 w-4" />
                  Explore Universities
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">How It Works</h2>
              <ol className="space-y-4">
                <li className="flex items-center space-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    1
                  </div>
                  <span>Calculate your APS score</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    2
                  </div>
                  <span>Get personalized course suggestions</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    3
                  </div>
                  <span>Discover matching universities</span>
                </li>
              </ol>
            </div>
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-5 w-5 text-blue-500" />
              <span className="text-sm text-zinc-500">
                Join thousands of students who found their perfect academic fit
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
