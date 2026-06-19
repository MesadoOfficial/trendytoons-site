import { component$, useSignal, $ } from "@builder.io/qwik";
import { ExternalLink, Play, X } from "lucide";
import { LucideIcon } from "../icons/lucide-icon";
import {
  youtubeEmbedUrl,
  youtubeThumbnail,
  type YoutubeVideo,
} from "~/lib/youtube";

const videos: YoutubeVideo[] = [
  {
    id: "J8Wdy03UYFs",
    url: "https://www.youtube.com/watch?v=J8Wdy03UYFs&t=39s",
    title: "TOP 25 Dandy's World Animations",
    category: "Dandy's World",
    start: 39,
  },
  {
    id: "e_DwC-wugOc",
    url: "https://www.youtube.com/watch?v=e_DwC-wugOc",
    title: "TOP 250 Dandy's World Animations",
    category: "Dandy's World",
  },
  {
    id: "aEV_biISh0A",
    url: "https://www.youtube.com/watch?v=aEV_biISh0A",
    title: "TOP 25 Forsaken Animations",
    category: "Forsaken",
  },
  {
    id: "nc8zjkNUFLU",
    url: "https://www.youtube.com/watch?v=nc8zjkNUFLU",
    title: "TOP 10 Forsaken Animations",
    category: "Forsaken",
  },
  {
    id: "S9EhoJHtPUc",
    url: "https://www.youtube.com/watch?v=S9EhoJHtPUc",
    title: "TOP 25 Dandy's World Animations",
    category: "Dandy's World",
  },
  {
    id: "r0U1I_r0ssA",
    url: "https://www.youtube.com/watch?v=r0U1I_r0ssA",
    title: "Dandy's World Origin Story",
    category: "Dandy's World",
  },
  {
    id: "FPdAL2XG9Zc",
    url: "https://www.youtube.com/watch?v=FPdAL2XG9Zc",
    title: "Daily Life of Rainbow Friends",
    category: "Rainbow Friends",
  },
  {
    id: "vLlvCIBMXrw",
    url: "https://www.youtube.com/watch?v=vLlvCIBMXrw",
    title: "TOP 120 Dandy's World Animations",
    category: "Dandy's World",
  },
];

export const Showcase = component$(() => {
  const activeVideo = useSignal<YoutubeVideo | null>(null);

  const openVideo = $((video: YoutubeVideo) => {
    activeVideo.value = video;
  });

  const closeVideo = $((event?: Event) => {
    event?.stopPropagation();
    activeVideo.value = null;
  });

  return (
    <section id="showcase" class="relative py-24">
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-trendy-900/20 to-transparent" />

      <div class="section-container relative">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-sm font-bold uppercase tracking-widest text-trendy-400">
            Long-Form Videos
          </span>
          <h2 class="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Featured <span class="gradient-text">Compilations</span>
          </h2>
          <p class="mt-6 text-lg text-trendy-200">
            Alongside our shorts, we also drop longer animations and top
            compilations — packed with the same energy kids love.
          </p>
        </div>

        <div class="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((video) => (
            <button
              key={video.id}
              type="button"
              class="group overflow-hidden rounded-2xl border border-trendy-700/40 bg-trendy-900/40 text-left transition-all hover:border-trendy-500/50 hover:shadow-xl hover:shadow-trendy-900/50"
              onClick$={() => openVideo(video)}
            >
              <div class="relative aspect-video overflow-hidden">
                <img
                  src={youtubeThumbnail(video.id)}
                  alt={video.title}
                  width={480}
                  height={360}
                  class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div class="absolute inset-0 bg-black/30 transition-opacity group-hover:bg-black/20" />
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                    <LucideIcon icon={Play} size={28} class="ml-1 text-white" />
                  </div>
                </div>
                <span class="absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {video.category}
                </span>
              </div>
              <div class="p-4">
                <h3 class="line-clamp-2 font-display text-base font-bold leading-snug">
                  {video.title}
                </h3>
                <p class="mt-2 flex items-center gap-1 text-sm text-trendy-400">
                  <LucideIcon icon={Play} size={14} />
                  Watch now
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeVideo.value && (
        <div
          class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.value.title}
          onClick$={closeVideo}
        >
          <div class="absolute inset-0 bg-trendy-950/90 backdrop-blur-sm" />

          <div
            class="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-trendy-600/40 bg-trendy-900 shadow-2xl shadow-black/50"
            onClick$={(event) => event.stopPropagation()}
          >
            <div class="flex items-start justify-between gap-4 border-b border-trendy-700/50 px-4 py-3 sm:px-5">
              <div class="min-w-0">
                <p class="text-xs font-semibold uppercase tracking-widest text-trendy-400">
                  {activeVideo.value.category}
                </p>
                <h3 class="mt-1 truncate font-display text-lg font-bold text-white sm:text-xl">
                  {activeVideo.value.title}
                </h3>
              </div>
              <button
                type="button"
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-trendy-600/50 text-trendy-200 transition-colors hover:bg-trendy-800 hover:text-white"
                aria-label="Close video"
                onClick$={closeVideo}
              >
                <LucideIcon icon={X} size={20} />
              </button>
            </div>

            <div class="aspect-video w-full bg-black">
              <iframe
                key={activeVideo.value.id}
                src={youtubeEmbedUrl(activeVideo.value)}
                title={activeVideo.value.title}
                class="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullscreen
              />
            </div>

            <div class="flex justify-end border-t border-trendy-700/50 px-4 py-3 sm:px-5">
              <a
                href={activeVideo.value.url}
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
