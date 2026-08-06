"use client";

import { useState } from "react";
import clsx from "clsx";
import { DataServices } from "@/data/Services";
import { usePathname, useSearchParams } from "next/navigation";
import { DivBoatMaintenanceDetails } from "./DivBoatMaintenanceDetails";
import { ListOtherServices } from "./ListOtherServices";
import Image from "next/image";
import { Gallery } from "@/components/Gallery";


const TabsService = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // The URL picks the initial tab; clicking a tab overrides it without navigating.
    // Derived during render rather than in an effect, so there is no null first paint.
    const [selectedTab, setSelectedTab] = useState<string | null>(null);
    const activeTab = selectedTab ?? `${pathname}?service=${searchParams.get("service")}`;

    // Fall back to the first service so an unknown ?service= never renders a blank page.
    const activeService =
        DataServices.find((t) => t.url === activeTab) ?? DataServices[0];

    return (
        <div className="flex flex-col sm:flex-row w-full max-w-6xl mx-auto rounded-xl overflow-hidden sm:h-auto min-h-[700px]">
            {/* Tab List */}
            <div className="flex sm:flex-col bg-gray-100 p-2 sm:p-4 sm:min-w-[240px]">
                {DataServices.map((tab) => (
                    <button
                        key={tab.name}
                        onClick={() => setSelectedTab(tab.url)}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-4 rounded-md text-sm transition-all w-full justify-center sm:justify-start cursor-pointer",
                            activeTab === tab.url
                                ? "bg-white text-primary font-semibold shadow"
                                : "text-gray-600"
                        )}
                    >
                        {tab.icon}
                        <span className="hidden sm:inline text-md">{tab.name}</span>
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 p-4 sm:p-6">
                <h2 className="text-4xl font-semibold mb-2">{activeService.name}</h2>
                <div className="text-gray-600">{activeService.details.description}</div>

                {activeService.name === "Boat Maintenance" && <DivBoatMaintenanceDetails />}
                {activeService.name === "Other Services" && <ListOtherServices />}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">
                    <div>
                        <h2 className="text-4xl font-semibold mb-2">Benefits</h2>
                        <div className="text-gray-600 mb-4">{activeService.details.benefit}</div>
                        <div className="text-gray-600">
                            {activeService.details.benefits.map((benefit, index) => (
                                <div key={index} className="flex items-center gap-2 mb-2">
                                    <span className="text-green-500">✔</span>
                                    <span>{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex justify-center items-center">
                        {activeService.imageUrl && (
                            <Image
                                src={activeService.imageUrl}
                                alt={activeService.name}
                                // Sources are a mix of 3:4 and 4:3, so h-auto lets each
                                // photo keep its own ratio instead of being squashed.
                                className="rounded-lg shadow-md max-w-full h-auto"
                                width={500}
                                height={375}
                                sizes="500px"
                            />
                        )}
                    </div>
                </div>

                {
                    (activeService.gallery && activeService.gallery.length > 0) && (
                        <div className="grid grid-cols-1 mt-4">
                            <Gallery items={activeService.gallery} description={activeService.galleryDescription} />
                        </div>

                    )
                }
            </div>

        </div>
    );
};

export default TabsService;
