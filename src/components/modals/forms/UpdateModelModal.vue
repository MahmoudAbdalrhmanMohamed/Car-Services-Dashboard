<template>
  <div
    class="modal fade"
    id="kt_modal_update_model"
    ref="addCustomerModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div v-if="!loading" class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">{{ $t("updateModel") }}</h2>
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
                $t("updateModel")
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
    <div class="w-screen h-screen grid place-items-center" v-else>
      <span class="loader"></span>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import Swal from "sweetalert2";
import { useFetch } from "@vueuse/core/index.cjs";
const idRef = ref();

const emit = defineEmits(["updateData"]);
const props = defineProps({
  currentBrand: {
    type: Object,
    default: () => ({}),
  },
});

const loading = ref(false);
const formRef = ref(null);
const formData = ref({
  nameAr: "",
  nameEn: "",
});

// Validation rules
const rules = {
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
};

const resetForm = () => {
  formData.value = {
    nameAr: "",
    nameEn: "",
  };
  formRef.value.resetFields();
};

const submit = () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      const { data } = await useFetch(
        `${import.meta.env.VITE_APP_API_URL_MEGATRON}/models/${idRef.value}?_method="PUT"`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
        },
      );
      emit("updateData", data.value.data);

      loading.value = false;
      Swal.fire({
        text: "Form has been successfully submitted!",
        icon: "success",
        confirmButtonText: "Ok, got it!",
        customClass: { confirmButton: "btn btn-primary" },
      });
      resetForm();
    }
  });
};

const fetchServiceName = async (id, lang) => {
  loading.value = true;
  const { data } = await useFetch(
    `${import.meta.env.VITE_APP_API_URL_MEGATRON}/models/${id}`,
    {
      headers: {
        "X-localization": lang,
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    },
  ).json();
  loading.value = false;
  return data.value.data.name[lang];
};

watch(
  () => props.currentBrand,
  async (newBrand) => {
    idRef.value = newBrand.id || null;
    const [nameAr, nameEn] = await Promise.all([
      fetchServiceName(newBrand.id, "ar"),
      fetchServiceName(newBrand.id, "en"),
    ]);
    formData.value = {
      nameAr,
      nameEn,
    };
  },
);
</script>
