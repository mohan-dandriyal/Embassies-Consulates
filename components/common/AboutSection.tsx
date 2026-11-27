"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import { AboutData } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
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

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -40,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: EASE,
    },
  },
};

export default function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate scroll-mt-24 overflow-hidden
      bg-[#e1eefe36] section-spacing"
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40
        -top-40 -z-10 h-[450px] w-[450px]
        rounded-full bg-secondary/5 blur-3xl"
      />

      <Container className="grid
        items-center gap-10
        md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]
        lg:gap-16">
        {/* Left Image Section */}
        <motion.div
          variants={imageVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative isolate pb-4 pr-4
          sm:pb-5 sm:pr-5"
        >
          {/* Gold Decorative Border */}
          <div
            aria-hidden="true"
            className="absolute inset-0 left-4 top-4
            -z-10 rounded-xl border border-secondary/70
            sm:left-5 sm:top-5"
          />

          {/* Image Container */}
          <div
            className="group relative overflow-hidden
            rounded-xl bg-primary/5"
          >
            <Image
              src={AboutData.image}
              alt={AboutData.imageAlt}
              width={1440}
              height={588}
              sizes="(min-width: 1440px) 620px,
              (min-width: 1024px) 45vw,
              (min-width: 768px) 48vw, 100vw"
              className="aspect-[1.65] h-auto w-full
              object-cover transition-transform duration-700
              ease-out group-hover:scale-105
              motion-reduce:transform-none
              md:aspect-[1.5] lg:aspect-[1.75]"
            />

            {/* Image Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0
              bg-linear-to-t from-primary/20 to-transparent"
            />
          </div>

          {/* Decorative Corner */}
          <div
            aria-hidden="true"
            className="absolute -left-2 -top-2 h-12 w-12
            rounded-tl-lg border-l-2 border-t-2
            border-secondary sm:h-16 sm:w-16"
          />
        </motion.div>

        {/* Right Content Section */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative isolate w-full"
        >
          {/* World Map Background */}
          <Image
            src={AboutData.mapImage}
            alt=""
            aria-hidden="true"
            width={620}
            height={310}
            sizes="(min-width: 1280px) 480px,
            (min-width: 768px) 38vw, 280px"
            className="pointer-events-none absolute
            right-0 top-1/2 -z-10 h-auto w-[85%]
            max-w-[480px] -translate-y-1/2
            opacity-[0.09] lg:opacity-[0.13]"
          />

          <motion.div variants={contentVariants}>
            <SectionHeader
              id="about-title"
              subtitle={AboutData.subtitle}
              title={AboutData.title}
              description={AboutData.description}
            />
          </motion.div>

          {/* Read More Button */}
          <motion.div
            variants={contentVariants}
            className="mt-7"
          >
            <details className="group">
              <summary
                className="relative inline-flex min-h-[50px]
                cursor-pointer list-none items-center
                justify-center gap-4 overflow-hidden
                rounded-lg border border-secondary
                bg-transparent px-6 py-3
                font-sans text-sm font-semibold
                text-primary transition-colors duration-300
                hover:bg-secondary hover:text-white
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-primary
                [&::-webkit-details-marker]:hidden"
              >
                <span>{AboutData.buttonText}</span>

                <ArrowRight
                  size={19}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 transition-transform
                  duration-300 group-hover:translate-x-1
                  group-open:rotate-90
                  motion-reduce:transition-none"
                />
              </summary>

              {/* Expandable Content */}
              <div
                className="mt-5 rounded-r-lg border-l-2
                border-secondary bg-white/60
                px-5 py-4"
              >
                <p
                  className="font-sans text-sm
                  leading-[1.9] text-[#526071]
                  sm:text-[15px]"
                >
                  {AboutData.details}
                </p>
              </div>
            </details>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}