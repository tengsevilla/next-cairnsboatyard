import Navbar from "@/components/Navbar";
import ImageHero from "@/public/hero-services-min-2.jpg";
import { PageBanner } from "@/components/PageBanner";
import { Footer } from "@/components/Footer";
import { DataServices } from "@/data/Services";
import { ServiceTabs } from "./ServiceTabs";
import { ServicePanel } from "./ServicePanel";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Service Details",
    description:
        "Detailed information on boat maintenance, docking, safety inspections, boat sales and other services at Cairns Boat Yard.",
    alternates: { canonical: "/services/details" },
    openGraph: {
        title: "Service Details | Cairns Boat Yard",
        description:
            "Detailed information on boat maintenance, docking, safety inspections, boat sales and other services at Cairns Boat Yard.",
        url: "/services/details",
    },
};

const slugOf = (url: string) => url.split("?service=")[1] ?? url;

export default function Page() {
    // Panels are built here, in a server component, so all five services' copy
    // is present in the prerendered HTML. ServiceTabs only decides which is shown.
    const tabs = DataServices.map((s) => ({
        name: s.name,
        slug: slugOf(s.url),
        icon: s.icon,
    }));
    const panels = DataServices.map((s) => <ServicePanel key={s.url} service={s} />);

    return (
        <Navbar>
            {/* mb-0 here, unlike the other banners which use mb-8 */}
            <PageBanner image={ImageHero} title="Service Details" className="mb-0" />
            <section className="px-4 py-8">
                <ServiceTabs tabs={tabs} panels={panels} />
            </section>

            {/* Footer with Contact Us */}
            <Footer />
        </Navbar>
    )
}
