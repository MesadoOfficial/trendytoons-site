import { component$, useSignal, $ } from "@builder.io/qwik";
import { ExternalLink, Play, Smartphone, X } from "lucide";
import { LucideIcon } from "../icons/lucide-icon";
import {
  youtubeEmbedUrl,
  youtubeThumbnail,
  type YoutubeVideo,
} from "~/lib/youtube";

const shorts: YoutubeVideo[] = [
  {
    id: "kmZPd5aSkOY",
    url: "https://www.youtube.com/shorts/kmZPd5aSkOY",
    title: "Heart Drawing Challenge (Poppy Playtime x Sprunki)",
    category: "Poppy Playtime",
  },
  {
    id: "d3yDej4VhYo",
    url: "https://www.youtube.com/shorts/d3yDej4VhYo",
    title: "Papa He Hit me! (Animation Meme)",
    category: "Dandy's World",
  },
  {
    id: "JpvjCj1RLWw",
    url: "https://www.youtube.com/shorts/JpvjCj1RLWw",
    title: "Roblox Forsaken Slap",
    category: "Forsaken",
  },
  {
    id: "Xd4K7pwu4XE",
    url: "https://www.youtube.com/shorts/Xd4K7pwu4XE",
    title: "Watch What Happens When I Turn Off The Wifi",
    category: "Dandy's World",
  },
  {
    id: "_rbZ6vfYWAE",
    url: "https://www.youtube.com/shorts/_rbZ6vfYWAE",
    title: "Pianosaurus & Doey The Doughman's Past",
    category: "Poppy Playtime",
  },
];

export const ShortsSection = component$(() => {
  const activeShort = useSignal<YoutubeVideo | null>(null);

  const openShort = $((video: YoutubeVideo) => {
    activeShort.value = video;
  });

  const closeShort = $((event?: Event) => {
    event?.stopPropagation();
    activeShort.value = null;
  });

  return (
    <section id="shorts" class="relative py-24">
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-trendy-900/30 via-transparent to-transparent" />

      <div class="section-container relative">
        <div class="mx-auto max-w-3xl text-center">
          <span class="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-trendy-400">
            <LucideIcon icon={Smartphone} size={16} />
            YouTube Shorts
          </span>
          <h2 class="mt-3 font-display text-4xl font-bold sm:text-5xl">
            We Mainly Make{" "}
            <span class="gradient-text">Shorts</span>
          </h2>
          <p class="mt-6 text-lg text-trendy-200">
            Quick, colorful animations kids can binge in seconds. Shorts are our
            bread and butter — bite-sized stories inspired by the games and
            shows they love, posted all the time.
          </p>
        </div>

        <div class="mt-16 flex gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-5">
          {shorts.map((video) => (
            <button
              key={video.id}
              type="button"
              class="group w-44 shrink-0 overflow-hidden rounded-2xl border border-trendy-700/40 bg-trendy-900/40 text-left transition-all hover:border-trendy-500/50 hover:shadow-xl hover:shadow-trendy-900/50 sm:w-auto"
              onClick$={() => openShort(video)}
            >
              <div class="relative aspect-[9/16] overflow-hidden">
                <img
                  src={youtubeThumbnail(video.id)}
                  alt={video.title}
                  width={360}
                  height={640}
                  class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div class="absolute inset-0 bg-black/30 transition-opacity group-hover:bg-black/20" />
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                    <LucideIcon icon={Play} size={24} class="ml-0.5 text-white" />
                  </div>
                </div>
                <span class="absolute bottom-3 left-3 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
                  Short
                </span>
              </div>
              <div class="p-3">
                <p class="line-clamp-2 font-display text-sm font-bold leading-snug">
                  {video.title}
                </p>
                <p class="mt-1 text-xs text-trendy-400">{video.category}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeShort.value && (
        <div
          class="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeShort.value.title}
          onClick$={closeShort}
        >
          <div class="absolute inset-0 bg-trendy-950/90 backdrop-blur-sm" />

          <div
            class="relative z-10 flex max-h-[90vh] w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-trendy-600/40 bg-trendy-900 shadow-2xl shadow-black/50"
            onClick$={(event) => event.stopPropagation()}
          >
            <div class="flex items-start justify-between gap-3 border-b border-trendy-700/50 px-4 py-3">
              <div class="min-w-0">
                <p class="text-[10px] font-bold uppercase tracking-widest text-trendy-400">
                  YouTube Short
                </p>
                <h3 class="mt-1 line-clamp-2 font-display text-base font-bold text-white">
                  {activeShort.value.title}
                </h3>
              </div>
              <button
                type="button"
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-trendy-600/50 text-trendy-200 transition-colors hover:bg-trendy-800 hover:text-white"
                aria-label="Close short"
                onClick$={closeShort}
              >
                <LucideIcon icon={X} size={18} />
              </button>
            </div>

            <div class="aspect-[9/16] w-full bg-black">
              <iframe
                key={activeShort.value.id}
                src={youtubeEmbedUrl(activeShort.value)}
                title={activeShort.value.title}
                class="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullscreen
              />
            </div>

            <div class="flex justify-end border-t border-trendy-700/50 px-4 py-3">
              <a
                href={activeShort.value.url}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-sm font-semibold text-trendy-300 transition-colors hover:text-white"
              >
                <LucideIcon icon={ExternalLink} size={14} />
                Open on YouTube
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
