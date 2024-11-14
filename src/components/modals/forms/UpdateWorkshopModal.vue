<template>
  <div
    class="modal fade"
    id="kt_modal_update_workshop"
    ref="addCustomerModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">Update Workshop</h2>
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

              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">address</label>
                <el-form-item prop="address">
                  <el-input
                    v-model="formData.address"
                    type="text"
                    placeholder="address"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">phone</label>
                <el-form-item prop="phone">
                  <el-input
                    v-model="formData.phone"
                    type="tel"
                    placeholder="phone"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">rating</label>
                <el-form-item prop="rating">
                  <el-input
                    v-model.number="formData.rating"
                    type="number"
                    min="1"
                    max="5"
                    placeholder="rating (1-5)"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">services</label>
                <el-form-item prop="services">
                  <el-input
                    v-model="formData.services"
                    type="text"
                    placeholder="services"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"
                  >description</label
                >
                <el-form-item prop="description">
                  <el-input
                    v-model="formData.description"
                    type="text"
                    placeholder="description"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">visits</label>
                <el-form-item prop="visits">
                  <el-input
                    v-model="formData.visits"
                    type="number"
                    placeholder="visits"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">models</label>
                <el-form-item prop="models">
                  <el-input
                    v-model="formData.models"
                    type="text"
                    placeholder="models"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">instagram</label>
                <el-form-item prop="socialMedias">
                  <el-input
                    v-model="formData.socialMedias[0].url"
                    type="text"
                    placeholder="instagram url"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">facebook</label>
                <el-form-item prop="socialMedias">
                  <el-input
                    v-model="formData.socialMedias[1].url"
                    type="text"
                    placeholder="facebook url"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">whatsapp</label>
                <el-form-item prop="socialMedias">
                  <el-input
                    v-model="formData.socialMedias[2].url"
                    type="text"
                    placeholder="whatsapp url"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">telegram</label>
                <el-form-item prop="socialMedias">
                  <el-input
                    v-model="formData.socialMedias[3].url"
                    type="text"
                    placeholder="telegram url"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"
                  >Days Per Week</label
                >
                <el-form-item prop="daysPerWeek">
                  <el-input
                    v-model="formData.daysPerWeek"
                    type="text"
                    placeholder="daysPerWeek sat-fri"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"
                  >Opening - CloseTime</label
                >
                <el-form-item prop="opening_CloseTime">
                  <el-input
                    v-model="formData.opening_CloseTime"
                    type="text"
                    placeholder="Opening - CloseTime"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"
                  >Upload Photo</label
                >
                <el-form-item prop="files">
                  <el-upload
                    v-model:file-list="formData.files"
                    class="upload-demo"
                    :limit="1"
                    :auto-upload="false"
                    list-type="picture-card"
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
            <button type="button" class="btn btn-light me-3" @click="resetForm">
              Discard
            </button>
            <button
              :data-kt-indicator="loading ? 'on' : null"
              class="btn btn-lg btn-primary"
              type="submit"
            >
              <span v-if="!loading" class="indicator-label"
                >Update Workshop</span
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
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import Swal from "sweetalert2";

const emit = defineEmits(["updateData"]);

const props = defineProps({
  currentWorkshop: {
    type: Object,
    default: () => ({}),
  },
});

const loading = ref(false);
const formRef = ref(null);
const formData = ref({
  nameAr: "",
  nameEn: "",
  address: "",
  phone: "",
  description: "",
  rating: "",
  services: "",
  visits: "",
  models: "",
  opening_CloseTime: "",
  socialMedias: [
    { platform: "instagram", url: "" },
    { platform: "facebook", url: "" },
    { platform: "whatsapp", url: "" },
    { platform: "telegram", url: "" },
  ],
  daysPerWeek: "",
  files: [],
});

const rules = {
  nameAr: [
    {
      required: true,
      message: "Workshop name in Arabic is required",
      trigger: "blur",
    },
  ],
  nameEn: [
    {
      required: true,
      message: "Workshop name in English is required",
      trigger: "blur",
    },
  ],
  address: [
    {
      required: true,
      message: "address is required",
      trigger: "blur",
    },
  ],
  phone: [
    {
      required: true,
      message: "phone is required",
      trigger: "blur",
    },
  ],
  description: [
    {
      required: true,
      message: "description is required",
      trigger: "blur",
    },
  ],
  rating: [
    {
      required: true,
      message: "Rating is required",
      trigger: "blur",
    },
    {
      type: "number",
      min: 1,
      max: 5,
      message: "Rating must be between 1 and 5",
      trigger: "blur",
    },
  ],
  services: [
    {
      required: true,
      message: "ervices is required",
      trigger: "blur",
    },
  ],
  visits: [
    {
      required: true,
      message: "visits is required",
      trigger: "blur",
    },
    {
      type: "number",
      message: "visits must be a valid number",
      trigger: "blur",
    },
  ],
  models: [
    {
      required: true,
      message: "models is required",
      trigger: "blur",
    },
  ],
  socialMedias: [
    {
      required: true,
      message: "Social media URL is required",
      trigger: "blur",
    },
  ],
  daysPerWeek: [
    {
      required: true,
      message: "Days Per Week is required",
      trigger: "blur",
    },
  ],
  opening_CloseTime: [
    {
      required: true,
      message: "Opening and closing times are required",
      trigger: "blur",
    },
  ],
};

const resetForm = () => {
  formData.value = {
    nameAr: "",
    nameEn: "",
    address: "",
    phone: "",
    description: "",
    rating: "",
    services: "",
    visits: "",
    models: "",
    socialMedias: [
      { platform: "instagram", url: "" },
      { platform: "facebook", url: "" },
      { platform: "whatsapp", url: "" },
      { platform: "telegram", url: "" },
    ],
    daysPerWeek: "",
    opening_CloseTime: "",
    files: [],
  };
  formRef.value.resetFields();
};

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true;
      emit("updateData", formData.value);
      setTimeout(() => {
        loading.value = false;
        Swal.fire("Form submitted successfully!", "", "success");
        resetForm();
      }, 1500);
    }
  });
};

watch(
  () => props.currentWorkshop,
  (newWorkshop) => {
    if (newWorkshop && Object.keys(newWorkshop).length > 0) {
      formData.value = {
        nameAr: newWorkshop.name,
        nameEn: newWorkshop.name,
        address: newWorkshop.address,
        phone: newWorkshop.phone,
        description: newWorkshop.description,
        rating: newWorkshop.rating,
        services: newWorkshop.services,
        visits: newWorkshop.visits,
        models: newWorkshop.models,
        opening_CloseTime: newWorkshop.opening_CloseTime,
        socialMedias: newWorkshop.socialMedias,
        daysPerWeek: newWorkshop.daysPerWeek,
        files: [{ url: newWorkshop.photo, name: "" }],
      };
    } else {
      resetForm();
    }
  },
);
</script>
