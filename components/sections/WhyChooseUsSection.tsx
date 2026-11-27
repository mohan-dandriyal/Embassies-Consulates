"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import Image from "next/image";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  ShieldCheck,
  LockKeyhole,
  MapPin,
  type LucideIcon,
} from "lucide-react";

import { WhatWeDoData } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  lock: LockKeyhole,
  "map-pin": MapPin,
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASE,
    },
  },
};

export default function WhyChooseUsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
      className="relative isolate scroll-mt-24
      overflow-hidden bg-primary section-spacing text-white"
    >
      {/* Background Image */}
      <motion.div
        initial={reduceMotion ? false : { scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 1.8,
          ease: EASE,
        }}
        className="absolute inset-0 -z-20
        w-full lg:w-[40%]"
      >
        <Image
          src={WhatWeDoData.image}
          alt={WhatWeDoData.imageAlt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover object-left"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-0 -z-10 bg-primary/90
        lg:bg-transparent lg:bg-linear-to-r
        lg:from-primary/10 lg:via-primary
        lg:via-35% lg:to-primary"
      />

      {/* Decorative Background Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Main Container */}
      <Container>
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid items-center gap-8
          lg:ml-[20%]
          lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]
          lg:gap-8"
        >
          {/* Section Heading */}
          <motion.div
            variants={itemVariants}
            className="lg:border-r lg:border-white/20
            lg:pr-6"
          >
            <SectionHeader
              id="why-choose-us-title"
              tone="dark"
              subtitle={WhatWeDoData.subtitle}
              title={WhatWeDoData.title}
            />
          </motion.div>

          {/* Dynamic Features */}
          <motion.div
            variants={containerVariants}
            className="grid auto-rows-fr grid-cols-1
            gap-6 sm:grid-cols-3 lg:gap-4 xl:gap-6"
          >
            {WhatWeDoData.items.map((item) => {
              const Icon = iconMap[item.icon] ?? ShieldCheck;

              return (
                <motion.article
                  key={item.id}
                  variants={itemVariants}
                  whileHover={
                    reduceMotion ? undefined : { y: -4 }
                  }
                  className="group relative flex h-full
                  flex-col border-b border-white/15 pb-5
                  last:border-b-0 last:pb-0
                  sm:border-b-0 sm:border-r sm:pb-0
                  sm:pr-4 sm:last:border-r-0
                  sm:last:pr-0"
                >
                  {/* Icon and Title */}
                  <div className="mb-3 flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0
                      items-center justify-center
                      text-[#e7b94e]"
                    >
                      <Icon
                        size={34}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="transition-transform
                        duration-300 group-hover:scale-110
                        motion-reduce:transform-none"
                      />
                    </div>

                    <h3
                      className="font-heading text-lg
                      font-semibold leading-tight
                      text-white lg:text-base xl:text-lg"
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p
                    className="font-sans text-[13px]
                    leading-[1.7] text-white/75
                    xl:text-sm"
                  >
                    {item.description}
                  </p>

                  {/* Animated Gold Line */}
                  <span
                    aria-hidden="true"
                    className="mt-4 h-0.5 w-6
                    bg-[#e7b94e]/70 transition-[width]
                    duration-500 group-hover:w-12
                    motion-reduce:transition-none"
                  />
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}