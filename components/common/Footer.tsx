
"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";

import {
    motion,
    useReducedMotion,
    type Variants,
} from "framer-motion";

import {
    MapPin,
    Phone,
    Mail,
    ChevronRight,
    type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";

import { FooterDate } from "@/types/template.type";
import Brand from "./Brand";

const EASE = [0.22, 1, 0.36, 1] as const;
const subscribeToYear = () => () => { };
const getBrowserYear = () => new Date().getFullYear();
const getPrerenderedYear = () => null;

const socialIcons: Partial<Record<string, IconType>> = {
    facebook: FaFacebookF,
    twitter: FaXTwitter,
    instagram: FaInstagram,
    linkedin: FaLinkedinIn,
    youtube: FaYoutube,
};

const contactIcons: Record<string, LucideIcon> = {
    "map-pin": MapPin,
    phone: Phone,
    mail: Mail,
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

export default function Footer() {
    const reduceMotion = useReducedMotion();
    const year = useSyncExternalStore(
        subscribeToYear,
        getBrowserYear,
        getPrerenderedYear,
    );

    const {
        logo,
        logoAlt,
        description,
        backgroundImage,
        socialLinks,
        quickLinks,
        services,
        contact,
        copyright,
        legalLinks,
    } = FooterDate;

    return (
        <footer
            className="relative isolate overflow-hidden
      bg-[#cbe2fc1a] text-white"
        >
            {/* Curved Gold Top Border */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute
        inset-x-0 top-0 z-10"
            >
                <svg
                    viewBox="0 0 1440 45"
                    preserveAspectRatio="none"
                    className="block h-6 w-full sm:h-9 lg:h-12"
                >
                    <path
                        d="M0 0H1440V9C1200 45 1010 12 720 8C420 4 180 0 0 38Z"
                        fill="#d6a43d"
                    />

                    <path
                        d="M0 0H1440V5C1200 36 1010 7 720 3C420 -1 180 -5 0 29Z"
                        fill="#faf8f5"
                    />
                </svg>
            </div>

            {/* Embassy Background Watermark */}
            {backgroundImage && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute
          bottom-0 right-0 -z-10 h-[85%]
          w-[400px] max-w-[65%] opacity-[0.09]
          lg:w-[550px]"
                >
                    <Image
                        src={backgroundImage}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 550px, 400px"
                        className="object-contain object-right-bottom"
                    />
                </div>
            )}

            {/* Background Gradient */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute
        inset-0 -z-20 bg-linear-to-br
        from-[#0c2038] via-[#102840] to-[#081a2d]"
            />

            {/* Main Footer Content */}
            <motion.div
                variants={containerVariants}
                initial={reduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="mx-auto grid w-full max-w-[1440px]
        grid-cols-1 gap-9 px-5 pb-10 pt-16
        sm:grid-cols-2 sm:px-8
        lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]
        lg:gap-10 lg:px-20 lg:pb-12 lg:pt-20"
            >
                {/* ======================
            BRAND & SOCIAL LINKS
        ====================== */}

                <motion.div variants={itemVariants}>

                    <Brand logo={logo} logoAlt={logoAlt} />

                    <p
                        className="mt-5 max-w-[300px]
            font-sans text-sm leading-[1.8]
            text-white/70"
                    >
                        {description}
                    </p>

                    {/* Social Media Icons */}
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        {socialLinks.map((social) => {
                            const Icon = socialIcons[social.icon];

                            if (!Icon) return null;

                            return (
                                <motion.a
                                    key={social.icon}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    title={social.label}
                                    whileHover={
                                        reduceMotion
                                            ? undefined
                                            : { y: -4, scale: 1.08 }
                                    }
                                    whileTap={
                                        reduceMotion
                                            ? undefined
                                            : { scale: 0.95 }
                                    }
                                    className="flex h-9 w-9 items-center
                  justify-center rounded-full
                  border border-white/20 text-white
                  transition-colors duration-300
                  hover:border-secondary
                  hover:bg-secondary hover:text-primary
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-secondary"
                                >
                                    <Icon size={17} aria-hidden="true" />
                                </motion.a>
                            );
                        })}
                    </div>
                </motion.div>

                {/* ======================
            QUICK LINKS & SERVICES
        ====================== */}

                {[quickLinks, services].map((group) => (
                    <motion.div
                        key={group.title}
                        variants={itemVariants}
                    >
                        <h3
                            className="font-heading text-lg
              font-bold text-white"
                        >
                            {group.title}
                        </h3>

                        <span
                            aria-hidden="true"
                            className="mb-5 mt-3 block h-0.5
              w-8 bg-secondary"
                        />

                        <ul className="flex flex-col gap-2.5">
                            {group.items.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="group inline-flex
                    items-center gap-1.5 font-sans
                    text-sm leading-relaxed text-white/70
                    transition-colors duration-300
                    hover:text-[#e7b94e]"
                                    >
                                        <ChevronRight
                                            size={13}
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                            className="shrink-0 text-secondary
                      transition-transform duration-300
                      group-hover:translate-x-0.5
                      motion-reduce:transform-none"
                                        />

                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}

                {/* ======================
            CONTACT INFORMATION
        ====================== */}

                <motion.div variants={itemVariants}>
                    <h3
                        className="font-heading text-lg
            font-bold text-white"
                    >
                        {contact.title}
                    </h3>

                    <span
                        aria-hidden="true"
                        className="mb-5 mt-3 block h-0.5
            w-8 bg-secondary"
                    />

                    <ul className="flex flex-col gap-4">
                        {contact.items.map((item, index) => {
                            const Icon =
                                contactIcons[item.icon] ?? MapPin;

                            const isExternal =
                                item.href.startsWith("https://");

                            return (
                                <li
                                    key={`${item.icon}-${index}`}
                                    className="group flex items-start gap-3"
                                >
                                    <Icon
                                        size={19}
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                        className="mt-0.5 shrink-0
                    text-[#e7b94e]"
                                    />

                                    {item.href ? (
                                        <a
                                            href={item.href}
                                            target={
                                                isExternal ? "_blank" : undefined
                                            }
                                            rel={
                                                isExternal
                                                    ? "noopener noreferrer"
                                                    : undefined
                                            }
                                            className="min-w-0 break-words
                      font-sans text-sm leading-relaxed
                      text-white/70 transition-colors
                      duration-300 hover:text-[#e7b94e]"
                                        >
                                            {item.value}
                                        </a>
                                    ) : (
                                        <span
                                            className="font-sans text-sm
                      leading-relaxed text-white/70"
                                        >
                                            {item.value}
                                        </span>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </motion.div>
            </motion.div>

            {/* ======================
          COPYRIGHT BOTTOM BAR
      ====================== */}

            <div className="border-t border-white/10 bg-black/10">
                <div
                    className="mx-auto w-full max-w-[1440px] px-5 py-5 text-center sm:px-8 lg:px-20"
                >
                    <p className="font-sans text-xs text-white/60 sm:text-sm">
                        &copy; {year ? `${year} ` : ""}{copyright}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-5 empty:hidden not-empty:mt-3">
                        {legalLinks.filter((link) => link.href).map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="font-sans text-xs text-white/60
                transition-colors duration-300
                hover:text-[#e7b94e]"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
