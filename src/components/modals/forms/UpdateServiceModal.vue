<template>
  <div
    class="modal fade"
    id="kt_modal_update_service"
    ref="addCustomerModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <!--begin::Modal dialog-->
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <!--begin::Modal content-->
      <div class="modal-content">
        <!--begin::Modal header-->
        <div class="modal-header" id="kt_modal_add_customer_header">
          <!--begin::Modal title-->
          <h2 class="fw-bold">Update Service</h2>
          <!--end::Modal title-->

          <!--begin::Close-->
          <button
            id="kt_modal_add_customer_close"
            data-bs-dismiss="modal"
            class="btn btn-icon btn-sm btn-active-icon-primary"
            aria-label="Close Modal"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </button>
          <!--end::Close-->
        </div>
        <!--end::Modal header-->

        <!--begin::Form-->
        <el-form
          @submit.prevent="submit"
          :model="formData"
          :rules="rules"
          ref="formRef"
        >
          <!--begin::Modal body-->
          <div class="modal-body py-10 px-lg-17">
            <!--begin::Scroll-->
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
              <!--begin::Input group-->
              <div class="fv-row mb-7">
                <!--begin::Label-->
                <label class="required fs-6 fw-semibold mb-2">
                  Name In Arabic
                </label>
                <!--end::Label-->

                <!--begin::Input-->
                <el-form-item prop="nameAr">
                  <el-input
                    v-model="formData.nameAr"
                    type="text"
                    placeholder="الاسم باللغة العربية"
                  />
                </el-form-item>
                <!--end::Input-->
              </div>
              <div class="fv-row mb-7">
                <!--begin::Label-->
                <label class="required fs-6 fw-semibold mb-2">
                  Name In English
                </label>
                <!--end::Label-->

                <!--begin::Input-->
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
                  >Upload Photos</label
                >

                <el-form-item prop="files">
                  <el-upload
                    v-model:file-list="formData.files"
                    class="upload-demo"
                    :auto-upload="false"
                    list-type="picture-card"
                    :limit="1"
                    :on-preview="handlePreview"
                    :on-remove="handleRemove"
                  >
                    <el-button type="primary">Select files</el-button>
                    <template #tip>
                      <div class="el-upload__tip">
                        jpg/png files with a size less than 500kb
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
            <!--end::Submit Button-->
          </div>
          <!--end::Modal footer-->
        </el-form>
        <!--end::Form-->
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import type { UploadUserFile } from "element-plus";

interface Service {
  name: string;
  photo: string;
}

export default defineComponent({
  name: "update-service-modal",
  props: {
    currentService: {
      type: Object as () => Service | null,
      required: false,
    },
  },
  setup(props, { emit }) {
    const formRef = ref<HTMLFormElement | null>(null);
    const addCustomerModalRef = ref<HTMLElement | null>(null);
    const loading = ref<boolean>(false);

    const formData = ref({
      nameAr: "",
      nameEn: "",
      files: [] as UploadUserFile[],
    });

    const handleRemove = (file: UploadUserFile) => {
      console.log("File removed:", file);
    };

    const handlePreview = (file: UploadUserFile) => {
      console.log("Preview file:", file);
    };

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
          message: "Please select at least one file",
          trigger: "change",
        },
      ],
    });

    const resetForm = () => {
      formData.value = { nameAr: "", nameEn: "", files: [] };
      formRef.value?.resetFields();
    };

    const submit = async () => {
      if (!formRef.value) return;

      formRef.value.validate(async (valid: boolean) => {
        if (valid) {
          loading.value = true;
          const formDataToSend = new FormData();
          formDataToSend.append("nameAr", formData.value.nameAr);
          formDataToSend.append("nameEn", formData.value.nameEn);
          formData.value.files.forEach((file) => {
            if (file.raw) formDataToSend.append("files", file.raw);
          });

          // const response = await fetch("https://your-backend-url.com/upload", {
          //   method: "POST",
          //   body: formDataToSend,
          // });

          loading.value = false;
          emit("updateData", formData);

          Swal.fire({
            text: "Form has been successfully submitted!",
            icon: "success",
            confirmButtonText: "Ok, got it!",
            customClass: { confirmButton: "btn btn-primary" },
          });
          // if (response.ok) {
          //   Swal.fire({
          //     text: "Form has been successfully submitted!",
          //     icon: "success",
          //     confirmButtonText: "Ok, got it!",
          //     customClass: { confirmButton: "btn btn-primary" },
          //   }).then(resetForm);
          // } else {
          //   Swal.fire({
          //     text: "There was an error with the upload. Please try again.",
          //     icon: "error",
          //     confirmButtonText: "Ok, got it!",
          //     customClass: { confirmButton: "btn btn-primary" },
          //   });
          // }
        }
      });
    };

    watch(
      () => props.currentService,
      (newService) => {
        if (newService) {
          formData.value = {
            nameAr: newService.name,
            nameEn: newService.name,
            files: [
              {
                url: newService.photo,
                name: "",
              },
            ],
          };
        } else {
          resetForm();
        }
      },
      { immediate: true },
    );

    return {
      formData,
      rules,
      submit,
      formRef,
      loading,
      addCustomerModalRef,
      handleRemove,
      handlePreview,
      resetForm,
    };
  },
});
</script>
