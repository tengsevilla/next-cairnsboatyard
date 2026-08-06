"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import clsx from "clsx";

type Tab = { name: string; slug: string; icon: ReactNode };

const subscribe = (onChange: () => void) => {
    window.addEventListener("popstate", onChange);
    return () => window.removeEventListener("popstate", onChange);
};
const getClientSearch = () => window.location.search;
// Deliberately NOT useSearchParams(): in a statically generated route that
// bails the whole subtree out of prerendering, which is why this page used to
// ship "Loading..." to crawlers instead of any service copy. useSyncExternalStore
// gives a server snapshot instead, so all panels render into the HTML and the
// client picks the active one after hydration.
const getServerSearch = () => "";

export function ServiceTabs({ tabs, panels }: { tabs: Tab[]; panels: ReactNode[] }) {
    const search = useSyncExternalStore(subscribe, getClientSearch, getServerSearch);
    // Clicking a tab overrides the URL without navigating, matching the old behaviour.
    const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

    const urlSlug = new URLSearchParams(search).get("service");
    const indexOf = (slug: string | null) =>
        slug ? tabs.findIndex((t) => t.slug === slug) : -1;

    // Unknown or missing ?service= falls back to the first service rather than
    // rendering nothing.
    const activeIndex = [indexOf(selectedSlug), indexOf(urlSlug)].find((i) => i >= 0) ?? 0;

    return (
        <div className="flex flex-col sm:flex-row w-full max-w-6xl mx-auto rounded-xl overflow-hidden sm:h-auto min-h-[700px]">
            {/* Tab List */}
            <div
                role="tablist"
                aria-label="Services"
                className="flex sm:flex-col bg-gray-100 p-2 sm:p-4 sm:min-w-[240px]"
            >
                {tabs.map((tab, index) => (
                    <button
                        key={tab.slug}
                        role="tab"
                        id={`service-tab-${tab.slug}`}
                        aria-selected={index === activeIndex}
                        aria-controls={`service-panel-${tab.slug}`}
                        // The label is `hidden sm:inline`, so on mobile the button
                        // would otherwise be an icon with no accessible name.
                        aria-label={tab.name}
                        onClick={() => setSelectedSlug(tab.slug)}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-4 rounded-md text-sm transition-all w-full justify-center sm:justify-start cursor-pointer",
                            index === activeIndex
                                ? "bg-white text-primary font-semibold shadow"
                                : "text-gray-600"
                        )}
                    >
                        {tab.icon}
                        <span className="hidden sm:inline text-md">{tab.name}</span>
                    </button>
                ))}
            </div>

            {/* Tab Content - every panel is in the DOM; only the active one is shown. */}
            <div className="flex-1 p-4 sm:p-6">
                {panels.map((panel, index) => (
                    <div
                        key={tabs[index].slug}
                        role="tabpanel"
                        id={`service-panel-${tabs[index].slug}`}
                        aria-labelledby={`service-tab-${tabs[index].slug}`}
                        hidden={index !== activeIndex}
                    >
                        {panel}
                    </div>
                ))}
            </div>
        </div>
    );
}
