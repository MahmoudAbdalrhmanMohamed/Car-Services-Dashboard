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
  // {
  //   pages: [
  //     {
  //       heading: "contacts",
  //       route: "/forms/contacts",
  //       keenthemesIcon: "abstract-38",
  //       bootstrapIcon: "bi-printer",
  //     },
  //   ],
  // },
  // {
  //   pages: [
  //     {
  //       heading: "contacts",
  //       route: "/forms/contacts/v2",
  //       keenthemesIcon: "abstract-38",
  //       bootstrapIcon: "bi-printer",
  //     },
  //   ],
  // },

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
          // {
          //   heading: "all",
          //   route: "/apps/cars-management/all",
          // },
          {
            heading: "brands",
            route: "/apps/cars-management/brands",
          },
          {
            heading: "models",
            route: "/apps/cars-management/models",
          },
          // {
          //   heading: "years",
          //   route: "/apps/cars-management/years",
          // },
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
    ],
  },
  {
    heading: "payment",
    route: "/payment",
    pages: [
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
  {
    heading: "user",
    route: "/users",
    pages: [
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
    ],
  },

  {
    heading: "admins",
    route: "/admins",
    pages: [
      {
        sectionTitle: "admins",
        route: "/admins",
        keenthemesIcon: "technology-3",
        bootstrapIcon: "bi-printer",
        sub: [
          {
            heading: "Admins",
            route: "/apps/admins/all",
          },
          {
            heading: "Roles",
            route: "/apps/roles/all",
          },
          {
            heading: "addAdmins",
            route: "/apps/admins/addAdmins",
          },
          {
            heading: "addRole",
            route: "/apps/admins/addRole",
          },
        ],
      },
    ],
  },
];

export default MainMenuConfig;
