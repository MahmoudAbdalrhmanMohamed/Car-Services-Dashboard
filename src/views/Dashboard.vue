<template>
  <div v-if="!loading && dataVal">
    <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
      <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3 mb-md-5 mb-xl-10">
        <Widget1
          :usersCount="dataVal.usersCount"
          :usersVerifiedCount="dataVal.usersVerifiedCount"
          className="h-md-50 mb-5 mb-xl-10"
          :description="$t('allUsers')"
          bgColor="#F1416C"
        />
        <Widget2
          className="h-md-50 mb-5 mb-xl-10"
          :icon="false"
          :stats="dataVal.workshopsCount"
          :description="$t('Workshops')"
          labelColor="dark"
          textColor="gray-300"
        />
      </div>
      <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3 mb-md-5 mb-xl-10">
        <Widget3
          :data="dataVal.totalEarning"
          className="h-md-50 mb-5 mb-xl-10"
          :chartSize="70"
        />
      </div>
    </div>
    <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
      <div class="w-full">
        <Widget9 :data="dataVal.charts" className="h-lg-100" :height="300" />
      </div>
    </div>
    <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
      <div class="w-full">
        <WidgetMoney
          :data="dataVal.charts"
          className="h-lg-100"
          :height="300"
        />
      </div>
    </div>
    <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
      <div class="w-full">
        <WidgetUsers
          :data="dataVal.charts"
          className="h-lg-100"
          :height="300"
        />
      </div>
    </div>
    <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
      <div class="w-full">
        <WidgetWorkshops
          :data="dataVal.charts"
          className="h-lg-100"
          :height="300"
        />
      </div>
    </div>
    <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
      <div class="w-full">
        <Widget10
          v-if="dataVal.workshops.length"
          :workshops="dataVal.workshops"
          className="h-md-100"
        />
      </div>
    </div>
    <!-- <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
      <div class="w-full">
        <Widget10 className="h-md-100" />
      </div>
    </div> -->
  </div>
  <div v-else class="w-full h-screen grid place-items-center">
    <span class="loader"></span>
  </div>
</template>

<script setup>
import Widget1 from "@/components/dashboard-default-widgets/Widget1.vue";
import Widget2 from "@/components/dashboard-default-widgets/Widget2.vue";
import Widget3 from "@/components/dashboard-default-widgets/Widget3.vue";
import Widget9 from "@/components/dashboard-default-widgets/Widget9.vue";
import WidgetMoney from "@/components/dashboard-default-widgets/WidgetMoney.vue";
import WidgetUsers from "@/components/dashboard-default-widgets/WidgetUsers.vue";
import WidgetWorkshops from "@/components/dashboard-default-widgets/WidgetWorkshops.vue";
import Widget10 from "@/components/dashboard-default-widgets/Widget10.vue";
import { useFetch } from "@vueuse/core";
import { ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";

const router = useRouter();
const { locale } = useI18n();
const dataVal = ref(null);
const loading = ref(false);
const isFetching = ref(false); // Prevent concurrent API calls

const fetching = async () => {
  if (isFetching.value) return;

  const authToken = localStorage.getItem("authToken");
  if (!authToken) {
    console.error("No token found, redirecting to login.");
    router.replace({ name: "sign-in" }); // Redirect to login if token is missing
    return;
  }

  isFetching.value = true;

  try {
    loading.value = true;

    const response = await useFetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/dashboard`,
      {
        method: "GET",
        headers: {
          "X-localization": locale.value,
          Authorization: `Bearer ${authToken}`,
        },
      },
    ).json();

    if (response?.data.value?.status) {
      dataVal.value = response.data.value.data;
    } else if (response?.data.value?.message === "Unauthenticated") {
      console.warn("Unauthenticated, clearing token and redirecting.");
      localStorage.removeItem("authToken");
      router.replace({ name: "sign-in" });
    } else {
      throw new Error(response?.data.value?.message);
    }
  } catch (error) {
    console.error("Error:", error.message);
    localStorage.removeItem("authToken");
    router.replace({ name: "sign-in" });
  } finally {
    loading.value = false;
    isFetching.value = false;
  }
};

// Initial fetch
fetching();

// Watch locale and refetch only when necessary
watch(
  () => locale.value,
  async () => {
    await fetching();
  },
  { flush: "post" },
);
</script>
