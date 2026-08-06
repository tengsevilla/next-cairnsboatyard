import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Home page call-to-action band.
 *
 * Server component - the depth and motion here are CSS only, so this costs no
 * client JS. The palette is the site's existing deep-navy + gold pairing; the
 * gold pill replaces a blue-on-darker-blue button that had the weakest contrast
 * of anything on the page despite being the primary conversion target.
 */
export function HomeCta() {
    return (
        <section className="relative isolate overflow-hidden bg-primary-dark text-white">
            {/* Brass hairlines top and bottom, brighter at the centre */}
            <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ffee73]/60 to-transparent"
            />
            <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ffee73]/25 to-transparent"
            />

            {/* Warm light pooling behind the content, so the band reads as lit
                rather than as a flat slab */}
            <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[140%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,238,115,0.18),transparent_65%)] blur-2xl"
            />

            {/* Fine diagonal grain for texture at low opacity */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[repeating-linear-gradient(135deg,#ffffff_0_1px,transparent_1px_10px)]"
            />

            <div className="container mx-auto flex flex-col items-center gap-6 px-6 py-10 text-center sm:py-12">
                <p className="max-w-2xl text-pretty text-2xl font-bold leading-[1.2] sm:text-3xl lg:text-4xl">
                    {/* The span is inline, so the sentence stays on one line where
                        there is room and the space is preserved either way. */}
                    <span className="font-medium italic tracking-wide text-[#ffee73]">
                        Interested?
                    </span>{" "}
                    Inquire about us today!
                </p>

                <Link
                    href="/contact"
                    className="group relative inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#ffee73] px-8 py-3 text-base font-semibold tracking-wide text-primary-dark transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffee73] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                    {/* The glow the original button intended: `group` lives on the
                        Link, so this sibling actually reacts to hover and focus. */}
                    <span
                        aria-hidden
                        className="absolute -inset-1 -z-10 rounded-full bg-gradient-to-r from-[#f2e9a3] via-[#ffee73] to-[#f2e9a3] opacity-50 blur-lg transition-all duration-300 group-hover:opacity-90 group-hover:blur-xl group-focus-visible:opacity-90"
                    />
                    Contact Us
                    <ArrowRight
                        aria-hidden
                        className="size-5 transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
                </Link>
            </div>
        </section>
    );
}
