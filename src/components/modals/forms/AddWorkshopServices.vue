<template>
  <div
    class="modal fade"
    id="kt_modal_add_serices"
    ref="addCustomerModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header" id="kt_modal_add_customer_header">
          <h2 class="fw-bold">{{ $t("addService") }}</h2>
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
                  {{ $t("selectService") }}
                </label>
                <el-form-item prop="serviceId">
                  <el-select
                    v-model="formData.serviceId"
                    filterable
                    placeholder="Select a service"
                  >
                    <el-option
                      v-for="service in services"
                      :key="service.id"
                      :label="service.name.en"
                      :value="service.id"
                    />
                  </el-select>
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
            >
              {{ $t("discard") }}
            </button>
            <button
              :data-kt-indicator="loading ? 'on' : null"
              class="btn btn-lg btn-primary d-flex items-center"
              type="submit"
            >
              <span v-if="!loading" class="indicator-label">
                {{ $t("addService") }}
                <KTIcon icon-name="arrow-right" icon-class="fs-2 me-2 me-0" />
              </span>
              <span v-if="loading" class="indicator-progress">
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
import Swal from "sweetalert2/dist/sweetalert2.js";
import { useFetch } from "@vueuse/core";
import { hideModal } from "../../../core/helpers/modal.ts";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

const { t } = useI18n();
const emit = defineEmits(["newRow"]);

const formRef = ref(null);
const addCustomerModalRef = ref(null);
const loading = ref(false);
const services = ref([]); // To store fetched services
const formData = ref({
  serviceId: "", // Only service ID will be sent
});

// Fetch all services from the API
const fetchServices = async () => {
  let page = 1;
  let allModels = [];
  let hasMorePages = true;
  try {
    const { data } = await useFetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/services`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    ).json();

    if (data.value?.status) {
      services.value = data.value.data.data; // Assuming the API returns data in this structure
    } else {
      throw new Error("Failed to fetch services");
    }
  } catch (error) {
    console.error("Error fetching services:", error);
    Swal.fire({
      text: t("fetchServicesError"),
      icon: "error",
      confirmButtonText: t("tryAgain"),
      customClass: { confirmButton: "btn btn-danger" },
    });
  }
};

// Fetch services when the component is mounted

fetchServices();

const rules = ref({
  serviceId: [
    {
      required: true,
      message: t("serviceSelectionError"),
      trigger: "blur",
    },
  ],
});

const resetForm = () => {
  formData.value.serviceId = "";
  if (formRef.value) formRef.value.resetFields();
};

const submit = async () => {
  if (!formRef.value) return;

  formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true;

      try {
        const { data } = await useFetch(
          `${import.meta.env.VITE_APP_API_URL_MEGATRON}/workshop/${id.value}/services`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            },
            body: JSON.stringify({
              service_id: formData.value.serviceId, // Send only service_id
            }),
          },
        ).json();

        loading.value = false;

        if (data?.value?.status) {
          resetForm();
          Swal.fire({
            text: t("formSubmitSuccess"),
            icon: "success",
            confirmButtonText: t("ok"),
            customClass: { confirmButton: "btn btn-primary" },
          });
          hideModal(addCustomerModalRef.value);
          emit("newRow", data.value);
        } else {
          throw new Error(t("formSubmitError"));
        }
      } catch (error) {
        loading.value = false;
        Swal.fire({
          text: t("formSubmitError"),
          icon: "error",
          confirmButtonText: t("tryAgain"),
          customClass: { confirmButton: "btn btn-danger" },
        });
      }
    }
  });
};
const id = ref();

const route = useRoute();
id.value = route.params.workshop;
</script>
