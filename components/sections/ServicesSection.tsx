"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Keyboard, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import { HeroData, ServicesData } from "@/types/template.type";

const [titleLead, titleAccent] = ServicesData.title.split(/(?<=&)\s+/);

export default function ServicesSection() {
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="services"
            aria-labelledby="services-title"
            className="relative isolate scroll-mt-24 overflow-hidden bg-[#101e2a] section-spacing text-white [container-type:inline-size]"
        >
            <Image
                src={HeroData.backgroundImage}
                alt=""
                fill
                sizes="100vw"
                className="-z-20 object-cover object-center opacity-25"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#101a25]/90 via-[#111f2a]/75 to-[#123841]/85" />

            <Container>
                <div className="mb-8">
                    <SectionHeader
                        id="services-title"
                        align="center"
                        tone="dark"
                        subtitle={ServicesData.subtitle}
                        title={<>{titleLead} <span className="text-[#e4b858]">{titleAccent}</span></>}
                        description={ServicesData.description}
                    />
                </div>

                <div className="w-[90%] ms-auto">
                    <Swiper
                        id="services-carousel"
                        role="region"
                        aria-label="Consular services"
                        aria-roledescription="carousel"
                        modules={[Keyboard, Navigation]}
                        navigation={{ prevEl: "#services-previous", nextEl: "#services-next" }}
                        keyboard={{ enabled: true, onlyInViewport: true, pageUpDown: false }}
                        slidesPerView={1.15}
                        spaceBetween={12}
                        breakpoints={{
                            640: { slidesPerView: 2.5 },
                            1024: { slidesPerView: 3.5, spaceBetween: 16 },
                        }}
                        speed={reduceMotion ? 0 : 300}
                        grabCursor
                        className="-mr-5! sm:-mr-8! lg:mr-[calc(-80px-max(0px,(100cqw-1440px)/2))]!"
                    >
                        {ServicesData.items.map((service) => {
                            const photo = `/other/service-${service.icon}.webp`;

                            return (
                                <SwiperSlide key={service.id} className="h-auto!">
                                    <article className="relative isolate flex h-full min-h-[22rem] flex-col overflow-hidden rounded-xl border border-white/25 bg-[#102333] p-5 text-white">
                                        <Image
                                            src={photo}
                                            alt=""
                                            fill
                                            sizes="(min-width: 1440px) calc(14.29vw + 171px), (min-width: 1024px) calc(28.57vw - 34px), (min-width: 640px) calc(40vw - 20px), calc(86.96vw - 19px)"
                                            draggable={false}
                                            className="pointer-events-none -z-20 object-cover"
                                        />
                                        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-[#0b1d2a]/65 via-[#0b1d2a]/15 via-35% to-[#0b1d2a] to-95%" />

                                        <span className="mb-24 w-fit rounded-md border border-white/35 bg-[#102333]/80 px-2.5 py-1 text-xs font-semibold uppercase">
                                            {service.category}
                                        </span>
                                        <h3 className="mt-auto font-heading text-2xl leading-tight font-bold">
                                            {service.title}
                                        </h3>
                                        <p className="mt-2 min-h-[3lh] text-sm leading-relaxed text-white/90">
                                            {service.description}
                                        </p>
                                    </article>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>

                <div className="mt-6 flex justify-center gap-2.5">
                    <button
                        id="services-previous"
                        type="button"
                        aria-label="Previous service"
                        aria-controls="services-carousel"
                        className="grid size-10 place-items-center rounded-full border border-white/35 bg-white/10 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-40"
                    >
                        <ArrowLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                        id="services-next"
                        type="button"
                        aria-label="Next service"
                        aria-controls="services-carousel"
                        className="grid size-10 place-items-center rounded-full border border-white bg-white text-primary transition-colors hover:bg-[#f1dfb5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-40"
                    >
                        <ArrowRight size={18} aria-hidden="true" />
                    </button>
                </div>
            </Container>
        </section>
    );
}
