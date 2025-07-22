<template>
  <div
    class="modal fade"
    id="kt_modal_add_userV2"
    ref="addUserModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header" id="kt_modal_add_user_header">
          <h2 class="fw-bold">Add User</h2>
          <button
            id="kt_modal_add_user_close"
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
            <div class="scroll-y me-n7 pe-7" id="kt_modal_add_user_scroll">
              <!-- First Name -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">
                  First Name
                </label>
                <el-form-item prop="first_name">
                  <el-input
                    v-model="formData.first_name"
                    type="text"
                    placeholder="First Name"
                  />
                </el-form-item>
              </div>

              <!-- Last Name -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">
                  Last Name
                </label>
                <el-form-item prop="last_name">
                  <el-input
                    v-model="formData.last_name"
                    type="text"
                    placeholder="Last Name"
                  />
                </el-form-item>
              </div>

              <!-- Phone -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"> Phone </label>
                <el-form-item prop="phone">
                  <el-input
                    v-model="formData.phone"
                    type="tel"
                    placeholder="Phone"
                  />
                </el-form-item>
              </div>

              <!-- Password -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"> Password </label>
                <el-form-item prop="password">
                  <el-input
                    v-model="formData.password"
                    type="password"
                    placeholder="Password"
                    show-password
                  />
                </el-form-item>
              </div>

              <!-- Confirm Password -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">
                  Confirm Password
                </label>
                <el-form-item prop="password_confirmation">
                  <el-input
                    v-model="formData.password_confirmation"
                    type="password"
                    placeholder="Confirm Password"
                    show-password
                  />
                </el-form-item>
              </div>
            </div>
          </div>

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
              class="btn btn-lg btn-primary"
              type="submit"
              :disabled="loading"
            >
              <span v-if="!loading">Add User</span>
              <span v-if="loading">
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
import { hideModal } from "../../../core/helpers/modal.ts";

const emit = defineEmits(["userAdded"]);

const formRef = ref(null);
const addUserModalRef = ref(null);
const loading = ref(false);

const formData = ref({
  first_name: "",
  last_name: "",
  phone: "",
  password: "",
  password_confirmation: "",
});

const validatePasswordConfirm = (rule, value, callback) => {
  if (value !== formData.value.password) {
    callback(new Error("Passwords don't match"));
  } else {
    callback();
  }
};

const rules = {
  first_name: [
    { required: true, message: "First name is required", trigger: "blur" },
    { min: 2, message: "Minimum length is 2 characters", trigger: "blur" },
  ],
  last_name: [
    { required: true, message: "Last name is required", trigger: "blur" },
    { min: 2, message: "Minimum length is 2 characters", trigger: "blur" },
  ],
  phone: [
    { required: true, message: "Phone is required", trigger: "blur" },
    {
      pattern: /^[0-9]{10,15}$/,
      message: "Invalid phone number",
      trigger: "blur",
    },
  ],
  password: [
    { required: true, message: "Password is required", trigger: "blur" },
    { min: 6, message: "Minimum length is 6 characters", trigger: "blur" },
  ],
  password_confirmation: [
    { required: true, message: "Please confirm password", trigger: "blur" },
    { validator: validatePasswordConfirm, trigger: "blur" },
  ],
};

const resetForm = () => {
  formData.value = {
    first_name: "",
    last_name: "",
    phone: "",
    password: "",
    password_confirmation: "",
  };
  if (formRef.value) formRef.value.resetFields();
};

const submit = async () => {
  if (!formRef.value) return;

  try {
    const valid = await formRef.value.validate();
    if (!valid) return;

    loading.value = true;

    // Prepare the data to send (exclude password_confirmation)
    const { ...userData } = formData.value;

    // Example API call - replace with your actual API endpoint
    const response = await fetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/users`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify(userData),
      },
    );

    const data = await response.json();

    if (response.ok && data?.status) {
      Swal.fire("User added successfully!", "", "success");
      emit("userAdded");
      resetForm();
      hideModal("#kt_modal_add_userV2");
    } else {
      Swal.fire({
        icon: "error",
        text: data.message || "Failed to add user",
      });
    }
  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: err.message || "An unexpected error occurred",
    });
    console.error("Error adding user:", err);
  } finally {
    loading.value = false;
  }
};
</script>
