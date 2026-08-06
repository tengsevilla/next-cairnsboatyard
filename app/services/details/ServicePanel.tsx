import Image from "next/image";
import type { TService } from "@/data/Services";
import { DivBoatMaintenanceDetails } from "./DivBoatMaintenanceDetails";
import { ListOtherServices } from "./ListOtherServices";
import { Gallery } from "@/components/Gallery";

/**
 * One service's content. This is a server component so every service's copy
 * ends up in the static HTML - previously only the active tab rendered, and
 * because the tab was chosen with useSearchParams the page prerendered as
 * "Loading..." with no service text at all.
 */
export function ServicePanel({ service }: { service: TService }) {
    return (
        <>
            <h2 className="text-4xl font-semibold mb-2">{service.name}</h2>
            <div className="text-gray-600">{service.details.description}</div>

            {service.name === "Boat Maintenance" && <DivBoatMaintenanceDetails />}
            {service.name === "Other Services" && <ListOtherServices />}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">
                <div>
                    <h2 className="text-4xl font-semibold mb-2">Benefits</h2>
                    <div className="text-gray-600 mb-4">{service.details.benefit}</div>
                    <div className="text-gray-600">
                        {service.details.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center gap-2 mb-2">
                                <span className="text-green-500">✔</span>
                                <span>{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex justify-center items-center">
                    <Image
                        src={service.imageUrl}
                        alt={`${service.name} at Cairns Boat Yard`}
                        // Sources are a mix of 3:4 and 4:3, so h-auto lets each
                        // photo keep its own ratio instead of being squashed.
                        className="rounded-lg shadow-md max-w-full h-auto"
                        width={500}
                        height={375}
                        sizes="500px"
                    />
                </div>
            </div>

            {service.gallery && service.gallery.length > 0 && (
                <div className="grid grid-cols-1 mt-4">
                    <Gallery items={service.gallery} description={service.galleryDescription} />
                </div>
            )}
        </>
    );
}
