import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ImageHero from "@/public/hero-services-min-2.jpg";
import PhotoGallery, { Slide } from "./PhotoGallery";
import { PageBanner } from "@/components/PageBanner";
import { Badge } from "@/components/ui/badge";
import fs from 'fs';
import path from 'path';
import type { Metadata } from "next";

// Derived from this page's own <h2> and intro paragraph.
export const metadata: Metadata = {
    title: "Gallery",
    description:
        "Discover more about our facilities and equipment through our photo gallery.",
    alternates: { canonical: "/gallery" },
    openGraph: {
        title: "Gallery | Cairns Boat Yard",
        description:
            "Discover more about our facilities and equipment through our photo gallery.",
        url: "/gallery",
    },
};


export default function Page() {

    const dir = path.join(process.cwd(), 'public/facility');
    const files = fs.readdirSync(dir).filter(file => /\.(jpe?g|png)$/i.test(file));

    // "Photo 1"..."Photo 19" told screen readers and image search nothing. The
    // filenames carry no subject either, so this is a generic but accurate
    // description of what the gallery shows.
    const slides: Slide[] = files.map((file, index) => {
        return {
            src: `/facility/${file}`,
            alt: `Cairns Boat Yard facility and equipment, photo ${index + 1} of ${files.length}`,
        };
    });

    return (
        <Navbar>
            <PageBanner image={ImageHero} title="Gallery" />
            <section className="py-4">
                <div className="container mx-auto flex flex-col items-center gap-16 lg:px-16">
                    <div className="text-center">
                        <Badge variant="secondary" className="mb-6">
                            Photo Collection
                        </Badge>
                        <h2 className="mb-3 text-pretty text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6 lg:max-w-3xl lg:text-5xl">
                            Our Facilities<br />
                            and Equipments
                        </h2>
                        <p className="mb-8 text-muted-foreground md:text-base lg:max-w-2xl lg:text-lg">
                            Discover more about our facilities and equipment through our photo gallery.
                        </p>

                    </div>
                </div>
            </section>

            <section className="pt-2 pb-8 px-4 container mx-auto flex flex-col items-center gap-16 lg:px-8">
                <PhotoGallery slides={slides} />
            </section>
            {/* Footer with Contact Us */}
            <Footer />
        </Navbar>
    )
}