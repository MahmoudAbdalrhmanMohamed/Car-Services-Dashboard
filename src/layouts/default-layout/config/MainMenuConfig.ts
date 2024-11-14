import type { MenuItem } from "@/layouts/default-layout/config/types";

const MainMenuConfig: Array<MenuItem> = [
  {
    pages: [
      {
        heading: "dashboard",
        route: "/dashboard",
        keenthemesIcon: "element-11",
        bootstrapIcon: "bi-app-indicator",
      },
    ],
  },
  {
    heading: "apps",
    route: "/apps",
    pages: [
      {
        sectionTitle: "services",
        route: "/services",
        keenthemesIcon: "abstract-38",
        bootstrapIcon: "bi-printer",
        sub: [
          {
            heading: "services",
            route: "/apps/services/all-services",
          },
        ],
      },
      {
        sectionTitle: "carManagement",
        route: "/car-management",
        keenthemesIcon: "wrench",
        bootstrapIcon: "bi-printer",
        sub: [
          {
            heading: "brands",
            route: "/apps/cars-management/brands",
          },
        ],
      },
      {
        sectionTitle: "users",
        route: "/users",
        keenthemesIcon: "chart",
        bootstrapIcon: "bi-printer",
        sub: [
          {
            heading: "users",
            route: "/apps/users",
          },
        ],
      },
      {
        sectionTitle: "workshops",
        route: "/workshops",
        keenthemesIcon: "abstract-36",
        bootstrapIcon: "bi-printer",
        sub: [
          {
            heading: "workshops",
            route: "/apps/Workshops",
          },
        ],
      },
      {
        sectionTitle: "packages",
        route: "/packages",
        keenthemesIcon: "graph-up",
        bootstrapIcon: "bi-printer",
        sub: [
          {
            heading: "packages",
            route: "/apps/packages",
          },
        ],
      },
    ],
  },
];

export default MainMenuConfig;
