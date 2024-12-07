<template>
  <div
    class="modal fade"
    id="kt_modal_add_model"
    ref="addCustomerModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">{{ $t("addModel") }}</h2>
          <button
            data-bs-dismiss="modal"
            class="btn btn-icon btn-sm btn-active-icon-primary"
            aria-label="Close Modal"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </button>
        </div>

        <el-form
          @submit.prevent="submit"
          :model="formData"
          :rules="rules"
          ref="formRef"
        >
          <div class="modal-body py-10 px-lg-17">
            <div class="scroll-y me-n7 pe-7" id="kt_modal_add_customer_scroll">
              <!-- Basic Brand Information -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("Brand Name")
                }}</label>
                <el-form-item prop="brandName">
                  <el-select
                    filterable
                    v-model="formData.brandName"
                    type="text"
                  >
                    <el-option
                      v-for="year in tableData"
                      :key="year.id"
                      :label="locale === 'ar' ? year.name.ar : year.name.en"
                      :value="year.id"
                    />
                  </el-select>
                </el-form-item>
              </div>

              <!-- Model Information -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("Model Name In Arabic")
                }}</label>
                <el-form-item prop="nameAr">
                  <el-input
                    v-model="formData.nameAr"
                    type="text"
                    :placeholder="$t('Model Name In Arabic')"
                  />
                </el-form-item>
              </div>

              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("Model Name In English")
                }}</label>
                <el-form-item prop="nameEn">
                  <el-input
                    v-model="formData.nameEn"
                    type="text"
                    :placeholder="$t('Model Name In English')"
                  />
                </el-form-item>
              </div>

              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("Select Years")
                }}</label>
                <el-form-item prop="selectedYears">
                  <el-select
                    v-model="formData.selectedYears"
                    :placeholder="$t('Select Years')"
                    filterable
                    multiple
                  >
                    <el-option
                      v-for="year in years"
                      :key="year"
                      :label="year"
                      :value="year"
                    />
                  </el-select>
                </el-form-item>
              </div>
            </div>
          </div>

          <div class="modal-footer flex-center">
            <button type="button" class="btn btn-light me-3" @click="resetForm">
              {{ $t("discard") }}
            </button>
            <button
              :data-kt-indicator="loading ? 'on' : null"
              class="btn btn-lg btn-primary"
              type="submit"
            >
              <span v-if="!loading" class="indicator-label">{{
                $t("addModel")
              }}</span>
              <span v-else class="indicator-progress">
                {{ $t("pleaseWait") }}
                <span
                  class="spinner-border spinner-border-sm align-middle ms-2"
                ></span>
              </span>
            </button>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import Swal from "sweetalert2";
import { useFetch } from "@vueuse/core";
import { useI18n } from "vue-i18n";
import { hideModal } from "@/core/helpers/modal";

const { locale } = useI18n();
const tableData = ref();
const emit = defineEmits(["data"]);
const loading = ref(false);
const formRef = ref(null);
const formData = ref({
  brandName: "",
  nameAr: "",
  nameEn: "",
  selectedYears: [], // Store selected years
});

const fetching = async () => {
  try {
    const { data } = await useFetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/brands`,
      {
        method: "GET",
        headers: {
          "X-localization": locale.value,
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    ).json();
    tableData.value = [...data.value.data];
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

// Fetching directly without onMounted
fetching(); // Directly calling the function

// Watch for locale changes and re-fetch data if needed
watch(locale, async () => {
  await fetching();
});

// Generate years dynamically
const years = Array.from({ length: 2025 - 1970 + 1 }, (_, i) => 1970 + i);

// Validation rules
const rules = {
  brandName: [
    {
      required: true,
      message: "brand name is required",
      trigger: "change",
    },
  ],
  nameAr: [
    {
      required: true,
      message: "Model name in Arabic is required",
      trigger: "change",
    },
  ],
  nameEn: [
    {
      required: true,
      message: "Model name in English is required",
      trigger: "change",
    },
  ],
  selectedYears: [
    {
      type: "array",
      required: true,
      message: "Please select at least one year",
      trigger: "change",
    },
  ],
};

const resetForm = () => {
  formData.value = {
    brandName: "",
    nameAr: "",
    nameEn: "",
    selectedYears: [], // Reset years
  };
  formRef.value.resetFields();
};

const submit = () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      const { data } = await useFetch(
        `${import.meta.env.VITE_APP_API_URL_MEGATRON}/models`,
        {
          method: "POST",
          body: JSON.stringify({
            name: {
              ar: formData.value.nameAr,
              en: formData.value.nameEn,
            },
            brand_id: formData.value.brandName,
            years: formData.value.selectedYears,
          }),
          headers: {
            "Content-type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
        },
      );
      loading.value = false;
      Swal.fire("Form submitted successfully!", "", "success");
      hideModal("#kt_modal_add_model");
      emit("data", data.value.data);
      resetForm();
    }
  });
};
</script>
