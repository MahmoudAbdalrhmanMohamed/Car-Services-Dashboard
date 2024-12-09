<template>
  <!--begin::Menu-->
  <div
    class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semibold py-4 fs-6 w-275px"
    data-kt-menu="true"
  >
    <!--begin::Menu item-->
    <div class="menu-item px-3">
      <div class="menu-content d-flex align-items-center px-3">
        <!--begin::Avatar-->
        <div class="symbol symbol-50px me-5">
          <img alt="Logo" :src="getAssetPath('media/avatars/300-3.jpg')" />
        </div>
        <!--end::Avatar-->

        <!--begin::Username-->
        <div class="d-flex flex-column">
          <div class="fw-bold d-flex align-items-center fs-5">
            Max Smith
            <span
              class="badge badge-light-success fw-bold fs-8 px-2 py-1 ms-2"
              >{{ $t("Pro") }}</span
            >
          </div>
          <a href="#" class="fw-semibold text-muted text-hover-primary fs-7"
            >admin@admin.com</a
          >
        </div>
        <!--end::Username-->
      </div>
    </div>
    <div
      class="menu-item px-5"
      data-kt-menu-trigger="hover"
      :data-kt-menu-placement="locale === 'ar' ? 'right-start' : 'left-start'"
      data-kt-menu-flip="center, top"
    >
      <div class="menu-link px-5">
        <span class="menu-title position-relative">
          {{ $t("Language") }}
          <span
            class="fs-8 rounded bg-light px-3 py-2 position-absolute translate-middle-y top-50 end-0"
          >
            {{ currentLangugeLocale.name }}
            <img
              class="w-15px h-15px rounded-1 ms-2"
              :src="currentLangugeLocale.flag"
              alt="metronic"
            />
          </span>
        </span>
      </div>

      <!--begin::Menu sub-->
      <div class="menu-sub menu-sub-dropdown w-175px py-4">
        <!--begin::Menu item-->
        <div class="menu-item px-3">
          <a
            @click="setLang('en', 'ltr')"
            href="#"
            class="menu-link d-flex px-5"
            :class="{ active: currentLanguage === 'en' }"
          >
            <span class="symbol symbol-20px me-4">
              <img
                class="rounded-1"
                :src="getAssetPath('media/flags/united-states.svg')"
                alt="metronic"
              />
            </span>
            English
          </a>
        </div>
        <div class="menu-item px-3">
          <a
            @click="setLang('ar', 'rtl')"
            href="#"
            class="menu-link d-flex px-5"
            :class="{ active: currentLanguage === 'ar' }"
          >
            <span class="symbol symbol-20px me-4">
              <img
                class="rounded-1"
                :src="getAssetPath('media/flags/Saudi_Arabia.svg')"
                alt="metronic"
              />
            </span>
            Arabic
          </a>
        </div>
        <!--end::Menu item-->
      </div>
      <!--end::Menu sub-->
    </div>
    <!--end::Menu item-->

    <!--begin::Menu item-->
    <div class="menu-item px-5 my-1">
      <router-link to="/pages/profile/overview" class="menu-link px-5">
        {{ $t("Account Settings") }}
      </router-link>
    </div>
    <div class="menu-item px-5 my-1">
      <router-link to="/apps/admins" class="menu-link px-5">
        {{ $t("Add Admin") }}
      </router-link>
    </div>
    <!--end::Menu item-->

    <!--begin::Menu item-->
    <div class="menu-item px-5">
      <a @click="signOut()" class="menu-link px-5"> {{ $t("Sign Out") }} </a>
    </div>
    <!--end::Menu item-->
  </div>
  <!--end::Menu-->
</template>

<script setup>
import { getAssetPath } from "@/core/helpers/assets";
import { computed, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { useFetch } from "@vueuse/core";
import Swal from "sweetalert2/dist/sweetalert2.js";

const router = useRouter();
const { locale } = useI18n();

// Set language and direction based on localStorage or default values
locale.value = localStorage.getItem("lang")
  ? localStorage.getItem("lang")
  : "en";

document.documentElement.style.direction = localStorage.getItem("direction")
  ? localStorage.getItem("direction")
  : "ltr";
watch(
  () => locale.value,
  () => {
    document.documentElement.style.direction =
      locale.value === "ar" ? "rtl" : "ltr";
  },
);

// Define language-specific properties
const countries = {
  en: {
    flag: getAssetPath("media/flags/united-states.svg"),
    name: "English",
  },
  ar: {
    flag: getAssetPath("media/flags/Saudi_Arabia.svg"),
    name: "Arabic",
  },
};

// Sign-out functionality
const signOut = async () => {
  const { data } = await useFetch(
    `${import.meta.env.VITE_APP_API_URL_MEGATRON}/auth/logout`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    },
  ).json();
  if (data.value.status) {
    localStorage.removeItem("authToken");
    localStorage.removeItem("lang");
    localStorage.removeItem("direction");
    Swal.fire({
      text: "You have successfully logged Out!",
      icon: "success",
      buttonsStyling: false,
      confirmButtonText: "Ok, got it!",
      heightAuto: false,
      customClass: {
        confirmButton: "btn fw-semibold btn-light-primary",
      },
    }).then(() => {
      router.push({ name: "sign-in" });
    });
  }
};

// Set language and direction
const setLang = (lang, dir) => {
  localStorage.setItem("lang", lang);
  locale.value = lang;
  localStorage.setItem("direction", dir);
};

// Computed properties for current language and language locale
const currentLanguage = computed(() => locale.value);

const currentLangugeLocale = computed(() => {
  return countries[locale.value];
});
</script>
