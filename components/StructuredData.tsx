import { DataCompany } from "@/data/Contact";

const SITE_URL = "https://www.cairnsboatyard.com.au";

/**
 * LocalBusiness JSON-LD for Google's local results and knowledge panel.
 *
 * Every value here mirrors something already published on the site
 * (data/Contact.ts, the footer's opening hours, the Google Maps link's
 * coordinates) - nothing is invented.
 *
 * Deliberately NOT included: aggregateRating / review markup. The reviews in
 * data/Reviews.ts were collected on Google, and marking up reviews sourced from
 * another platform as first-party breaks Google's structured data guidelines
 * and risks a manual action.
 */
export function StructuredData() {
    const data = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#business`,
        name: "Cairns Boat Yard",
        description:
            "Full-service marine facility in Cairns offering boat maintenance, antifouling, docking and swing moorings, safety inspections and boat sales.",
        url: `${SITE_URL}/home`,
        telephone: DataCompany.contact,
        email: DataCompany.email,
        image: `${SITE_URL}/og-boat-yard.png`,
        logo: `${SITE_URL}/logo.png`,
        address: {
            "@type": "PostalAddress",
            streetAddress: "69 Lee Yan Road",
            addressLocality: "East Trinity",
            addressRegion: "QLD",
            postalCode: "4871",
            addressCountry: "AU",
        },
        geo: {
            // From the coordinates in DataCompany.mapLink.
            "@type": "GeoCoordinates",
            latitude: -16.9580501,
            longitude: 145.7981581,
        },
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "07:00",
                closes: "17:00",
            },
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Saturday", "Sunday"],
                opens: "08:00",
                closes: "12:00",
            },
        ],
        sameAs: [DataCompany.facebook],
        hasMap: DataCompany.mapLink,
        areaServed: {
            "@type": "Place",
            name: "Cairns and Far North Queensland",
        },
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Marine Services",
            itemListElement: [
                "Boat Maintenance",
                "Docking Services",
                "Safety Inspection",
                "Boat Sales",
                "Other Services",
            ].map((name) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name },
            })),
        },
    };

    return (
        <script
            type="application/ld+json"
            // Values are project constants, not user input.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    );
}
