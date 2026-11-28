
"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import { TestimonialsData } from "@/types/template.type";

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

const itemVariants: Variants = {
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

export default function TestimonialsSection() {
  const swiperRef = useRef<SwiperType | null>(null);

  const reduceMotion = useReducedMotion();

  const { subtitle, title, description, items } =
    TestimonialsData;

  const total = items.length;

  const initialIndex = Math.floor(total / 2);

  const [activeIndex, setActiveIndex] =
    useState(initialIndex);

  const [isHovered, setIsHovered] = useState(false);

  const activeTestimonial = items[activeIndex];

  useEffect(() => {
    if (isHovered || reduceMotion || total <= 1) return;

    const timer = window.setTimeout(() => swiperRef.current?.slideNext(), 5000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isHovered, reduceMotion, total]);

  // Duplicate profiles to support smooth infinite looping.
  const slides = [...items, ...items, ...items];

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  if (!activeTestimonial) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative isolate scroll-mt-24
      overflow-hidden
      section-spacing max-md:pb-8"
    >
      <Container>
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={itemVariants}>
            <SectionHeader
              id="testimonials-title"
              align="center"
              subtitle={subtitle}
              title={title}
              description={description}
            />
          </motion.div>

          {/* Testimonial Content */}

          <motion.div
            variants={itemVariants}
            className="mx-auto mt-8 max-w-[1100px]"
          >
            {/* Quote Icon */}

            <div
              aria-hidden="true"
              className="flex items-center
              justify-center gap-6 sm:gap-10"
            >
              <span
                className="h-px flex-1 bg-linear-to-r
                from-transparent to-secondary/40"
              />

              <Quote
                size={52}
                strokeWidth={1}
                className="shrink-0 rotate-180
                fill-secondary text-secondary"
              />

              <span
                className="h-px flex-1 bg-linear-to-l
                from-transparent to-secondary/40"
              />
            </div>

            {/* Animated Testimonial Description */}

            <div
              className="flex min-h-[180px]
              items-center justify-center py-6
              sm:min-h-[150px] lg:min-h-[160px]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote
                  key={activeTestimonial.id}
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 20,
                    filter: reduceMotion
                      ? "blur(0px)"
                      : "blur(4px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : -15,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    ease: EASE,
                  }}
                  className="mx-auto max-w-[850px]
                  text-center text-base leading-[1.85]
                  text-[#526071] sm:text-lg lg:text-xl"
                >
                  {activeTestimonial.description}
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Swiper Profile Slider */}

            <div
              className="relative mx-auto
              max-w-[1000px] px-8 sm:px-12"
            >
              <Swiper
                role="region"
                aria-label="Testimonial profiles"
                aria-roledescription="carousel"
                modules={[Keyboard]}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setActiveIndex(swiper.realIndex % total);
                }}
                initialSlide={total + initialIndex}
                slidesPerView={3}
                centeredSlides={true}
                slideToClickedSlide={true}
                loop={total > 1}
                speed={reduceMotion ? 0 : 850}
                spaceBetween={8}
                grabCursor={true}
                watchSlidesProgress={true}
                allowTouchMove={total > 1}
                keyboard={{
                  enabled: true,
                  onlyInViewport: true,
                }}
                breakpoints={{
                  0: {
                    slidesPerView: 3,
                    spaceBetween: 8,
                  },
                  640: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                  },
                  768: {
                    slidesPerView: 5,
                    spaceBetween: 15,
                  },
                  1024: {
                    slidesPerView: 5,
                    spaceBetween: 25,
                  },
                }}
                className="testimonial-swiper"
              >
                {slides.map((item, index) => (
                  <SwiperSlide
                    key={`${item.id}-${index}`}
                    className="!flex items-center
                    justify-center"
                  >
                    {({ isActive }) => (
                      <button
                        type="button"
                        aria-label={`View testimonial by ${item.name}`}
                        aria-pressed={isActive}
                        onClick={() => {
                          swiperRef.current?.slideToLoop(index);
                        }}
                        className="flex w-full cursor-pointer
                        items-center justify-center
                        rounded-full focus-visible:outline-2
                        focus-visible:outline-secondary"
                      >
                        <motion.div
                          initial={false}
                          animate={{
                            scale: isActive ? 1 : 0.68,
                            opacity: isActive ? 1 : 0.55,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.65,
                            ease: EASE,
                          }}
                          className={`relative aspect-square
                            w-full max-w-[175px]
                            rounded-full border-[3px] p-1
                            transition-colors duration-500
                            ${
                              isActive
                                ? "border-secondary"
                                : "border-transparent"
                            }`}
                        >
                          <div
                            className="relative aspect-square
                            w-full overflow-hidden
                            rounded-full bg-primary/5"
                          >
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="(min-width: 1024px) 175px,
                              (min-width: 640px) 140px, 100px"
                              className="object-cover"
                            />
                          </div>
                        </motion.div>
                      </button>
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Previous Button */}
              <motion.button
                type="button"
                onClick={handlePrev}
                disabled={total <= 1}
                aria-label="Previous testimonial"
                whileHover={
                  reduceMotion ? undefined : { scale: 1.08 }
                }
                whileTap={
                  reduceMotion ? undefined : { scale: 0.95 }
                }
                className="absolute left-0 top-1/2 z-20
                flex h-8 w-8 -translate-y-1/2
                cursor-pointer items-center justify-center
                rounded-full border border-secondary/40
                bg-white text-primary
                transition-colors duration-300
                hover:border-secondary hover:bg-secondary
                disabled:opacity-40
                sm:h-11 sm:w-11"
              >
                <ChevronLeft size={22} strokeWidth={1.8} />
              </motion.button>

              {/* Next Button */}
              <motion.button
                type="button"
                onClick={handleNext}
                disabled={total <= 1}
                aria-label="Next testimonial"
                whileHover={
                  reduceMotion ? undefined : { scale: 1.08 }
                }
                whileTap={
                  reduceMotion ? undefined : { scale: 0.95 }
                }
                className="absolute right-0 top-1/2 z-20
                flex h-8 w-8 -translate-y-1/2
                cursor-pointer items-center justify-center
                rounded-full border border-secondary/40
                bg-white text-primary
                transition-colors duration-300
                hover:border-secondary hover:bg-secondary
                disabled:opacity-40
                sm:h-11 sm:w-11"
              >
                <ChevronRight size={22} strokeWidth={1.8} />
              </motion.button>
            </div>

            {/* Active Profile Information */}

            <div className="mt-4 min-h-[80px] text-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTestimonial.id}
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : -10,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35,
                    ease: EASE,
                  }}
                >
                  <h3
                    className="font-heading text-xl
                    font-bold text-primary sm:text-2xl"
                  >
                    {activeTestimonial.name}
                  </h3>

                  <p
                    className="mt-2 text-xs font-medium
                    uppercase tracking-[0.16em]
                    text-[#8b6416] sm:text-sm"
                  >
                    {activeTestimonial.designation}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Custom Pagination */}

            <div
              className="mt-3 flex items-center
              justify-center gap-2"
            >
              {items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-pressed={activeIndex === index}
                  onClick={() => {
                    swiperRef.current?.slideToLoop(
                      total + index
                    );
                  }}
                  className="flex h-6 cursor-pointer
                  items-center justify-center px-1"
                >
                  <motion.span
                    initial={false}
                    animate={{
                      width: activeIndex === index ? 28 : 8,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.4,
                      ease: EASE,
                    }}
                    className={`block h-2 rounded-full
                      ${
                        activeIndex === index
                          ? "bg-secondary"
                          : "bg-primary/20"
                      }`}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
