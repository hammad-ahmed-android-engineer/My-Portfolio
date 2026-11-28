"use client";

import React from "react";
import { SkillCategory, Project, Experience } from "@/types/portfolio";
import { buildTechCarouselRows } from "@/data/techStackData";
import { TechBadgeCard } from "@/components/ui/TechBadgeCard";

interface TechStackCarouselProps {
  skills?: SkillCategory[];
  projects?: Project[];
  experiences?: Experience[];
}

export function TechStackCarousel({
  skills,
  projects,
  experiences,
}: TechStackCarouselProps) {
  const { rowOne, rowTwo } = buildTechCarouselRows(skills, projects, experiences);

  return (
    <section
      aria-label="Technologies and Engineering Stack Carousel"
      className="relative py-10 sm:py-12 bg-zinc-950/90 border-t border-zinc-900 overflow-hidden"
    >
      {/* Ambient center glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-cyan-500/5 to-indigo-500/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">
              Production-Tested Android Engineering Arsenal
            </span>
          </div>
          <a
            href="#skills"
            className="text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            Explore Full Competency Breakdown →
          </a>
        </div>
      </div>

      {/* Edge gradient fade masks */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10" />

        <div className="space-y-3.5">
          {/* Row 1: Scrolls Left */}
          <div className="flex overflow-hidden group">
            <div className="flex items-center gap-3.5 animate-tech-marquee-left group-hover:[animation-play-state:paused] py-1">
              {[...rowOne, ...rowOne].map((item, idx) => (
                <TechBadgeCard key={`${item.id}-r1-${idx}`} item={item} />
              ))}
            </div>
          </div>

          {/* Row 2: Scrolls Right */}
          <div className="flex overflow-hidden group">
            <div className="flex items-center gap-3.5 animate-tech-marquee-right group-hover:[animation-play-state:paused] py-1">
              {[...rowTwo, ...rowTwo].map((item, idx) => (
                <TechBadgeCard key={`${item.id}-r2-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
