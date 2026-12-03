import { useLocation } from "react-router-dom";
import mountainPavilion from "@/assets/decor-mountain-pavilion.png";
import clouds from "@/assets/decor-clouds.png";
import bamboo from "@/assets/decor-bamboo.png";
import mountains from "@/assets/decor-mountains.png";
import house from "@/assets/decor-house.png";
import { cn } from "@/lib/utils";

/**
 * Fixed, page-wide backdrop: the pale line-art village (or city) along the bottom of the screen,
 * the same artwork the landing page uses. Hidden on the landing page, which has its own scenes.
 */
export const ChineseDecorBackdrop = () => {
  const { pathname } = useLocation();
  if (pathname === "/" || pathname.startsWith("/demo/")) return null;
  const art = pathname.startsWith("/auth") ? "city" : "village";
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img
        src={`/landing/backgrounds/${art}-lineart.webp`}
        alt=""
        width={2048}
        height={1143}
        className="absolute bottom-0 left-1/2 w-[max(100vw,1100px)] max-w-none -translate-x-1/2 select-none opacity-[0.45] [mask-image:linear-gradient(to_top,black_45%,transparent_95%)] dark:opacity-[0.06]"
      />
    </div>
  );
};

/**
 * Inline decorative illustrations for the landing page sections.
 */
export const ChineseDecorInline = ({
  variant,
  className,
}: {
  variant: "bamboo" | "mountains" | "house" | "clouds" | "pavilion";
  className?: string;
}) => {
  const map = {
    bamboo: { src: bamboo, w: 512, h: 1024 },
    mountains: { src: mountains, w: 1024, h: 512 },
    house: { src: house, w: 768, h: 512 },
    clouds: { src: clouds, w: 1024, h: 512 },
    pavilion: { src: mountainPavilion, w: 1280, h: 1024 },
  } as const;
  const item = map[variant];
  return (
    <img
      src={item.src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      width={item.w}
      height={item.h}
      className={cn("pointer-events-none select-none", className)}
    />
  );
};
