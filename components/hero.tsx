"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { Button } from "./ui/button";
import { FlipWords } from "./ui/flip-words-hero";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const words = ["better", "Right", "Justice", "modern"];
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-white dark:bg-black overflow-hidden">
      {/* Grid background */}
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:50px_50px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />
      {/* Radial mask */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />

      {/* Hero content */}
      <div className="relative z-20 flex flex-col items-center text-center px-4">
        <div className="inline-flex items-center gap-2.5 border border-blue-500/30 rounded-full bg-yellow-200/15 pl-4 p-1 text-sm text-blue-400">
          <p>Consultant for All Type of Civil, Criminal & Metrimonic Case.</p>
          <div className="flex items-center font-bold cursor-pointer gap-2 bg-white border border-gray-500/30 rounded-2xl px-3 py-1 whitespace-nowrap">
            <p>View</p>
          </div>
        </div>

        <h1 className="max-w-2xl pt-16 text-4xl font-extrabold tracking-tighter sm:text-6xl xl:text-7xl">
          <span className="bg-gradient-to-b from-primary/90 to-primary/60 bg-clip-text text-transparent">
            We Provide the best
          </span>
        </h1>

        <h1 className="mt-4 text-4xl font-extrabold sm:text-6xl lg:text-7xl text-balance">
          The Open Network <br />
          <span className="text-[#0098EA]">
            for <FlipWords words={words} />
          </span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto text-balance">
          A decentralized and open internet designed to onboard 500M people
          on-chain, built by the community using technology developed by OxRP.
        </p>

        <div className="mt-10 flex justify-center space-x-4">
          <Button className="rounded-full px-8 py-3 text-base font-medium">
            Contact <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
