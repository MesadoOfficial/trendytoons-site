import { component$ } from "@builder.io/qwik";
import { Mail, Youtube } from "lucide";
import { LucideIcon } from "../icons/lucide-icon";
import { Logo } from "../logo/logo";
import { CONTACT_EMAIL, YOUTUBE_HANDLE, YOUTUBE_URL } from "~/constants";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Shorts", href: "#shorts" },
  { label: "Animators", href: "#animators" },
  { label: "Brands", href: "#brands" },
  { label: "Videos", href: "#showcase" },
];

export const Footer = component$(() => {
  return (
    <footer class="border-t border-trendy-800/50 bg-trendy-950 py-16">
      <div class="section-container">
        <div class="grid gap-12 md:grid-cols-3">
          <div>
            <a href="#" class="inline-flex">
              <Logo size="md" />
            </a>
            <p class="mt-4 max-w-xs text-sm leading-relaxed text-trendy-400">
              Original kids animations inspired by the games and shows they
              love. Made with love for young audiences everywhere.
            </p>
          </div>

          <div>
            <h4 class="font-display font-bold text-trendy-200">Quick Links</h4>
            <ul class="mt-4 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    class="text-sm text-trendy-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 class="font-display font-bold text-trendy-200">Get in Touch</h4>
            <div class="mt-4 space-y-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                class="flex items-center gap-2 text-sm text-trendy-400 transition-colors hover:text-white"
              >
                <LucideIcon icon={Mail} size={16} />
                {CONTACT_EMAIL}
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2 text-sm text-trendy-400 transition-colors hover:text-white"
              >
                <LucideIcon icon={Youtube} size={16} />
                {YOUTUBE_HANDLE}
              </a>
            </div>
          </div>
        </div>

        <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-trendy-800/50 pt-8 sm:flex-row">
          <p class="text-sm text-trendy-500">
            &copy; {new Date().getFullYear()} TrendyToons. All rights reserved.
          </p>
          <p class="text-sm text-trendy-500">
            Animations are original works inspired by popular culture.
          </p>
        </div>
      </div>
    </footer>
  );
});
