
"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { useState } from "react";
import Image from "next/image";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import { Plus, Minus } from "lucide-react";

import { FaqData } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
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
      duration: 0.7,
      ease: EASE,
    },
  },
};

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

export default function FAQSection() {
  const [activeId, setActiveId] = useState<number | null>(
    null
  );

  const reduceMotion = useReducedMotion();

  const handleToggle = (id: number) => {
    setActiveId((previous) =>
      previous === id ? null : id
    );
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate scroll-mt-24
      overflow-hidden bg-[#cbe2fc1a]
      "
    >

      <div className="md:block hidden">
        {/* Left Image */}
        <motion.div
          variants={imageVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="group absolute top-0 h-full isolate w-5/12"
        >
          <div
            className="relative h-full overflow-hidden
             bg-primary/5"
          >
            <Image
              src={FaqData.image}
              alt={FaqData.imageAlt}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 40vw,
              (min-width: 768px) 45vw, 100vw"
              className="aspect-[1.6] h-full object-cover w-full
              object-cover transition-transform
              duration-700 ease-out
              group-hover:scale-105
              motion-reduce:transform-none
              md:aspect-[1.1] lg:aspect-[1.35]"
            />

            {/* Image Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute
              inset-0 bg-linear-to-t
              from-primary/15 to-transparent"
            />
          </div>
        </motion.div>
      </div>

      <Container className="grid
        items-start gap-8
        md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)]
        lg:items-center lg:gap-16 section-spacing">
        <div />


        {/* Right FAQ Content */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="w-full"
        >
          <motion.div variants={itemVariants}>
            <SectionHeader
              id="faq-title"
              subtitle={FaqData.subtitle}
              title={FaqData.title}
              description={FaqData.description}
            />
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            variants={containerVariants}
            className="mt-6 flex flex-col gap-2.5"
          >
            {FaqData.items.map((item) => {
              const isActive = activeId === item.id;

              const buttonId = `faq-button-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <motion.article
                  key={item.id}
                  variants={itemVariants}
                  className={`overflow-hidden rounded-lg
                    border transition-colors duration-300
                    ${isActive
                      ? "border-secondary/70 bg-white"
                      : "border-[#dce1e6] bg-white/50 hover:border-secondary/50"
                    }`}
                >
                  {/* FAQ Question */}
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="group flex min-h-[48px]
                      w-full cursor-pointer items-center
                      justify-between gap-4 px-4 py-3
                      text-left focus-visible:outline-2
                      focus-visible:-outline-offset-2
                      focus-visible:outline-secondary
                      sm:px-5"
                    >
                      <span
                        className={`font-sans text-sm
                          font-semibold leading-relaxed
                          transition-colors duration-300
                          ${isActive
                            ? "text-[#8b6416]"
                            : "text-primary"
                          }`}
                      >
                        {item.question}
                      </span>

                      {/* Plus / Minus Icon */}
                      <motion.span
                        initial={false}
                        animate={{
                          rotate:
                            isActive && !reduceMotion
                              ? 180
                              : 0,
                        }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.3,
                        }}
                        className={`flex h-6 w-6 shrink-0
                          items-center justify-center
                          rounded-full transition-colors
                          duration-300
                          ${isActive
                            ? "bg-secondary text-primary"
                            : "bg-primary/5 text-primary group-hover:bg-secondary/20"
                          }`}
                      >
                        {isActive ? (
                          <Minus
                            size={15}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        ) : (
                          <Plus
                            size={15}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        )}
                      </motion.span>
                    </button>
                  </h3>

                  {/* Animated FAQ Answer */}
                  <div
                    id={panelId}
                    aria-labelledby={buttonId}
                    aria-hidden={!isActive}
                  >
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.35,
                            ease: EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 sm:px-5">
                            <div
                              className="border-t
                              border-secondary/20 pt-3"
                            >
                              <p
                                className="font-sans
                                text-sm leading-[1.8]
                                text-[#526071]"
                              >
                                {item.answer}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          variants={imageVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="group  h-auto isolate w-full md:hidden block"
        >
          <div
            className="relative h-full overflow-hidden
             bg-primary/5"
          >
            <Image
              src={FaqData.image}
              alt={FaqData.imageAlt}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 40vw,
              (min-width: 768px) 45vw, 100vw"
              className="aspect-[1.6] h-full object-cover w-full
              object-cover transition-transform
              duration-700 ease-out
              group-hover:scale-105
              motion-reduce:transform-none
              md:aspect-[1.1] lg:aspect-[1.35]"
            />

            {/* Image Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute
              inset-0 bg-linear-to-t
              from-primary/15 to-transparent"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
