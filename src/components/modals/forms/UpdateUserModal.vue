<template>
  <div
    class="modal fade"
    id="kt_modal_update_user"
    ref="updateUserModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <!-- Modal Header -->
        <div class="modal-header" id="kt_modal_update_user_header">
          <h2 class="fw-bold">Update User</h2>
          <button
            id="kt_modal_update_user_close"
            data-bs-dismiss="modal"
            class="btn btn-icon btn-sm btn-active-icon-primary"
            aria-label="Close Modal"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </button>
        </div>

        <!-- Form -->
        <el-form
          @submit.prevent="submit"
          :model="formData"
          :rules="rules"
          ref="formRef"
        >
          <!-- Modal Body -->
          <div class="modal-body py-10 px-lg-17">
            <div class="scroll-y me-n7 pe-7" id="kt_modal_update_user_scroll">
              <!-- First Name -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">First Name</label>
                <el-form-item prop="firstName">
                  <el-input
                    v-model="formData.firstName"
                    type="text"
                    placeholder="First Name"
                  />
                </el-form-item>
              </div>

              <!-- Last Name -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">Last Name</label>
                <el-form-item prop="lastName">
                  <el-input
                    v-model="formData.lastName"
                    type="text"
                    placeholder="Last Name"
                  />
                </el-form-item>
              </div>

              <!-- Phone Number -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"
                  >Phone Number</label
                >
                <el-form-item prop="phoneNum">
                  <el-input
                    v-model="formData.phoneNum"
                    type="tel"
                    placeholder="Phone Number"
                  />
                </el-form-item>
              </div>

              <!-- Car Year -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">Car Year</label>
                <el-form-item prop="carYear">
                  <el-input
                    v-model="formData.carYear"
                    type="number"
                    placeholder="Car Year"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">points</label>
                <el-form-item prop="points">
                  <el-input
                    v-model="formData.points"
                    type="number"
                    placeholder="points"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"
                  >Points Transaction</label
                >
                <el-form-item prop="points">
                  <el-input
                    v-model="formData.pointsTransaction"
                    type="number"
                    placeholder="points Transaction"
                  />
                </el-form-item>
              </div>

              <!-- Car Model -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">Car Model</label>
                <el-form-item prop="carModel">
                  <el-input
                    v-model="formData.carModel"
                    type="text"
                    placeholder="Car Model"
                  />
                </el-form-item>
              </div>

              <!-- Verified Switch -->
              <div class="fv-row mb-7">
                <el-form-item label="Verified">
                  <el-switch v-model="formData.verified" />
                </el-form-item>
              </div>

              <!-- File Upload -->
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

          <!-- Modal Footer -->
          <div class="modal-footer flex-center">
            <button
              type="button"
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
                Update User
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
import Swal from "sweetalert2/dist/sweetalert2.js";

// Define props and emit
const props = defineProps({
  currentUser: {
    type: Object,
    default: () => ({}),
  },
});
const emit = defineEmits(["updateData"]);

const formRef = ref(null);
const updateUserModalRef = ref(null);
const loading = ref(false);

// Initialize form data
const formData = ref({
  firstName: "",
  lastName: "",
  phoneNum: "",
  carModel: "",
  carYear: "",
  points: "",
  pointsTransaction: "",
  verified: false,
  files: [],
});

// Validation rules
const rules = ref({
  firstName: [
    { required: true, message: "First name is required", trigger: "blur" },
  ],
  lastName: [
    { required: true, message: "Last name is required", trigger: "blur" },
  ],
  phoneNum: [
    { required: true, message: "Phone number is required", trigger: "blur" },
    {
      pattern: /^[0-9]+$/,
      message: "Phone number must be numeric",
      trigger: "blur",
    },
  ],
  carYear: [
    { required: true, message: "Year is required", trigger: "blur" },
    {
      validator: (rule, value, callback) => {
        const yearRegex = /^[0-9]{4}$/;
        if (!yearRegex.test(value))
          callback(new Error("Year must be a 4-digit number"));
        else callback();
      },
      trigger: "blur",
    },
  ],
  carModel: [
    { required: true, message: "Car model is required", trigger: "blur" },
  ],
  points: [{ required: true, message: "points is required", trigger: "blur" }],
  pointsTransaction: [
    { required: true, message: "points is required", trigger: "blur" },
  ],
  files: [
    {
      required: true,
      message: "Please select at least one file",
      trigger: "change",
    },
  ],
});

// Reset form and close modal
const resetForm = () => {
  formRef.value.resetFields();
};

// Handle form submission
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true;
      emit("updateData", formData.value);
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

// Watch prop to update form data
watch(
  () => props.currentUser,
  (newUser) => {
    if (newUser) {
      formData.value = {
        firstName: newUser.firstName || "",
        lastName: newUser.lastName || "",
        phoneNum: newUser.phone || "",
        carModel: newUser.carModel || "",
        carYear: newUser.carYear || "",
        points: newUser.points || "",
        pointsTransaction: newUser.pointsTransaction || "",
        verified: newUser.verified || false,
        files: newUser.photo ? [{ url: newUser.photo }] : [],
      };
    } else {
      resetForm();
    }
  },
);
</script>
