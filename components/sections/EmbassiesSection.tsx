"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import Image from "next/image";
import { useState } from "react";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  ArrowRight,
  ChevronRight,
  MapPin,
} from "lucide-react";

import { EmbassiesData, type EmbassyItem } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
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
      duration: 0.75,
      ease: EASE,
    },
  },
};

const mapVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 35,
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

export default function EmbassiesSection() {
  const reduceMotion = useReducedMotion();

  const [activeMission, setActiveMission] =
    useState<EmbassyItem | null>(null);

  const { map } = EmbassiesData;
  const [latitude, longitude] = activeMission?.coordinates ?? map.center;
  const zoom = activeMission ? 15 : map.zoom;
  const longitudeRadius = 360 / 2 ** zoom;
  const latitudeRadius = longitudeRadius * Math.cos(latitude * Math.PI / 180);
  const embedParams = new URLSearchParams({
    bbox: [
      longitude - longitudeRadius,
      latitude - latitudeRadius,
      longitude + longitudeRadius,
      latitude + latitudeRadius,
    ].join(","),
    layer: "mapnik",
    marker: `${latitude},${longitude}`,
  });
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?${embedParams}`;

  const mapUrl = activeMission
    ? `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=${zoom}/${latitude}/${longitude}`
    : `https://www.openstreetmap.org/#map=${zoom}/${latitude}/${longitude}`;

  return (
    <section
      id="embassies"
      aria-labelledby="embassies-title"
      className="relative isolate scroll-mt-24
      overflow-hidden bg-white section-spacing"
    >
      <Container className="grid
        items-stretch gap-8
        lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]
        lg:gap-10">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col justify-center"
        >
          <motion.div variants={itemVariants}>
            <SectionHeader
              id="embassies-title"
              subtitle={EmbassiesData.subtitle}
              title={EmbassiesData.title}
              description={EmbassiesData.description}
            />
          </motion.div>

          {/* Mission Cards */}
          <motion.div
            variants={containerVariants}
            className="mt-6 grid auto-rows-fr
            grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {EmbassiesData.items.map((mission) => {
              const isActive =
                activeMission?.id === mission.id;

              return (
                <motion.button
                  key={mission.id}
                  type="button"
                  variants={itemVariants}
                  aria-pressed={isActive}
                  onClick={() => setActiveMission(mission)}
                  whileHover={
                    reduceMotion ? undefined : { y: -3 }
                  }
                  whileTap={
                    reduceMotion ? undefined : { scale: 0.98 }
                  }
                  className={`group flex h-full min-h-[90px]
                    w-full cursor-pointer items-center
                    gap-3 rounded-xl border p-3
                    text-left transition-colors duration-300
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-primary
                    ${
                      isActive
                        ? "border-secondary bg-secondary/5"
                        : "border-[#e5e9ee] bg-[#fafbfc] hover:border-secondary/60 hover:bg-white"
                    }`}
                >
                  {/* Country Flag */}
                  <div
                    className="grid h-10 w-12 shrink-0 place-items-center rounded-md border border-slate-200 bg-white"
                  >
                    <Image
                      src={mission.flagImage}
                      alt={`${mission.country} flag`}
                      width={36}
                      height={24}
                      className="h-6 w-9 object-contain"
                    />
                  </div>

                  {/* Mission Details */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className="font-sans text-sm font-bold leading-snug text-primary"
                    >
                      {mission.name}
                    </h3>

                    <div
                      className="mt-1.5 flex items-start
                      gap-1 text-xs leading-relaxed text-slate-700"
                    >
                      <MapPin
                        size={12}
                        className="mt-0.5 shrink-0 text-secondary"
                      />

                      <span>
                        {mission.distance} · {mission.location}
                      </span>
                    </div>
                  </div>

                  {/* Arrow */}
                  <ChevronRight
                    size={17}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform
                    duration-300 group-hover:translate-x-1
                    motion-reduce:transform-none
                    ${
                      isActive
                        ? "text-secondary"
                        : "text-primary"
                    }`}
                  />
                </motion.button>
              );
            })}
          </motion.div>

         
        </motion.div>

        {/* Right Interactive Map */}
        <motion.div
          variants={mapVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative isolate min-h-[380px]
          overflow-hidden rounded-3xl border
          border-[#e4e0da] bg-[#e9ece8]
          lg:min-h-[440px]"
        >
          {/* Map */}
          <iframe
            src={embedUrl}
            title={activeMission ? `Map of ${activeMission.name}` : "Diplomatic mission map"}
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0"
          />

          {/* Map Label */}
          <div
            className="pointer-events-none absolute
            left-4 top-4 z-[500] flex items-center
            gap-2 rounded-lg border border-white/60
            bg-white/95 px-4 py-2 shadow-sm
            backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="absolute inline-flex h-full
                w-full animate-ping rounded-full
                bg-secondary opacity-60
                motion-reduce:animate-none"
              />

              <span
                className="relative inline-flex h-2.5
                w-2.5 rounded-full bg-secondary"
              />
            </span>

            <span className="text-xs font-semibold text-primary">
              {EmbassiesData.items.length} Diplomatic Missions
            </span>
          </div>

          {/* Full Map Button */}
          <motion.a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={
              reduceMotion ? undefined : { y: -3 }
            }
            whileTap={
              reduceMotion ? undefined : { scale: 0.97 }
            }
            className="group absolute bottom-8 right-4
            z-[500] inline-flex items-center gap-3
            rounded-lg bg-primary px-5 py-3
            font-sans text-sm font-semibold
            text-white shadow-lg transition-colors
            hover:bg-[#173b60]"
          >
            {map.buttonText}

            <ArrowRight
              size={18}
              className="transition-transform duration-300
              group-hover:translate-x-1
              motion-reduce:transform-none"
            />
          </motion.a>
        </motion.div>
      </Container>
    </section>
  );
}
