import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Hero } from "~/components/hero/hero";
import { About } from "~/components/about/about";
import { ShortsSection } from "~/components/shorts/shorts-section";
import { AnimatorsSection } from "~/components/animators/animators-section";
import { BrandsSection } from "~/components/brands/brands-section";
import { Showcase } from "~/components/showcase/showcase";
import { Testimonials } from "~/components/testimonials/testimonials";

export default component$(() => {
  return (
    <>
      <Hero />
      <About />
      <ShortsSection />
      <AnimatorsSection />
      <BrandsSection />
      <Showcase />
      <Testimonials />
    </>
  );
});

export const head: DocumentHead = {
  title: "TrendyToons — Kids Animation YouTube Channel",
  meta: [
    {
      name: "description",
      content:
        "TrendyToons creates original kids animations inspired by famous games and shows. Apply as an animator or partner with us for brand collaborations.",
    },
    {
      property: "og:title",
      content: "TrendyToons — Kids Animation YouTube Channel",
    },
    {
      property: "og:description",
      content:
        "Original animations for kids. Join our team of animators or collaborate with us as a brand.",
    },
    {
      name: "theme-color",
      content: "#2e1065",
    },
  ],
};
