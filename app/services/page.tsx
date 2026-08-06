import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import ImageHero from "@/public/hero-services-min-2.jpg";
import { PageBanner } from "@/components/PageBanner";
import { CardService } from "./CardService";
import { DataServices } from "@/data/Services";
import type { Metadata } from "next";

// Derived from this page's own <h1>/<h2> and intro paragraph.
export const metadata: Metadata = {
    title: "Services",
    description:
        "At Cairns Boat Yard, our commitment is to provide a seamless and enjoyable experience for every boat owner. Explore our comprehensive range of boatyard services.",
    alternates: { canonical: "/services" },
    openGraph: {
        title: "Services | Cairns Boat Yard",
        description:
            "Explore our comprehensive range of boatyard services, designed to meet all your boating needs.",
        url: "/services",
    },
};

export default function Page() {
    return (
        <Navbar>
            <PageBanner image={ImageHero} title="Services" />

            <section className="py-4">
                <div className="container mx-auto flex flex-col items-center gap-16 lg:px-16">
                    <div className="text-center">
                        <Badge variant="secondary" className="mb-6">
                            Our Services
                        </Badge>
                        <h2 className="mb-3 text-pretty text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6 lg:max-w-3xl lg:text-5xl">
                            Boat Maintenance<br />
                            and Services
                        </h2>
                        <p className="mb-8 text-muted-foreground md:text-base lg:max-w-2xl lg:text-lg">
                        At Cairns Boat Yard, our commitment is to provide a seamless and enjoyable experience for every boat owner. Explore our comprehensive range of boatyard services, meticulously designed to meet all your boating needs with the utmost convenience, quality, and care. We look forward to assisting you with your boating requirements.
                        </p>

                    </div>
                </div>
                <div className="container mx-auto flex flex-col items-center gap-16 lg:px-16 pb-16">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                        {
                            DataServices.map((service, index) => (
                                <CardService item={service} key={index} />
                            ))
                        }

                    </div>
                </div>
            </section>
            {/* Footer with Contact Us */}
            <Footer />
        </Navbar>
    )
}