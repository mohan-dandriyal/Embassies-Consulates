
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
    ArrowRight,
    CalendarDays,
    type LucideIcon,
} from "lucide-react";

import { HeroData } from '@/types/template.type';

const heroData = HeroData

const EASE = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<string, LucideIcon> = {
    calendar: CalendarDays,
    "arrow-right": ArrowRight,
};

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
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

export default function HeroSection() {
    const reduceMotion = useReducedMotion();

    return (
        <section
            aria-labelledby="hero-title"
            className="section-spacing relative isolate flex min-h-[480px]
      items-center overflow-hidden bg-[#e8f0f8]
      md:min-h-[650px] "
        >
            {/* Background Image */}
            <motion.div
                initial={reduceMotion ? false : { scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{
                    duration: reduceMotion ? 0 : 1.8,
                    ease: EASE,
                }}
                className="absolute inset-0 -z-20"
            >
                <Image
                    src={heroData.backgroundImage}
                    alt={heroData.imageAlt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[70%_center] md:object-center"
                />
            </motion.div>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[#f3f7fc]/90 lg:bg-transparent lg:bg-linear-to-r lg:from-[#f3f7fc] lg:via-[#f3f7fc]/85 lg:via-50% lg:to-transparent"
            />

     

            {/* Hero Container */}
            <Container>
                <motion.div
                    variants={containerVariants}
                    initial={reduceMotion ? false : "hidden"}
                    animate="visible"
                    className="max-w-[550px]"
                >
                    <motion.div variants={itemVariants}>
                        <SectionHeader
                            id="hero-title"
                            as="h1"
                            subtitle={heroData.tagline}
                            title={<>{heroData.title} <span className="block">{heroData.highlightTitle}</span></>}
                            description={heroData.description}
                        />
                    </motion.div>

                    {/* Dynamic Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap sm:mt-8 sm:gap-4"
                    >
                        {heroData.buttons.map((button, index) => {
                            const Icon = iconMap[button.icon];
                            const isPrimary = button.variant === "primary";

                            return (
                                <motion.a
                                    key={`${button.href}-${index}`}
                                    href={button.href}
                                    whileHover={
                                        reduceMotion ? undefined : { y: -3 }
                                    }
                                    whileTap={
                                        reduceMotion ? undefined : { scale: 0.97 }
                                    }
                                    transition={{
                                        duration: 0.25,
                                        ease: EASE,
                                    }}
                                    className={`group relative inline-flex
                    min-h-[50px] items-center justify-center
                    gap-3 overflow-hidden rounded-lg border
                    px-6 py-3 font-sans text-sm font-semibold
                    transition-colors duration-300
                    ${isPrimary
                                            ? `border-primary bg-primary
                           text-white hover:bg-[#173b60]`
                                            : `border-secondary bg-white/80
                           text-primary backdrop-blur-sm
                           hover:bg-secondary hover:text-white`
                                        }`}
                                >
                                    {/* Left Icon */}
                                    {isPrimary && Icon && (
                                        <Icon
                                            size={19}
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                            className="shrink-0"
                                        />
                                    )}

                                    {/* Button Label */}
                                    <span>{button.label}</span>

                                    {/* Right Icon */}
                                    {!isPrimary && Icon && (
                                        <Icon
                                            size={19}
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                            className="shrink-0 transition-transform
                      duration-300 group-hover:translate-x-1
                      motion-reduce:transform-none"
                                        />
                                    )}
                                </motion.a>
                            );
                        })}
                    </motion.div>
                </motion.div>
            </Container>
        </section>
    );
}
