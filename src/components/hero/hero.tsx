import { component$ } from "@builder.io/qwik";
import { Play, Palette, Handshake } from "lucide";
import { LucideIcon } from "../icons/lucide-icon";
import { Logo } from "../logo/logo";
import { CHANNEL_STATS, YOUTUBE_HANDLE, YOUTUBE_URL } from "~/constants";

export const Hero = component$(() => {
  return (
    <section class="relative min-h-screen overflow-hidden bg-hero-gradient pt-20">
      <div class="pointer-events-none absolute inset-0 bg-purple-glow" />
      <div class="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-trendy-500/20 blur-3xl" />
      <div class="pointer-events-none absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-pink-500/15 blur-3xl" />

      <div class="section-container relative flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center py-16 text-center lg:py-24">
        <div class="mb-8 animate-float">
          <Logo size="xl" showName={false} class="mx-auto" />
        </div>

        <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-trendy-400/30 bg-trendy-900/50 px-4 py-2 text-sm font-semibold text-trendy-200 backdrop-blur-sm">
          YouTube Shorts &amp; Kids Animations
        </div>

        <h1 class="font-display text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Welcome to{" "}
          <span class="gradient-text">TrendyToons</span>
        </h1>

        <p class="mt-6 max-w-2xl text-lg text-trendy-200 sm:text-xl">
          We mainly create YouTube Shorts — quick, colorful animations inspired
          by the games and shows kids love. Join our creative team or partner
          with us to reach millions of young fans.
        </p>

        <div class="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a href="#animators" class="btn-primary text-base">
            <LucideIcon icon={Palette} size={20} />
            Apply as Animator
          </a>
          <a href="#brands" class="btn-secondary text-base">
            <LucideIcon icon={Handshake} size={20} />
            Partner With Us
          </a>
        </div>

        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          class="group mt-12 flex items-center gap-3 rounded-2xl border border-trendy-600/40 bg-trendy-900/40 px-6 py-4 backdrop-blur-sm transition-all hover:border-trendy-400/60 hover:bg-trendy-900/60"
        >
          <div class="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 shadow-lg shadow-red-600/30 transition-transform group-hover:scale-110">
            <LucideIcon icon={Play} size={22} class="ml-0.5 text-white" />
          </div>
          <div class="text-left">
            <p class="text-sm font-medium text-trendy-300">Watch on YouTube</p>
            <p class="font-display text-lg font-bold">{YOUTUBE_HANDLE}</p>
          </div>
        </a>

        <div class="mt-16 grid w-full max-w-3xl grid-cols-3 gap-4 sm:gap-8">
          {CHANNEL_STATS.map((stat) => (
            <div key={stat.label} class="text-center">
              <p class="font-display text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </p>
              <p class="mt-1 text-sm text-trendy-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div class="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-trendy-950 to-transparent" />
    </section>
  );
});
