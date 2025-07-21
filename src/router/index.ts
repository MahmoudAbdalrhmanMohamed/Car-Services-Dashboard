import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/dashboard",
    component: () => import("@/layouts/default-layout/DefaultLayout.vue"),
    meta: {
      middleware: "auth",
    },
    children: [
      {
        path: "/apps/admins/addAdmins",
        name: "apps-admins-add",
        component: () => import("@/views/apps/admins/addAdmin.vue"),
        meta: {
          pageTitle: "addAdmins",
          breadcrumbs: ["Apps", "Admins", "Add Admins"],
        },
      },
      {
        path: "/apps/admins/all",
        name: "apps-admins-all",
        component: () => import("@/views/apps/admins/AdminsComponent.vue"),
        meta: {
          pageTitle: "Admins",
          breadcrumbs: ["Apps", "Admins"],
        },
      },
      {
        path: "/apps/roles/all",
        name: "apps-roles-all",
        component: () => import("@/views/apps/admins/RolesComponent.vue"),
        meta: {
          pageTitle: "Roles",
          breadcrumbs: ["Apps", "Admins"],
        },
      },
      {
        path: "/apps/admins/addRole",
        name: "apps-admins-addRole",
        component: () => import("@/views/apps/admins/AddRole.vue"),
        meta: {
          pageTitle: "addRole",
          breadcrumbs: ["Apps", "Admins", "Add Role"],
        },
      },
      {
        path: "/apps/admins/updateRole/:updateRole",
        name: "apps-admins-updateRole",
        component: () => import("@/views/apps/admins/UpdateRole.vue"),
        meta: {
          pageTitle: "updateRole",
          breadcrumbs: ["Apps", "Admins", "Update Role"],
        },
      },
      {
        path: "/apps/admins/updateName",
        name: "apps-admins-updateName",
        component: () => import("@/views/apps/admins/UpdateName.vue"),
        meta: {
          pageTitle: "updateName",
          breadcrumbs: ["Apps", "Admins", "Update Name"],
        },
      },
      {
        path: "/apps/admins/updatePassword",
        name: "apps-admins-updatePassword",
        component: () => import("@/views/apps/admins/UpdatePasword.vue"),
        meta: {
          pageTitle: "updatePassword",
          breadcrumbs: ["Apps", "Admins", "Update Password"],
        },
      },
      {
        path: "/apps/admins/updateImage",
        name: "apps-admins-updateImage",
        component: () => import("@/views/apps/admins/UpdateImage.vue"),
        meta: {
          pageTitle: "updateImage",
          breadcrumbs: ["Apps", "Admins", "Update Image"],
        },
      },
      {
        path: "/apps/admins/updateAdmins/:updateAdmin",
        name: "apps-admins",
        component: () => import("@/views/apps/admins/UpdateAdmin.vue"),
        meta: {
          pageTitle: "updateAdmin",
          breadcrumbs: ["Apps", "Admins", "Update Admins"],
        },
      },
      {
        path: "/apps/packages",
        name: "apps-packages",
        component: () => import("@/views/apps/packages/PackagesComponent.vue"),
        meta: {
          pageTitle: "Packages",
          breadcrumbs: ["Apps", "Packages"],
        },
      },
      {
        path: "/apps/packages/package/:package",
        name: "apps-packages-package",
        component: () => import("@/views/apps/packages/PackageComponent.vue"),
        meta: {
          pageTitle: "Package",
          breadcrumbs: ["Apps", "Packages", "Package"],
        },
      },
      {
        path: "/apps/workshops",
        name: "apps-workshops",
        component: () =>
          import("@/views/apps/workshops/WorkshopsComponent.vue"),
        meta: {
          pageTitle: "Workshops",
          breadcrumbs: ["Apps", "Workshops"],
        },
      },
      {
        path: "/forms/contacts/v2",
        name: "apps-contacts-v2",
        component: () =>
          import("@/views/apps/contactsv2/PublishersComponent.vue"),
        meta: {
          pageTitle: "contacts",
          breadcrumbs: ["forms", "contacts"],
        },
      },
      {
        path: "/forms/contacts",
        name: "apps-contacts",
        component: () =>
          import("@/views/apps/contacts/PublishersComponent.vue"),
        meta: {
          pageTitle: "contacts",
          breadcrumbs: ["forms", "contacts"],
        },
      },
      {
        path: "/forms/contacts/v2/:id",
        name: "apps-contacts-one-v2",
        component: () => import("@/views/apps/contactsv2/ContactUser.vue"),
        meta: {
          pageTitle: "contacts",
          breadcrumbs: ["forms", "contacts", "one"],
        },
      },
      {
        path: "/forms/contacts/:id",
        name: "apps-contacts-one",
        component: () => import("@/views/apps/contacts/ContactUser.vue"),
        meta: {
          pageTitle: "contacts",
          breadcrumbs: ["forms", "contacts", "one"],
        },
      },
      {
        path: "/apps/workshops/workshop/:workshop",
        name: "apps-workshops-workshop",
        component: () => import("@/views/apps/workshops/WorkshopComponent.vue"),
        meta: {
          pageTitle: "Workshop",
          breadcrumbs: ["Apps", "Workshops", "Workshop"],
        },
      },
      {
        path: "/apps/users",
        name: "apps-users",
        component: () => import("@/views/apps/users/UsersComponent.vue"),
        meta: {
          pageTitle: "Users",
          breadcrumbs: ["Apps", "Users"],
        },
      },
      {
        path: "/apps/users/user/:id",
        name: "apps-users-user",
        component: () => import("@/views/apps/users/UserComponent.vue"),
        meta: {
          pageTitle: "User",
          breadcrumbs: ["Apps", "Users", "User"],
        },
      },
      {
        path: "/apps/cars-management/models",
        name: "apps-carsManagement-models",
        component: () =>
          import("@/views/apps/carsManagement/ModelsComponent.vue"),
        meta: {
          pageTitle: "Models",
          breadcrumbs: ["Apps", "Cars Management", "Models"],
        },
      },
      {
        path: "/apps/cars-management/years",
        name: "apps-carsManagement-years",
        component: () =>
          import("@/views/apps/carsManagement/YearsComponent.vue"),
        meta: {
          pageTitle: "Years",
          breadcrumbs: ["Apps", "Cars Management", "Years"],
        },
      },
      {
        path: "/apps/cars-management/all",
        name: "apps-carsManagement-all",
        component: () => import("@/views/apps/carsManagement/AllBrands.vue"),
        meta: {
          pageTitle: "All",
          breadcrumbs: ["Apps", "Cars Management", "All"],
        },
      },
      {
        path: "/apps/cars-management/brands",
        name: "apps-carsManagement-brands",
        component: () =>
          import("@/views/apps/carsManagement/BrandsComponent.vue"),
        meta: {
          pageTitle: "Brands",
          breadcrumbs: ["Apps", "Cars Management", "Brands"],
        },
      },
      {
        path: "/dashboard",
        name: "dashboard",
        component: () => import("@/views/Dashboard.vue"),
        meta: {
          pageTitle: "Dashboard",
          breadcrumbs: ["Dashboards"],
        },
      },
      {
        path: "/apps/services/all-services",
        name: "apps-services",
        component: () => import("@/views/apps/customers/CustomersListing.vue"),
        meta: {
          pageTitle: "Services",
          breadcrumbs: ["Apps", "Services"],
        },
      },
      {
        path: "/crafted/modals/general/invite-friends",
        name: "modals-general-invite-friends",
        component: () =>
          import("@/views/crafted/modals/general/InviteFriends.vue"),
        meta: {
          pageTitle: "Invite Friends",
          breadcrumbs: ["Crafted", "Modals", "General"],
        },
      },
      {
        path: "/crafted/modals/general/view-user",
        name: "modals-general-view-user",
        component: () => import("@/views/crafted/modals/general/ViewUsers.vue"),
        meta: {
          pageTitle: "View User",
          breadcrumbs: ["Crafted", "Modals", "General"],
        },
      },
      {
        path: "/crafted/modals/general/upgrade-plan",
        name: "modals-general-upgrade-plan",
        component: () =>
          import("@/views/crafted/modals/general/UpgradePlan.vue"),
        meta: {
          pageTitle: "Upgrade Plan",
          breadcrumbs: ["Crafted", "Modals", "General"],
        },
      },
      {
        path: "/crafted/modals/general/share-and-earn",
        name: "modals-general-share-and-earn",
        component: () =>
          import("@/views/crafted/modals/general/ShareAndEarn.vue"),
        meta: {
          pageTitle: "Share And Earn",
          breadcrumbs: ["Crafted", "Modals", "General"],
        },
      },
      {
        path: "/crafted/modals/forms/new-target",
        name: "modals-forms-new-target",
        component: () => import("@/views/crafted/modals/forms/NewTarget.vue"),
        meta: {
          pageTitle: "New Target",
          breadcrumbs: ["Crafted", "Modals", "Forms"],
        },
      },
      {
        path: "/crafted/modals/forms/new-card",
        name: "modals-forms-new-card",
        component: () => import("@/views/crafted/modals/forms/NewCard.vue"),
        meta: {
          pageTitle: "New Card",
          breadcrumbs: ["Crafted", "Modals", "Forms"],
        },
      },
      {
        path: "/crafted/modals/forms/new-address",
        name: "modals-forms-new-address",
        component: () => import("@/views/crafted/modals/forms/NewAddress.vue"),
        meta: {
          pageTitle: "New Address",
          breadcrumbs: ["Crafted", "Modals", "Forms"],
        },
      },
      {
        path: "/crafted/modals/forms/create-api-key",
        name: "modals-forms-create-api-key",
        component: () =>
          import("@/views/crafted/modals/forms/CreateApiKey.vue"),
        meta: {
          pageTitle: "Create Api Key",
          breadcrumbs: ["Crafted", "Modals", "Forms"],
        },
      },
      {
        path: "/crafted/modals/wizards/two-factor-auth",
        name: "modals-wizards-two-factor-auth",
        component: () =>
          import("@/views/crafted/modals/wizards/TwoFactorAuth.vue"),
        meta: {
          pageTitle: "Two Factory Auth",
          breadcrumbs: ["Crafted", "Modals", "Wizards"],
        },
      },
      {
        path: "/crafted/modals/wizards/create-app",
        name: "modals-wizards-create-app",
        component: () => import("@/views/crafted/modals/wizards/CreateApp.vue"),
        meta: {
          pageTitle: "Create App",
          breadcrumbs: ["Crafted", "Modals", "Wizards"],
        },
      },
      {
        path: "/crafted/modals/wizards/create-account",
        name: "modals-wizards-create-account",
        component: () =>
          import("@/views/crafted/modals/wizards/CreateAccount.vue"),
        meta: {
          pageTitle: "Create Account",
          breadcrumbs: ["Crafted", "Modals", "Wizards"],
        },
      },
      {
        path: "/crafted/widgets/lists",
        name: "widgets-list",
        component: () => import("@/views/crafted/widgets/Lists.vue"),
        meta: {
          pageTitle: "Lists",
          breadcrumbs: ["Crafted", "Widgets"],
        },
      },
      {
        path: "/crafted/widgets/statistics",
        name: "widgets-statistics",
        component: () => import("@/views/crafted/widgets/Statistics.vue"),
        meta: {
          pageTitle: "Statistics",
          breadcrumbs: ["Crafted", "Widgets"],
        },
      },
      {
        path: "/crafted/widgets/charts",
        name: "widgets-charts",
        component: () => import("@/views/crafted/widgets/Charts.vue"),
        meta: {
          pageTitle: "Charts",
          breadcrumbs: ["Crafted", "Widgets"],
        },
      },
      {
        path: "/crafted/widgets/mixed",
        name: "widgets-mixed",
        component: () => import("@/views/crafted/widgets/Mixed.vue"),
        meta: {
          pageTitle: "Mixed",
          breadcrumbs: ["Crafted", "Widgets"],
        },
      },
      {
        path: "/crafted/widgets/tables",
        name: "widgets-tables",
        component: () => import("@/views/crafted/widgets/Tables.vue"),
        meta: {
          pageTitle: "Tables",
          breadcrumbs: ["Crafted", "Widgets"],
        },
      },
      {
        path: "/crafted/widgets/feeds",
        name: "widgets-feeds",
        component: () => import("@/views/crafted/widgets/Feeds.vue"),
        meta: {
          pageTitle: "Feeds",
          breadcrumbs: ["Crafted", "Widgets"],
        },
      },
    ],
  },
  {
    path: "/",
    component: () => import("@/layouts/AuthLayout.vue"),
    children: [
      {
        path: "/sign-in",
        name: "sign-in",
        component: () =>
          import("@/views/crafted/authentication/basic-flow/SignIn.vue"),
        meta: {
          pageTitle: "Sign In",
        },
      },
      {
        path: "/sign-up",
        name: "sign-up",
        component: () =>
          import("@/views/crafted/authentication/basic-flow/SignUp.vue"),
        meta: {
          pageTitle: "Sign Up",
        },
      },
      {
        path: "/password-reset",
        name: "password-reset",
        component: () =>
          import("@/views/crafted/authentication/basic-flow/PasswordReset.vue"),
        meta: {
          pageTitle: "Password reset",
        },
      },
    ],
  },
  {
    path: "/",
    component: () => import("@/layouts/SystemLayout.vue"),
    children: [
      {
        // the 404 route, when none of the above matches
        path: "/404",
        name: "404",
        component: () => import("@/views/crafted/authentication/Error404.vue"),
        meta: {
          pageTitle: "Error 404",
        },
      },
      {
        path: "/500",
        name: "500",
        component: () => import("@/views/crafted/authentication/Error500.vue"),
        meta: {
          pageTitle: "Error 500",
        },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        top: 80,
        behavior: "smooth",
      };
    } else {
      return {
        top: 0,
        left: 0,
        behavior: "smooth",
      };
    }
  },
});

router.beforeEach((to, from, next) => {
  document.title = `${to.meta.pageTitle} - ${import.meta.env.VITE_APP_NAME}`;

  const token = localStorage.getItem("authToken");

  if (token) {
    // Prevent authenticated users from visiting the sign-in page
    if (to.name === "sign-in") {
      next({ name: "dashboard" });
    } else {
      next();
    }
  } else {
    // Avoid redirecting to sign-in if already there
    if (to.name === "sign-in") {
      next(); // Already on the sign-in page
    } else {
      next({ name: "sign-in" }); // Redirect to sign-in for other routes
    }
  }
});

export default router;
