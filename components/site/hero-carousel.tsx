"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { ArrowButton, Container, RisingWords, contactHref } from "./ui";

const slides = [
  {
    label: "Our purpose",
    title: "A fair chance for every child and community",
    text: "APPRENTICE supports education, skills, health and clean water so that families in South Sudan can build a future of their own.",
    action: "Donate",
    topic: "donate",
    image: "/child-right.jpg",
    alt: "Two smiling girls holding a cardboard sign that says Hope",
    focus: "24%",
    focusSmall: "49%",
  },
  {
    label: "Education",
    title: "Keeping children in school",
    text: "School supplies, tutoring and scholarship opportunities for the children who need them most.",
    action: "Support education",
    topic: "donate",
    image: "/16192535022-min.jpg",
    alt: "A group of schoolchildren in uniform, smiling and waving",
    focus: "0%",
    focusSmall: "46%",
  },
  {
    label: "Clean water",
    title: "Safe water that a community runs itself",
    text: "We help install water systems in rural areas and teach communities how to look after them.",
    action: "Support clean water",
    topic: "donate",
    image: "/6621760575653donations-img-11.jpg",
    alt: "Clean water running from a tap into a cupped hand",
    focus: "20%",
    focusSmall: "50%",
  },
  {
    label: "Women",
    title: "Women earning on their own terms",
    text: "Financial literacy, business training and small loans for women starting or growing a business.",
    action: "Partner with us",
    topic: "partner",
    image: "/Teen Mums Photo 1.jpg",
    alt: "Two young women smiling with their arms around each other",
    focus: "22%",
    focusSmall: "54%",
  },
];

const iconButton =
  "grid size-11 place-items-center rounded-full border border-white/30 transition-colors hover:border-white hover:bg-white hover:text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky";

export function HeroCarousel() {
  // `previous` stays visible underneath while the new photo opens over it.
  const [{ active, previous }, setSlide] = useState<{
    active: number;
    previous: number | null;
  }>({ active: 0, previous: null });
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  const step = (by: number) =>
    setSlide((now) => ({
      active: (now.active + by + slides.length) % slides.length,
      previous: now.active,
    }));

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="What APPRENTICE does"
      className="hero-carousel relative flex h-[clamp(640px,calc(100svh-110px),740px)] lg:h-[clamp(540px,calc(100svh-200px),640px)] touch-pan-y flex-col justify-end overflow-hidden bg-brand-ink"
      data-paused={paused}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const moved = e.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
      }}
    >
      {/* Isolated, so a photo on its way in never covers the words. */}
      <div className="hero-depth absolute inset-0 isolate">
        {slides.map((slide, index) => (
          <div
            key={slide.label}
            data-state={
              index === active
                ? previous === null
                  ? "first"
                  : "active"
                : index === previous
                  ? "previous"
                  : "hidden"
            }
            className="hero-backdrop absolute inset-0"
          >
            {/* The photos are not wide enough to fill the screen, so a blurred
                copy fills it and the sharp one blends in over the top. */}
            <Image
              src={slide.image}
              alt=""
              fill
              sizes="200px"
              loading="eager"
              className="scale-125 object-cover blur-2xl"
            />
            <div className="hero-photo absolute inset-x-0 top-0 h-[72%] overflow-hidden lg:left-auto lg:h-full lg:w-[68%]">
              <Image
                src={slide.image}
                alt={index === active ? slide.alt : ""}
                fill
                priority={index === 0}
                loading={index === 0 ? undefined : "eager"}
                sizes="(min-width: 1024px) 100vw, 900px"
                style={
                  {
                    "--focus": slide.focus,
                    "--focus-small": slide.focusSmall,
                  } as CSSProperties
                }
                className="object-cover [object-position:var(--focus-small)_50%] lg:[object-position:var(--focus)_50%]"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Tints that keep the menu and the words readable on any photo. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand-ink/80 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-gradient-to-r from-brand-ink/80 via-brand-ink/55 via-35% to-transparent to-65% lg:block"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-ink/75 via-45% to-transparent to-75% lg:via-brand-ink/30 lg:via-30% lg:to-60%"
      />

      <Container className="relative pb-6 sm:pb-10">
        {/* Slides share one grid cell, so nothing jumps when they change. */}
        <div className="grid">
          {slides.map((slide, index) => {
            const Title = index === 0 ? "h1" : "h2";
            return (
              <div
                key={slide.label}
                role="group"
                aria-roledescription="slide"
                aria-label={`${slide.label}, ${index + 1} of ${slides.length}`}
                data-active={index === active}
                inert={index !== active}
                className="hero-slide col-start-1 row-start-1 max-w-[680px] self-end lg:max-w-[460px] xl:max-w-[680px]"
              >
                <Title className="text-balance text-[2.5rem] font-semibold leading-[1.08] tracking-tight sm:text-[3.5rem] xl:text-[4.5rem]">
                  <RisingWords text={slide.title} />
                </Title>
                <p className="mt-4 max-w-[540px] leading-relaxed text-white/90 sm:mt-6 sm:text-lg">
                  {slide.text}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-8">
                  <ArrowButton href={contactHref(slide.topic)}>
                    {slide.action}
                  </ArrowButton>
                  <Link
                    href="/#programs"
                    className="py-2 font-semibold underline decoration-brand-sky decoration-2 underline-offset-8 hover:text-brand-sky"
                  >
                    See our programs
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 sm:absolute sm:bottom-10 sm:right-8 sm:mt-0">
          {/* An unseen timer: when its animation ends, the slide moves on. */}
          <span
            key={active}
            aria-hidden
            className="hero-timer pointer-events-none absolute size-px opacity-0"
            onAnimationEnd={() => step(1)}
          />
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={paused ? "Play slides" : "Pause slides"}
              onClick={() => setPaused(!paused)}
              className={`${iconButton} motion-reduce:hidden`}
            >
              {paused ? (
                <Play aria-hidden className="size-[18px]" />
              ) : (
                <Pause aria-hidden className="size-[18px]" />
              )}
            </button>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => step(-1)}
              className={iconButton}
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => step(1)}
              className={iconButton}
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
}
