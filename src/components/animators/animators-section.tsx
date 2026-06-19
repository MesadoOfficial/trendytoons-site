import { component$ } from "@builder.io/qwik";
import {
  CheckCircle2,
  Clock,
  Mail,
  Monitor,
  Palette,
  Send,
  Users,
} from "lucide";
import { LucideIcon } from "../icons/lucide-icon";
import { CONTACT_EMAIL } from "~/constants";

const requirements = [
  "Strong 2D animation skills (character acting, lip sync, timing)",
  "Experience with animation software (Toon Boom, Adobe Animate, etc.)",
  "Ability to match our colorful, kid-friendly art style",
  "Reliable turnaround — we publish on a weekly schedule",
  "Passion for games, shows, and content kids love",
];

const perks = [
  { icon: Users, text: "Join a growing creative team" },
  { icon: Clock, text: "Flexible remote work" },
  { icon: Monitor, text: "Consistent paid projects" },
  { icon: Palette, text: "Creative freedom within our style" },
];

export const AnimatorsSection = component$(() => {
  const applyMailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Animator Application — TrendyToons")}&body=${encodeURIComponent("Hi TrendyToons team,\n\nI'd love to apply as an animator. Please find my portfolio and details below:\n\nName:\nPortfolio/Reel:\nSoftware experience:\nAvailability:\n\nThank you!")}`;

  return (
    <section id="animators" class="relative py-24">
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-trendy-900/30 to-transparent" />

      <div class="section-container relative">
        <div class="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span class="text-sm font-bold uppercase tracking-widest text-trendy-400">
              For Animators
            </span>
            <h2 class="mt-3 font-display text-4xl font-bold sm:text-5xl">
              Animate With{" "}
              <span class="gradient-text">TrendyToons</span>
            </h2>
            <p class="mt-6 text-lg text-trendy-200">
              We're always looking for talented animators who can bring
              characters to life with energy and charm. If you love making kids
              smile through animation, we want to hear from you.
            </p>

            <ul class="mt-8 space-y-3">
              {requirements.map((req) => (
                <li key={req} class="flex items-start gap-3">
                  <LucideIcon
                    icon={CheckCircle2}
                    size={20}
                    class="mt-0.5 shrink-0 text-trendy-400"
                  />
                  <span class="text-trendy-200">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="apply" class="card border-trendy-500/30 bg-trendy-900/60 p-8">
            <h3 class="font-display text-2xl font-bold">Ready to Apply?</h3>
            <p class="mt-3 text-trendy-300">
              Send us your portfolio and reel. Include links to your best work
              and tell us about your animation experience.
            </p>

            <div class="mt-6 grid gap-3 sm:grid-cols-2">
              {perks.map((perk) => (
                <div
                  key={perk.text}
                  class="flex items-center gap-2 rounded-xl bg-trendy-800/40 px-4 py-3"
                >
                  <LucideIcon
                    icon={perk.icon}
                    size={18}
                    class="text-trendy-400"
                  />
                  <span class="text-sm font-medium text-trendy-100">
                    {perk.text}
                  </span>
                </div>
              ))}
            </div>

            <a href={applyMailto} class="btn-primary mt-8 w-full">
              <LucideIcon icon={Send} size={20} />
              Apply as Animator
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              class="mt-4 flex items-center justify-center gap-2 text-sm text-trendy-400 transition-colors hover:text-trendy-300"
            >
              <LucideIcon icon={Mail} size={16} />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});
