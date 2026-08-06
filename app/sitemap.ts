import type { MetadataRoute } from "next";

const BASE_URL = "https://www.cairnsboatyard.com.au";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    return [
        { url: `${BASE_URL}/home`, lastModified, changeFrequency: "monthly", priority: 1 },
        { url: `${BASE_URL}/services`, lastModified, changeFrequency: "monthly", priority: 0.8 },
        { url: `${BASE_URL}/services/details`, lastModified, changeFrequency: "monthly", priority: 0.7 },
        { url: `${BASE_URL}/gallery`, lastModified, changeFrequency: "monthly", priority: 0.6 },
        { url: `${BASE_URL}/contact`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    ];
}
