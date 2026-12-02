import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  /** nhãn sticker nghiêng ở mép trên khung, như trang chủ */
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: LucideIcon;
  /** lớp màu cho tiêu đề (vd màu cấp HSK); mặc định đỏ cherry */
  titleClassName?: string;
  /** hiện Nanie nhỏ ở góc phải (ẩn trên điện thoại) */
  mascot?: boolean;
  /** nút, bộ lọc… nằm dưới phụ đề */
  children?: ReactNode;
  className?: string;
}

/**
 * Phần đầu trang dùng chung cho các trang con, cùng phong cách "sticker" với trang chủ:
 * khung trắng viền cherry 3px, gờ bóng cứng, nhãn nghiêng, tiêu đề Baloo 2, Nanie ở góc.
 */
const PageHero = ({ eyebrow, title, subtitle, icon: Icon, titleClassName, mascot = true, children, className }: PageHeroProps) => (
  <header
    className={cn(
      "relative mb-8 mt-6 rounded-xl border-[3px] border-edge bg-card px-5 pb-6 pt-7 shadow-[0_5px_0_hsl(var(--edge))] sm:px-8",
      eyebrow && "mt-9",
      className,
    )}
  >
    {eyebrow && (
      <span className="absolute -top-4 left-5 inline-block -rotate-3 whitespace-nowrap rounded-full border-2 border-edge bg-blush px-4 py-0.5 font-display text-sm font-extrabold text-edge sm:left-7 sm:text-base">
        {eyebrow}
      </span>
    )}
    <div className="flex items-end justify-between gap-6">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-3">
          {Icon && (
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-edge bg-secondary text-edge" aria-hidden="true">
              <Icon className="h-6 w-6" strokeWidth={2.4} />
            </span>
          )}
          <h1 className={cn("font-display text-3xl font-extrabold leading-tight text-edge md:text-4xl", titleClassName)}>{title}</h1>
        </div>
        {subtitle && <div className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted-foreground md:text-base">{subtitle}</div>}
        {children && <div className="mt-4">{children}</div>}
      </div>
      {mascot && (
        <img
          src="/landing/mascot/nanie-mascot-transparent.webp"
          alt=""
          aria-hidden="true"
          width={638}
          height={639}
          className="pointer-events-none -mb-3 -mt-10 hidden h-32 w-32 shrink-0 select-none md:block lg:h-36 lg:w-36"
        />
      )}
    </div>
  </header>
);

export default PageHero;
