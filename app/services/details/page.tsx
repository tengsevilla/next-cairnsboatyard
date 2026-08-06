import Navbar from "@/components/Navbar";
import ImageHero from "@/public/hero-services-min-2.jpg";
import TabsService from "./TabsService";
import { PageBanner } from "@/components/PageBanner";
import { Footer } from "@/components/Footer";
import { Suspense } from "react";
import type { Metadata } from "next";

// Derived from this page's own <h1>.
export const metadata: Metadata = {
    title: "Service Details",
    description:
        "Detailed information on boat maintenance, docking, safety inspections, boat sales and other services at Cairns Boat Yard.",
};

export default function Page() {
    return (
        <Navbar>
            {/* mb-0 here, unlike the other banners which use mb-8 */}
            <PageBanner image={ImageHero} title="Service Details" className="mb-0" />
            <section className="px-4 py-8">
                <Suspense fallback={<div>Loading...</div>}>
                    <TabsService />
                </Suspense>

            </section>

            {/* Footer with Contact Us */}
            <Footer />
        </Navbar>
    )
}