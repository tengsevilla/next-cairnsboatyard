import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

type PageBannerProps = {
    image: StaticImageData;
    title: string;
    /** e.g. "mb-0" on /services/details, which differs from the other banners. */
    className?: string;
};

/**
 * The banner hero shared by /services, /services/details, /gallery and /contact.
 *
 * The image was previously a CSS background, which meant the raw file was served
 * with no srcset and no WebP/AVIF. It is a next/image fill now so the optimizer
 * handles it.
 *
 * The old darkening was `background-color: rgba(0,0,0,0.3)` +
 * `background-blend-mode: darken`. That is exactly equivalent to the plain
 * `bg-black/30` overlay used here: with a pure black blend colour,
 * darken(0, Cs) = 0, so the composite reduces to
 *   Co = (1 - 0.3)·Cs + 0.3·0 = 0.7·Cs
 * which is what a normally-composited 30% black layer produces. Same pixels.
 */
export function PageBanner({ image, title, className }: PageBannerProps) {
    return (
        <section
            id="hero"
            className={cn(
                "relative isolate overflow-hidden w-[calc(100%-16px)] mx-auto mt-22 mb-8 h-[150px] rounded-lg flex items-center justify-center sm:justify-start pl-0 sm:pl-64 sm:h-[250px] sm:rounded-4xl sm:w-[calc(100%-400px)]",
                className
            )}
        >
            <Image
                src={image}
                alt=""
                fill
                priority
                sizes="(min-width: 640px) calc(100vw - 400px), calc(100vw - 16px)"
                className="object-cover object-center -z-10"
            />
            <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-black/30"
            />
            <h1
                className="text-white text-5xl font-bold"
                style={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)" }}
            >
                {title}
            </h1>
        </section>
    );
}
