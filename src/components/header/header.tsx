import { component$, useSignal, $ } from "@builder.io/qwik";
import { Menu, X } from "lucide";
import { LucideIcon } from "../icons/lucide-icon";
import { Logo } from "../logo/logo";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Shorts", href: "#shorts" },
  { label: "Animators", href: "#animators" },
  { label: "Brands", href: "#brands" },
  { label: "Videos", href: "#showcase" },
];

export const Header = component$(() => {
  const menuOpen = useSignal(false);

  const toggleMenu = $(() => {
    menuOpen.value = !menuOpen.value;
  });

  const closeMenu = $(() => {
    menuOpen.value = false;
  });

  return (
    <header class="fixed inset-x-0 top-0 z-50 border-b border-trendy-800/50 bg-trendy-950/80 backdrop-blur-lg">
      <div class="section-container flex h-16 items-center justify-between lg:h-20">
        <a href="#" class="flex items-center">
          <Logo size="md" />
        </a>

        <nav class="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              class="text-sm font-semibold text-trendy-200 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a href="#apply" class="btn-primary !py-2.5 !text-sm">
            Join Us
          </a>
        </nav>

        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-lg border border-trendy-700/50 text-trendy-200 md:hidden"
          onClick$={toggleMenu}
          aria-label={menuOpen.value ? "Close menu" : "Open menu"}
        >
          <LucideIcon icon={menuOpen.value ? X : Menu} size={22} />
        </button>
      </div>

      {menuOpen.value && (
        <nav class="border-t border-trendy-800/50 bg-trendy-950/95 px-4 py-4 md:hidden">
          <div class="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                class="rounded-lg px-4 py-3 font-semibold text-trendy-200 transition-colors hover:bg-trendy-900 hover:text-white"
                onClick$={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#apply"
              class="btn-primary mt-2 text-center"
              onClick$={closeMenu}
            >
              Join Us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
});
