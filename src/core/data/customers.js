import { useFetch } from "@vueuse/core/index.cjs";
import { ref } from "vue";

const customers = ref([]);

const getData = async (locale) => {
  const { data, error } = await useFetch(
    `${import.meta.env.VITE_APP_API_URL_MEGATRON}/services`,
    {
      headers: {
        "X-localization": locale.value,
      },
    },
  ).json();

  if (!error.value && data.value) {
    customers.value = data.value.data;
  } else {
    console.error("Failed to fetch customers:", error.value);
    customers.value = [];
  }
};

export { customers, getData };
