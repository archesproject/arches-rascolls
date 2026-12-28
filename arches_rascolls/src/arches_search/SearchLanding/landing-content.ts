import { useGettext } from "vue3-gettext";

import type {
    LandingBranding,
    LandingTab,
} from "@/arches_search/SearchLanding/types.ts";

export function useLandingContent(): {
    branding: LandingBranding;
    tabs: LandingTab[];
} {
    const { $gettext } = useGettext();

    return {
        branding: {
            eyebrow: $gettext("Getty Conservation Institute"),
            title: $gettext("Reference and Sample Collections"),
            subtitle: $gettext(
                "Search across %{total} resources — collection items, people, places, and more.",
            ),
            searchPlaceholder: $gettext("Find an item, sample, supplier…"),
        },
        tabs: [
            {
                slug: "featured-items",
                label: $gettext("Featured Items"),
                icon: "pi pi-star",
                component:
                    "arches_rascolls/SearchLanding/components/FeaturedItemsTab",
            },
            {
                slug: "resource-types",
                label: $gettext("Resource Types"),
                icon: "pi pi-sitemap",
                component:
                    "arches_search/SearchLanding/components/ResourceTypesTab",
            },
            {
                slug: "map",
                label: $gettext("Map"),
                icon: "pi pi-map",
                component:
                    "arches_search/SearchLanding/components/MapTab/MapTab",
                isFullWidth: true,
            },
            {
                slug: "saved-searches",
                label: $gettext("Saved Searches"),
                icon: "pi pi-bookmark-fill",
                component:
                    "arches_search/SearchLanding/components/SavedSearchesTab",
            },
        ],
    };
}
