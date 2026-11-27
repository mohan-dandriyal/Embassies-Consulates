
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { HeaderData } from "@/types/template.type";

import Brand from "./Brand";
import Container from "./Container";

const entranceEase = [0.22, 1, 0.36, 1] as const;

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("#home");
    const reduceMotion = useReducedMotion();
    const headerRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>("main#home > section[id]"));
        let frame = 0;

        function updateActiveLink() {
            const activationLine = (headerRef.current?.offsetHeight ?? 82) + 24;
            let current = "#home";
            for (const section of sections) {
                if (section.getBoundingClientRect().top > activationLine) break;
                current = `#${section.id}`;
            }
            if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
                const lastSection = sections.at(-1);
                if (lastSection) current = `#${lastSection.id}`;
            }
            setActiveLink(current);
        }

        function scheduleUpdate() {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(updateActiveLink);
        }

        const resizeObserver = new ResizeObserver(scheduleUpdate);
        const main = document.getElementById("home");
        if (main) resizeObserver.observe(main);
        scheduleUpdate();
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        const desktop = window.matchMedia("(min-width: 64rem)");
        root.style.overflow = "hidden";

        function closeOnDesktop() {
            if (desktop.matches) setMenuOpen(false);
        }

        function closeOnEscape(event: KeyboardEvent) {
            if (event.key !== "Escape") return;
            setMenuOpen(false);
            menuButtonRef.current?.focus();
        }

        desktop.addEventListener("change", closeOnDesktop);
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            root.style.overflow = previousOverflow;
            desktop.removeEventListener("change", closeOnDesktop);
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [menuOpen]);

    return (
        <motion.header
            ref={headerRef}
            initial={reduceMotion ? false : { opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: entranceEase }}
            className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md"
        >
            <Container compact className="flex min-h-[82px] items-center justify-between gap-4 xl:gap-8">
                <Brand logo={HeaderData.logo} logoAlt={HeaderData.logoAlt} />

                <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex xl:gap-8">
                    {HeaderData.navLinks.map((link, index) => {
                        const isActive = link.url === activeLink;

                        return (
                            <motion.a
                                key={link.id}
                                href={link.url}
                                aria-current={isActive ? "location" : undefined}
                                initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.12 + index * 0.06, duration: 0.4, ease: entranceEase }}
                                whileHover={reduceMotion ? undefined : { y: -2 }}
                                className={`group relative py-8 text-sm whitespace-nowrap tracking-[-0.01em] outline-none transition-colors text-[#132a46] focus-visible:text-[#b7882e] xl:text-[15px] ${isActive ? "font-bold" : "font-semibold"
                                    }`}
                            >
                                {link.label}
                                <span
                                    className={`absolute bottom-[18px] left-1/2 h-[3px] -translate-x-1/2 rounded-full bg-[#b7882e] transition-all duration-300 ${isActive ? "w-14" : "w-0 group-hover:w-8"
                                        }`}
                                />
                            </motion.a>
                        );
                    })}
                </nav>

                <div className="hidden items-center gap-4 lg:flex">
                    <motion.a
                        href={HeaderData.contactButton.url}
                        whileHover={reduceMotion ? undefined : { y: -2, scale: 1.015 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#122a47] px-4 text-sm font-semibold whitespace-nowrap text-white shadow-[0_6px_14px_rgba(18,42,71,0.16)] transition-colors hover:bg-[#1b3a5f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7882e] focus-visible:ring-offset-2 xl:px-5"
                    >
                        <CalendarDays size={17} aria-hidden="true" className="shrink-0" />
                        {HeaderData.contactButton.text}
                    </motion.a>
                </div>

                <button
                    ref={menuButtonRef}
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                    className="grid size-11 shrink-0 place-items-center rounded-md border border-slate-300 text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary lg:hidden"
                >
                    {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>
            </Container>

            <div
                id="mobile-navigation"
                inert={!menuOpen}
                className={menuOpen ? undefined : "pointer-events-none"}
            >
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.22, ease: entranceEase }}
                            className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-hidden bg-slate-950/35 lg:hidden"
                            onClick={(event) => {
                                if (event.target !== event.currentTarget) return;
                                setMenuOpen(false);
                                menuButtonRef.current?.focus();
                            }}
                        >
                            <motion.nav
                                aria-label="Mobile navigation"
                                initial={reduceMotion ? false : { y: -12 }}
                                animate={{ y: 0 }}
                                exit={{ y: reduceMotion ? 0 : -12 }}
                                transition={{ duration: reduceMotion ? 0 : 0.22, ease: entranceEase }}
                                className="max-h-full overflow-y-auto overscroll-contain border-t border-slate-200 bg-white shadow-md"
                            >
                                <Container compact className="flex flex-col gap-1 py-4">
                                    {HeaderData.navLinks.map((link) => (
                                        <a
                                            key={link.id}
                                            href={link.url}
                                            aria-current={link.url === activeLink ? "location" : undefined}
                                            onClick={() => setMenuOpen(false)}
                                            className="rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-primary aria-[current=location]:bg-amber-50 aria-[current=location]:text-[#79550e]"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                    <a
                                        href={HeaderData.contactButton.url}
                                        onClick={() => setMenuOpen(false)}
                                        className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#122a47] px-4 py-3 text-center text-sm font-semibold text-white"
                                    >
                                        <CalendarDays size={17} aria-hidden="true" className="shrink-0" />
                                        {HeaderData.contactButton.text}
                                    </a>
                                </Container>
                            </motion.nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.header>
    );
}
