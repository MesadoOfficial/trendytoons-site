import { component$ } from "@builder.io/qwik";
import {
  BarChart3,
  Globe,
  Handshake,
  Mail,
  Megaphone,
  Send,
  Shield,
} from "lucide";
import { LucideIcon } from "../icons/lucide-icon";
import { CONTACT_EMAIL } from "~/constants";

const benefits = [
  {
    icon: Globe,
    title: "Massive Reach",
    description:
      "Tap into our growing audience of kids and families across YouTube.",
  },
  {
    icon: Megaphone,
    title: "Native Integration",
    description:
      "Your brand woven naturally into stories kids actually want to watch.",
  },
  {
    icon: BarChart3,
    title: "Measurable Impact",
    description:
      "Detailed analytics and reporting on views, engagement, and brand lift.",
  },
  {
    icon: Shield,
    title: "Brand Safe",
    description:
      "Family-friendly content with full creative review and approval process.",
  },
];

const partners = [
  "Toy Brands",
  "Game Studios",
  "Kids Apps",
  "Streaming Platforms",
  "Educational Brands",
  "Family Entertainment",
];

export const BrandsSection = component$(() => {
  const partnerMailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Brand Partnership Inquiry — TrendyToons")}&body=${encodeURIComponent("Hi TrendyToons team,\n\nWe're interested in collaborating with TrendyToons. Here are our details:\n\nCompany/Brand:\nContact Name:\nWebsite:\nPartnership Goals:\n\nLooking forward to connecting!")}`;

  return (
    <section id="brands" class="relative py-24">
      <div class="section-container">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-sm font-bold uppercase tracking-widest text-trendy-400">
            For Brands
          </span>
          <h2 class="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Let's Create Something{" "}
            <span class="gradient-text">Amazing Together</span>
          </h2>
          <p class="mt-6 text-lg text-trendy-200">
            Partner with TrendyToons to reach young audiences through
            entertaining, original animations. We offer sponsorships, product
            placements, co-branded content, and custom animated campaigns.
          </p>
        </div>

        <div class="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit.title} class="card text-center">
              <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-trendy-700/50">
                <LucideIcon
                  icon={benefit.icon}
                  size={24}
                  class="text-trendy-300"
                />
              </div>
              <h3 class="font-display text-lg font-bold">{benefit.title}</h3>
              <p class="mt-2 text-sm text-trendy-300">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div class="mt-12 flex flex-wrap items-center justify-center gap-3">
          {partners.map((partner) => (
            <span
              key={partner}
              class="rounded-full border border-trendy-600/40 bg-trendy-900/50 px-4 py-2 text-sm font-medium text-trendy-200"
            >
              {partner}
            </span>
          ))}
        </div>

        <div class="card mx-auto mt-16 max-w-2xl border-trendy-500/30 bg-trendy-900/60 p-8 text-center">
          <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-trendy-500 to-pink-500 shadow-lg">
            <LucideIcon icon={Handshake} size={28} class="text-white" />
          </div>
          <h3 class="font-display text-2xl font-bold">Start a Partnership</h3>
          <p class="mt-3 text-trendy-300">
            Tell us about your brand and goals. Our team will get back to you
            within 2 business days.
          </p>
          <a href={partnerMailto} class="btn-primary mt-8">
            <LucideIcon icon={Send} size={20} />
            Partner With Us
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
    </section>
  );
});
