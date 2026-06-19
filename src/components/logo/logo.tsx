import { component$ } from "@builder.io/qwik";
import { LOGO_SRC } from "~/constants";

type LogoProps = {
  size?: "sm" | "md" | "lg" | "xl";
  showName?: boolean;
  class?: string;
};

const sizeClasses = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
  lg: "h-16 w-16",
  xl: "h-28 w-28",
};

export const Logo = component$<LogoProps>(
  ({ size = "md", showName = true, class: className = "" }) => {
    return (
      <span class={`inline-flex items-center gap-2.5 ${className}`}>
        <img
          src={LOGO_SRC}
          alt="TrendyToons logo"
          width={112}
          height={112}
          class={`${sizeClasses[size]} shrink-0 rounded-xl object-cover shadow-lg shadow-trendy-600/30 ring-2 ring-trendy-400/20`}
        />
        {showName && (
          <span class="font-display text-xl font-bold tracking-tight">
            Trendy<span class="text-trendy-400">Toons</span>
          </span>
        )}
      </span>
    );
  },
);
