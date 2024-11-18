<template>
  <div
    class="modal fade"
    id="kt_modal_update_service"
    ref="addCustomerModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header" id="kt_modal_add_customer_header">
          <h2 class="fw-bold">{{ $t("updateService") }}</h2>
          <button
            id="kt_modal_add_customer_close"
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
            <div
              class="scroll-y me-n7 pe-7"
              id="kt_modal_add_customer_scroll"
              data-kt-scroll="true"
              data-kt-scroll-activate="{default: false, lg: true}"
              data-kt-scroll-max-height="auto"
              data-kt-scroll-dependencies="#kt_modal_add_customer_header"
              data-kt-scroll-wrappers="#kt_modal_add_customer_scroll"
              data-kt-scroll-offset="300px"
            >
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">
                  Name In Arabic
                </label>
                <el-form-item prop="nameAr">
                  <el-input
                    v-model="formData.nameAr"
                    type="text"
                    placeholder="الاسم باللغة العربية"
                  />
                </el-form-item>
              </div>

              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">
                  Name In English
                </label>
                <el-form-item prop="nameEn">
                  <el-input
                    v-model="formData.nameEn"
                    type="text"
                    placeholder="Name in English"
                  />
                </el-form-item>
              </div>

              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"
                  >Upload Images</label
                >
                <el-form-item prop="files">
                  <el-upload
                    v-model:file-list="formData.files"
                    class="upload-demo"
                    :auto-upload="false"
                    list-type="picture-card"
                    :limit="1"
                    :before-upload="validateFile"
                    :on-preview="handlePreview"
                    :on-remove="handleRemove"
                  >
                    <el-button type="primary">Select Images</el-button>
                    <template #tip>
                      <div class="el-upload__tip">
                        Only jpg/png files under 500KB are allowed.
                      </div>
                    </template>
                  </el-upload>
                </el-form-item>
              </div>
            </div>
          </div>

          <div class="modal-footer flex-center">
            <button
              type="button"
              id="kt_modal_add_customer_cancel"
              class="btn btn-light me-3"
              @click="resetForm"
              aria-label="Discard Changes"
            >
              Discard
            </button>
            <button
              :data-kt-indicator="loading ? 'on' : null"
              class="btn btn-lg btn-primary d-flex items-center"
              type="submit"
            >
              <span v-if="!loading" class="indicator-label">
                Update Service
                <KTIcon icon-name="arrow-right" icon-class="fs-2 me-2 me-0" />
              </span>
              <span v-if="loading" class="indicator-progress">
                Please wait...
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
import { hideModal } from "../../../core/helpers/modal.ts";
import { useI18n } from "vue-i18n";
import { useFetch } from "@vueuse/core";

// Props
const props = defineProps({
  currentService: {
    type: Object,
    required: false,
  },
});

// Emits
const emit = defineEmits(["newRow"]);

// Refs
const { locale } = useI18n();
const changeImg = ref(false);
const formRef = ref(null);
const idRef = ref(null);
const addCustomerModalRef = ref(null);
const loading = ref(false);
const formData = ref({
  nameAr: "",
  nameEn: "",
  files: [],
});

// Validation Rules
const rules = ref({
  nameAr: [
    {
      required: true,
      message: "Service name in Arabic is required",
      trigger: "change",
    },
  ],
  nameEn: [
    {
      required: true,
      message: "Service name in English is required",
      trigger: "change",
    },
  ],
  files: [
    {
      required: true,
      message: "Please upload a file",
      trigger: "change",
    },
  ],
});

// File Handlers
const validateFile = (file) => {
  const isValidType = ["image/jpeg", "image/png"].includes(file.type);
  const isValidSize = file.size / 1024 / 1024 < 500; // File size in KB

  if (!isValidType) {
    Swal.fire({
      text: "Only JPG/PNG files are allowed.",
      icon: "error",
      confirmButtonText: "Okay",
    });
    return false;
  }

  if (!isValidSize) {
    Swal.fire({
      text: "File size exceeds 500KB limit.",
      icon: "error",
      confirmButtonText: "Okay",
    });
    return false;
  }

  return true;
};

const handleRemove = (file) => {
  console.log("File removed:", file);
  changeImg.value = true;
};
const handlePreview = (file) => {
  console.log("Preview file:", file);
  changeImg.value = true;
};

// Reset Form
const resetForm = () => {
  formData.value = { nameAr: "", nameEn: "", files: [] };
  formRef.value?.resetFields();
};

// Submit Form
const submit = async () => {
  if (!formRef.value) return;

  formRef.value.validate(async (valid) => {
    if (!valid) return;

    loading.value = true;
    const formDataToSend = new FormData();

    formDataToSend.append("name[ar]", formData.value.nameAr);
    formDataToSend.append("name[en]", formData.value.nameEn);
    if (formData.value.files.length > 0 && changeImg.value) {
      formDataToSend.append("image_file", formData.value.files[0].raw);
    }
    // formDataToSend.append("_method", "PUT");

    try {
      const { data } = await useFetch(
        `${import.meta.env.VITE_APP_API_URL_MEGATRON}/services/${idRef.value}?_method=PUT`,
        { method: "POST", body: formDataToSend },
      ).json();

      loading.value = false;

      if (data.value && data.value.status) {
        resetForm();
        Swal.fire({
          text: "Form has been successfully submitted!",
          icon: "success",
          confirmButtonText: "Ok, got it!",
          customClass: { confirmButton: "btn btn-primary" },
        });
        hideModal(addCustomerModalRef.value);
        emit("newRow", data.value);
      }
    } catch (error) {
      loading.value = false;
      Swal.fire({
        text: "There was an error submitting the form.",
        icon: "error",
        confirmButtonText: "Try again",
        customClass: { confirmButton: "btn btn-danger" },
      });
    }
  });
};
// Fetch Service Name
const fetchServiceName = async (id, lang) => {
  try {
    const { data } = await useFetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/services/${id}`,
      {
        method: "GET",
        headers: { "X-localization": lang },
      },
    ).json();
    return data.value.data.name;
  } catch {
    return "";
  }
};

// Watch for currentService changes
watch(
  () => props.currentService,
  async (newService) => {
    if (newService) {
      idRef.value = newService.id || null;

      const [nameAr, nameEn] = await Promise.all([
        locale.value === "ar"
          ? newService.name
          : fetchServiceName(newService.id, "ar"),
        locale.value === "en"
          ? newService.name
          : fetchServiceName(newService.id, "en"),
      ]);

      formData.value = {
        nameAr,
        nameEn,
        files: newService.image
          ? [
              {
                url: newService.image,
                name: newService.image || "unknown",
                raw: null,
              },
            ]
          : [],
      };
    } else {
      resetForm();
    }
  },
);
</script>
