import { component$ } from "@builder.io/qwik";
import { Clapperboard, Gamepad2, Tv, Wand2 } from "lucide";
import { LucideIcon } from "../icons/lucide-icon";

const features = [
  {
    icon: Gamepad2,
    title: "Famous Games",
    description:
      "We reimagine popular game worlds with kid-friendly stories and vibrant animation.",
  },
  {
    icon: Tv,
    title: "Beloved Shows",
    description:
      "Original spin-offs and adventures inspired by the shows kids already love.",
  },
  {
    icon: Wand2,
    title: "100% Original",
    description:
      "Every frame is crafted by our team — fresh stories, unique characters, and playful humor.",
  },
  {
    icon: Clapperboard,
    title: "Studio Quality",
    description:
      "Professional animation pipelines built for speed without sacrificing polish.",
  },
];

export const About = component$(() => {
  return (
    <section id="about" class="relative py-24">
      <div class="section-container">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-sm font-bold uppercase tracking-widest text-trendy-400">
            What We Create
          </span>
          <h2 class="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Animations Kids{" "}
            <span class="gradient-text">Can't Stop Watching</span>
          </h2>
          <p class="mt-6 text-lg text-trendy-200">
            TrendyToons is a kids animation studio on YouTube. Shorts are what
            we do most — fast, funny, family-friendly clips inspired by the
            games and shows kids are obsessed with, plus longer videos and
            compilations along the way.
          </p>
        </div>

        <div class="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} class="card group text-center">
              <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-trendy-500 to-trendy-700 shadow-lg shadow-trendy-600/20 transition-transform group-hover:scale-110">
                <LucideIcon icon={feature.icon} size={26} class="text-white" />
              </div>
              <h3 class="font-display text-xl font-bold">{feature.title}</h3>
              <p class="mt-2 text-sm leading-relaxed text-trendy-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
