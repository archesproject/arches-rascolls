import { useGettext } from "vue3-gettext";

import type { LandingFooter } from "@/arches_search/SearchLanding/types.ts";

/**
 * Footer for the RaSColls search landing page. This overrides arches-search's
 * landing-footer.ts, which shows no footer.
 *
 * TODO for the collection team: fill in the organization's details and add
 * links as the pages they point to become available. Anything left as null
 * or empty is not shown. See the commented-out examples below.
 */
export function useLandingFooter(): LandingFooter | null {
    const { $gettext } = useGettext();

    return {
        organization: {
            name: $gettext("Getty Conservation Institute"),
            subtitle: $gettext("Reference and Sample Collections"),
            // Path or URL of the organization's logo, e.g. a file in the
            // project's static folder.
            logoUrl: null,
            description: $gettext(
                "A searchable catalogue of conservation reference materials and samples, and the people, places and publications linked to them.",
            ),
            // Separate lines with "\n".
            address: null,
            email: null,
            hours: null,
        },
        columns: [
            {
                heading: $gettext("Explore"),
                links: [
                    {
                        label: $gettext("Browse all records"),
                        routeName: "simple-search",
                    },
                    {
                        label: $gettext("Advanced search"),
                        routeName: "advanced-search",
                    },
                ],
            },
            // {
            //     heading: $gettext("Using the collection"),
            //     links: [
            //         { label: $gettext("About the collection"), url: "/about" },
            //         { label: $gettext("How to cite a record"), url: "/cite" },
            //         {
            //             label: $gettext("Request samples or a visit"),
            //             url: "/requests",
            //         },
            //     ],
            // },
            // {
            //     heading: $gettext("Help"),
            //     links: [
            //         {
            //             label: $gettext("Contact us"),
            //             url: "mailto:collections@example.org",
            //         },
            //         {
            //             label: $gettext("Accessibility"),
            //             url: "https://example.org/accessibility",
            //             opensInNewTab: true,
            //         },
            //     ],
            // },
        ],
        // Funding or partner acknowledgement, and partner logos.
        acknowledgement: null,
        partners: [],
        // Defaults to the organization name.
        copyrightHolder: null,
        legalLinks: [
            // { label: $gettext("Terms of use"), url: "/terms" },
            // { label: $gettext("Privacy"), url: "/privacy" },
        ],
    };
}
