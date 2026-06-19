import { component$ } from "@builder.io/qwik";
import type { IconNode, IconNodeChild } from "lucide";

export interface LucideIconProps {
  icon: IconNode;
  class?: string;
  size?: number;
  strokeWidth?: number;
}

function renderChild([tag, attrs]: IconNodeChild, key: number) {
  switch (tag) {
    case "path":
      return <path key={key} {...attrs} />;
    case "circle":
      return <circle key={key} {...attrs} />;
    case "rect":
      return <rect key={key} {...attrs} />;
    case "line":
      return <line key={key} {...attrs} />;
    case "polyline":
      return <polyline key={key} {...attrs} />;
    case "polygon":
      return <polygon key={key} {...attrs} />;
    default:
      return null;
  }
}

export const LucideIcon = component$<LucideIconProps>(
  ({ icon, class: className, size = 24, strokeWidth = 2 }) => {
    const [, defaultAttrs, children] = icon;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={(defaultAttrs.viewBox as string) ?? "0 0 24 24"}
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        stroke-width={strokeWidth}
        stroke-linecap="round"
        stroke-linejoin="round"
        class={className}
      >
        {children?.map((child, i) => renderChild(child, i))}
      </svg>
    );
  }
);
