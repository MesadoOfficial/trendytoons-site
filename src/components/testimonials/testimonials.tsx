import { component$ } from "@builder.io/qwik";
import { Heart, MessageCircle } from "lucide";
import { LucideIcon } from "../icons/lucide-icon";

const testimonials = [
  {
    author: "KathrinalouLindo",
    comment: "I love you too and you have to go back home pebbles ❤️",
    video: "POV: Taking Pebble on a Walk",
  },
  {
    author: "TetiSetiawati",
    comment: "Jax is so good",
    video: "Petting Baby Jax",
  },
  {
    author: "TetiSetiawati",
    comment: "I like him ❤",
    video: "Petting Baby Jax",
  },
  {
    author: "Saharostovars",
    comment: "I love this ❤❤❤❤",
    video: "Watch What Happens When I Turn Off The Wifi",
  },
  {
    author: "Sally Arnoldo",
    comment: "I love it ❤❤❤❤❤",
    video: "Petting Baby Jax",
  },
  {
    author: "Roselle Santos",
    comment: "I love your videos ❤️❤️❤️",
    video: "The Trio PebScoob",
  },
  {
    author: "AdamPerfect",
    comment: "I love it",
    video: "The Trio PebScoob",
  },
];

export const Testimonials = component$(() => {
  return (
    <section id="fans" class="relative py-24">
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-trendy-900/25 to-transparent" />

      <div class="section-container relative">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-sm font-bold uppercase tracking-widest text-trendy-400">
            From Our Fans
          </span>
          <h2 class="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Kids & Families{" "}
            <span class="gradient-text">Love Our Animations</span>
          </h2>
          <p class="mt-6 text-lg text-trendy-200">
            Real comments from viewers who keep coming back for more colorful,
            funny, and heartwarming stories.
          </p>
        </div>

        <div class="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={`${item.author}-${item.comment}`}
              class="card flex flex-col"
            >
              <div class="mb-4 flex items-center gap-2 text-trendy-400">
                <LucideIcon icon={Heart} size={18} class="text-pink-400" />
                <LucideIcon icon={MessageCircle} size={16} />
              </div>

              <blockquote class="flex-1 text-base leading-relaxed text-trendy-100">
                “{item.comment}”
              </blockquote>

              <footer class="mt-5 border-t border-trendy-700/40 pt-4">
                <p class="font-display font-bold text-white">@{item.author}</p>
                <p class="mt-1 text-sm text-trendy-400">{item.video}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});
