<template>
  <div
    class="modal fade"
    id="kt_modal_add_brand_name"
    ref="addCustomerModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">Add Brand</h2>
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
                <label class="required fs-6 fw-semibold mb-2"
                  >Name In Arabic</label
                >
                <el-form-item prop="nameAr">
                  <el-input
                    v-model="formData.nameAr"
                    type="text"
                    placeholder="الاسم باللغة العربية"
                  />
                </el-form-item>
              </div>

              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"
                  >Name In English</label
                >
                <el-form-item prop="nameEn">
                  <el-input
                    v-model="formData.nameEn"
                    type="text"
                    placeholder="Name in English"
                  />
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
              <span v-if="!loading" class="indicator-label">Add Brand</span>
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
  </div>
</template>

<script setup>
import { ref } from "vue";
import Swal from "sweetalert2";

const emit = defineEmits(["data"]);

const loading = ref(false);
const formRef = ref(null);
const formData = ref({
  nameAr: "",
  nameEn: "",
  models: [{ nameAr: "", nameEn: "", years: [{ year: "" }] }],
});

// Validation rules
const rules = {
  nameAr: [
    {
      required: true,
      message: "Brand name in Arabic is required",
      trigger: "change",
    },
  ],
  nameEn: [
    {
      required: true,
      message: "Brand name in English is required",
      trigger: "change",
    },
  ],
};

const validateYear = (rule, value, callback) => {
  const yearRegex = /^[0-9]{4}$/;
  if (!value || !yearRegex.test(value)) {
    callback(new Error("Year must be a 4-digit number"));
  } else {
    callback();
  }
};

const addModel = () => {
  formData.value.models.push({
    nameAr: "",
    nameEn: "",
    years: [{ year: "" }],
  });
};

const removeModel = (index) => {
  formData.value.models.splice(index, 1);
};

const addYear = (modelIndex) => {
  formData.value.models[modelIndex].years.push({ year: "" });
};

const removeYear = (modelIndex, yearIndex) => {
  formData.value.models[modelIndex].years.splice(yearIndex, 1);
};

const resetForm = () => {
  formData.value = {
    nameAr: "",
    nameEn: "",
    models: [{ nameAr: "", nameEn: "", years: [{ year: "" }] }],
  };
  formRef.value.resetFields();
};

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true;
      emit("data", formData.value);
      setTimeout(() => {
        loading.value = false;
        Swal.fire("Form submitted successfully!", "", "success");
        resetForm();
      }, 1500);
    }
  });
};
</script>
