<template>
  <div
    class="modal fade"
    id="kt_modal_update_workshop_model"
    tabindex="-1"
    aria-hidden="true"
    ref="modalRef"
  >
    <div v-if="!loading" class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">Update services</h2>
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
            <div class="scroll-y me-n7 pe-7">
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2 capitalize">
                  service Name Arabic
                </label>
                <el-form-item prop="modelAr">
                  <el-input
                    v-model="formData.modelAr"
                    type="text"
                    placeholder="Model name (AR)"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2 capitalize">
                  service Name English
                </label>
                <el-form-item prop="modelEn">
                  <el-input
                    v-model="formData.modelEn"
                    type="text"
                    placeholder="Model name (EN)"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("uploadPhoto")
                }}</label>
                <el-form-item prop="files">
                  <el-upload
                    v-model:file-list="formData.files"
                    class="upload-demo"
                    :limit="1"
                    :auto-upload="false"
                    accept=".jpg,.png"
                    list-type="picture-card"
                    :on-change="handleUpload"
                    :on-preview="handlePreview"
                    :on-remove="handleRemove"
                  >
                    <el-button type="primary">{{
                      $t("uploadPhoto")
                    }}</el-button>
                    <template #tip>
                      <div
                        class="el-upload__tip"
                        :class="{ 'text-danger': errorVal }"
                      >
                        {{ $t("messageError") }}
                      </div>
                    </template>
                  </el-upload>
                </el-form-item>
              </div>
            </div>
          </div>
          <div class="modal-footer flex-center">
            <button type="button" class="btn btn-light me-3" @click="resetForm">
              Discard
            </button>
            <button
              :data-kt-indicator="loading ? 'on' : null"
              class="btn btn-lg btn-primary"
              type="submit"
            >
              <span v-if="!loading" class="indicator-label"
                >Update services</span
              >
              <span v-else class="indicator-progress">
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
    <div v-else class="w-screen h-screen grid place-items-center">
      <span class="loader"></span>
    </div>
  </div>

  <el-dialog v-model="dialogVisible">
    <img width="100%" :src="dialogImageUrl" alt="Preview Image" />
  </el-dialog>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import Swal from "sweetalert2";
import { Modal } from "bootstrap";
import { useFetch } from "@vueuse/core/index.cjs";
import { useI18n } from "vue-i18n";
import { hideModal } from "../../../core/helpers/modal.ts";

const dialogImageUrl = ref("");
const dialogVisible = ref(false);
const errorVal = ref(false);
const changeImg = ref(false);
const loading = ref(false);
const formRef = ref(null);
const modalRef = ref(null); // Reference to the modal element
const formData = ref({
  modelAr: "",
  modelEn: "",
  files: [],
});

const rules = ref({
  modelAr: [
    { required: true, message: "service name is required", trigger: "blur" },
  ],
  modelEn: [
    { required: true, message: "service name is required", trigger: "blur" },
  ],
  files: [
    { required: true, message: "Please upload an image", trigger: "change" },
  ],
});

// File Handlers
const handleRemove = () => {
  errorVal.value = false;
};

const handleUpload = (file) => {
  if (file.size / 1024 / 1024 > 0.5) {
    errorVal.value = true;
    return false;
  }
  errorVal.value = false;
  changeImg.value = true;
  return true;
};

const handlePreview = (file) => {
  dialogImageUrl.value = file.url;
  dialogVisible.value = true;
};

const emit = defineEmits(["updateData"]);
const props = defineProps({
  currentUser: {
    type: Object,
    default: () => ({}),
  },
});

const { locale } = useI18n();
const fetchFormData = async () => {
  try {
    loading.value = true;
    const { data } = await useFetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/workshop/services/${props.currentUser.id}`,
      {
        headers: {
          "X-localization": locale.value === "ar" ? "en" : "ar",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    ).json();

    if (data.value) {
      console.log(data.value);

      formData.value = {
        modelAr:
          locale.value === "ar"
            ? props.currentUser.name
            : data.value.data.name || "",
        modelEn:
          locale.value === "en"
            ? props.currentUser.name
            : data.value.data.name || "",
        files: [{ url: data.value.data.image }],
      };
    }
    loading.value = false;
  } catch (error) {
    loading.value = false;
    console.error("Error fetching model data:", error);
    formData.value = {
      modelAr: props.currentUser.model || "",
      modelEn: "",
    };
  }
};
/**
 * Watchers for dynamic updates
 */
watch(
  () => props.currentUser,
  (newVal) => {
    if (newVal && newVal.id) {
      fetchFormData();
    }
  },
);

// Initialize the modal programmatically
onMounted(() => {
  if (modalRef.value) {
    new Modal(modalRef.value); // Bootstrap modal initialization
  }
});

/**
 * Reset form fields
 */
const resetForm = () => {
  formData.value = {
    modelAr: "",
    modelEn: "",
    files: [],
  };
  if (formRef.value) {
    formRef.value.resetFields();
  }
};

/**
 * Submit form
 */
const submit = async () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true;

      try {
        const formDataToSend = new FormData();
        formDataToSend.append("name[en]", formData.value.modelEn);
        formDataToSend.append("name[ar]", formData.value.modelAr);
        if (formData.value.files.length && changeImg.value) {
          formDataToSend.append("image", formData.value.files[0].raw);
        }
        const { data } = await useFetch(
          `${import.meta.env.VITE_APP_API_URL_MEGATRON}/workshop/services/${props.currentUser.id}?_method=PUT`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            },
            body: formDataToSend,
          },
        ).json();

        if (data.value.status) {
          emit("updateData", formData.value);
          Swal.fire({
            text: "Form has been successfully submitted!",
            icon: "success",
            confirmButtonText: "Ok, got it!",
            customClass: { confirmButton: "btn btn-primary" },
          });
          resetForm();
          hideModal("kt_modal_update_workshop_model");
        } else {
          Swal.fire({
            text: "Failed to update the model!",
            icon: "error",
            confirmButtonText: "Try Again",
            customClass: { confirmButton: "btn btn-danger" },
          });
        }
      } catch (error) {
        console.error("Error submitting the form:", error);
        Swal.fire({
          text: "Something went wrong!",
          icon: "error",
          confirmButtonText: "Ok",
          customClass: { confirmButton: "btn btn-danger" },
        });
      } finally {
        loading.value = false;
      }
    }
  });
};
</script>

<style scoped>
.loader {
  width: 48px;
  height: 48px;
  border: 2px solid #fff;
  border-radius: 50%;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  animation: rotation 1s linear infinite;
}
.loader::after,
.loader::before {
  content: "";
  box-sizing: border-box;
  position: absolute;
  left: 0;
  top: 0;
  background: #ff3d00;
  width: 6px;
  height: 6px;
  transform: translate(150%, 150%);
  border-radius: 50%;
}
.loader::before {
  left: auto;
  top: auto;
  right: 0;
  bottom: 0;
  transform: translate(-150%, -150%);
}

@keyframes rotation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
