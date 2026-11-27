
"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { useState, type FormEvent } from "react";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ArrowRight,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

import { ContactData } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<string, LucideIcon> = {
  "map-pin": MapPin,
  phone: Phone,
  mail: Mail,
  clock: Clock,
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

const inputClassName = `
  min-h-[44px] w-full rounded-md
  border border-[#dce1e8] bg-white
  px-3.5 py-2.5 font-sans text-sm
  text-primary outline-none
  placeholder:text-[#64748b]
  transition-colors duration-300
  focus:border-secondary
  focus:ring-2 focus:ring-secondary/15
`;

export default function ContactSection() {
  const reduceMotion = useReducedMotion();

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const { subtitle, title, description, items, form, map } =
    ContactData;

  // Dynamic Google Maps URL
  const location = encodeURIComponent(map.location);

  const mapEmbedUrl =
    `https://maps.google.com/maps?q=${location}&t=&z=${map.zoom}&ie=UTF8&iwloc=&output=embed`;

  const mapLink =
    `https://www.google.com/maps/search/?api=1&query=${location}`;

  // Contact Form Submission
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const formElement = event.currentTarget;

    const formData = new FormData(formElement);

    const payload = Object.fromEntries(formData.entries());

    try {
      setStatus("submitting");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => null);
        setErrorMessage(error?.message || "Unable to send your enquiry. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      formElement.reset();
    } catch {
      setErrorMessage("Unable to send your enquiry. Please try again.");
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-24
      overflow-hidden bg-[#cbe2fc1a]
      section-spacing"
    >
      <Container>
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid
          items-stretch gap-6
          md:grid-cols-2
          lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)_minmax(0,1fr)]
          lg:gap-8"
        >
          {/* =========================
              LEFT CONTACT INFORMATION
          ========================== */}

          <motion.div
            variants={itemVariants}
            className="relative flex flex-col
            justify-center lg:border-r
            lg:border-primary/10 lg:pr-6"
          >
            <SectionHeader
              id="contact-title"
              subtitle={subtitle}
              title={title}
              description={description}
            />

            {/* Contact Details */}
            <div className="mt-6 flex flex-col gap-5">
              {items.map((item) => {
                const Icon = iconMap[item.icon] ?? MapPin;

                return (
                  <div
                    key={item.id}
                    className="group flex items-start gap-3"
                  >
                    {/* Icon */}
                    <div
                      className="flex h-10 w-10 shrink-0
                      items-center justify-center rounded-lg
                      bg-secondary/10 text-[#8b6416]
                      transition-colors duration-300
                      group-hover:bg-secondary
                      group-hover:text-primary"
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Details */}
                    <div className="min-w-0 flex-1">
                      <h3
                        className="mb-1 font-sans text-xs
                        font-semibold uppercase
                        tracking-wide text-primary"
                      >
                        {item.label}
                      </h3>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-words font-sans
                          text-sm leading-relaxed
                          text-[#526071] transition-colors
                          hover:text-[#8b6416]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p
                          className="font-sans text-sm
                          leading-relaxed text-[#526071]"
                        >
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* =========================
              CENTER CONTACT FORM
          ========================== */}

          <motion.div
            variants={itemVariants}
            className="flex h-full flex-col rounded-xl
            border border-[#e1e5eb] bg-[#f5f7fa]
            p-5 sm:p-6"
          >
            <h3
              className="mb-5 font-heading text-2xl
              font-bold text-primary"
            >
              {form.title}
            </h3>

            <form
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col gap-3.5"
            >
              {form.fields.map((field) => {
                const fieldId = `contact-${field.name}`;

                return (
                  <div key={field.name} className="relative">
                    <label
                      htmlFor={fieldId}
                      className="sr-only"
                    >
                      {field.placeholder.replace("*", "").trim()}
                    </label>

                    {field.type === "textarea" ? (
                      <textarea
                        id={fieldId}
                        name={field.name}
                        placeholder={field.placeholder}
                        required={field.required}
                        rows={4}
                        className={`${inputClassName}
                          min-h-[110px] resize-y`}
                      />
                    ) : field.type === "select" ? (
                      <div className="relative">
                        <select
                          id={fieldId}
                          name={field.name}
                          required={field.required}
                          defaultValue=""
                          className={`${inputClassName}
                            cursor-pointer appearance-none pr-10`}
                        >
                          <option value="" disabled>
                            {field.placeholder}
                          </option>

                          {field.options?.map((option) => (
                            <option
                              key={option}
                              value={option}
                            >
                              {option}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className="pointer-events-none
                          absolute right-3.5 top-1/2
                          -translate-y-1/2 text-primary"
                        />
                      </div>
                    ) : (
                      <input
                        id={fieldId}
                        name={field.name}
                        type={field.type}
                        placeholder={field.placeholder}
                        required={field.required}
                        autoComplete={
                          field.name === "fullName"
                            ? "name"
                            : field.name === "email"
                              ? "email"
                              : undefined
                        }
                        className={inputClassName}
                      />
                    )}
                  </div>
                );
              })}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === "submitting"}
                whileHover={
                  reduceMotion ? undefined : { y: -2 }
                }
                whileTap={
                  reduceMotion ? undefined : { scale: 0.98 }
                }
                className="group mt-auto inline-flex
                min-h-[46px] w-full cursor-pointer
                items-center justify-center gap-2.5
                rounded-md bg-linear-to-r
                from-[#e5b34e] via-[#f3d184]
                to-[#d6a23d] px-5 py-3
                font-sans text-sm font-bold text-primary
                shadow-sm transition-shadow duration-300
                hover:shadow-md
                disabled:cursor-not-allowed
                disabled:opacity-60"
              >
                <Send
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform
                  duration-300 group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                  motion-reduce:transform-none"
                />

                {status === "submitting"
                  ? "Sending..."
                  : form.buttonText}
              </motion.button>

              {/* Form Status */}
              <div aria-live="polite">
                {status === "success" && (
                  <p
                    className="rounded-md bg-green-50
                    px-3 py-2 text-sm text-green-700"
                  >
                    Your enquiry has been sent successfully.
                  </p>
                )}

                {status === "error" && (
                  <p
                    className="rounded-md bg-red-50
                    px-3 py-2 text-sm text-red-700"
                  >
                    {errorMessage}
                  </p>
                )}
              </div>
            </form>
          </motion.div>

          {/* =========================
              RIGHT GOOGLE MAP
          ========================== */}

          <motion.div
            variants={itemVariants}
            className="group flex h-full flex-col
            overflow-hidden rounded-xl
            border border-[#e1e5eb] bg-white
            md:col-span-2 lg:col-span-1"
          >
            {/* Google Maps Iframe */}
            <div
              className="relative min-h-[220px]
              flex-1 overflow-hidden bg-[#e9ece8]
              sm:min-h-[250px]"
            >
              <iframe
                src={mapEmbedUrl}
                title={`${map.title} - ${map.address}`}
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0
                h-full w-full border-0"
              />
            </div>

            {/* Location Information */}
            <div
              className="border-t border-[#e1e5eb]
              bg-[#faf8f5] p-5"
            >
              <div className="flex items-center gap-2">
                <MapPin
                  size={21}
                  strokeWidth={1.8}
                  className="shrink-0 text-[#8b6416]"
                  aria-hidden="true"
                />

                <h3
                  className="font-heading text-xl
                  font-bold text-primary"
                >
                  {map.title}
                </h3>
              </div>

              <p
                className="mt-2 font-sans text-sm
                leading-relaxed text-[#526071]"
              >
                {map.address}
              </p>

              {/* View Map Button */}
              <motion.a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={
                  reduceMotion ? undefined : { x: 3 }
                }
                className="group/link mt-4 inline-flex
                items-center gap-2 font-sans
                text-sm font-semibold text-[#8b6416]
                transition-colors hover:text-primary"
              >
                {map.buttonText}

                <ArrowRight
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform
                  duration-300
                  group-hover/link:translate-x-1
                  motion-reduce:transform-none"
                />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
