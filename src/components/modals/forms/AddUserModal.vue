<template>
  <div
    class="modal fade"
    id="kt_modal_add_user"
    ref="addCustomerModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <!-- Modal Dialog -->
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <!-- Modal Header -->
        <div class="modal-header" id="kt_modal_add_customer_header">
          <h2 class="fw-bold">Add User</h2>
          <button
            id="kt_modal_add_customer_close"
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
            <div class="scroll-y me-n7 pe-7" id="kt_modal_add_customer_scroll">
              <!-- First Name -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("firstName")
                }}</label>
                <el-form-item prop="firstName">
                  <el-input
                    v-model="formData.firstName"
                    type="text"
                    :placeholder="$t('firstName')"
                  />
                </el-form-item>
              </div>

              <!-- Last Name -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("lastName")
                }}</label>
                <el-form-item prop="lastName">
                  <el-input
                    v-model="formData.lastName"
                    type="text"
                    :placeholder="$t('lastName')"
                  />
                </el-form-item>
              </div>

              <!-- Phone Number -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("phoneNum")
                }}</label>
                <el-form-item prop="phoneNum">
                  <el-input
                    v-model="formData.phoneNum"
                    type="tel"
                    :placeholder="$t('phoneNum')"
                  />
                </el-form-item>
              </div>

              <!-- Car Year -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("carYear")
                }}</label>
                <el-form-item prop="carYear">
                  <el-input
                    v-model="formData.carYear"
                    type="number"
                    :placeholder="$t('carYear')"
                  />
                </el-form-item>
              </div>

              <!-- Car Model -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("carModel")
                }}</label>
                <el-form-item prop="carModel">
                  <el-input
                    v-model="formData.carModel"
                    type="text"
                    :placeholder="$t('carModel')"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"> points </label>
                <el-form-item prop="points">
                  <el-input
                    v-model.number="formData.points"
                    type="number"
                    placeholder="points"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2"> points Transaction </label>
                <el-form-item prop="pointsTransaction">
                  <el-input
                    v-model.number="formData.pointsTransaction"
                    type="number"
                    placeholder="points Transaction"
                  />
                </el-form-item>
              </div>

              <!-- Verified Switch -->
              <div class="fv-row mb-7">
                <el-form-item :label="$t('verified')">
                  <el-switch v-model="formData.verified" />
                </el-form-item>
              </div>

              <!-- File Upload -->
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
                    list-type="picture-card"
                  >
                    <el-button type="primary">{{ $t("selectFile") }}</el-button>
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
              id="kt_modal_add_customer_cancel"
              class="btn btn-light me-3"
              @click="resetForm"
              aria-label="Discard Changes"
            >
              {{ $t("discard") }}
            </button>
            <button
              :data-kt-indicator="loading ? 'on' : null"
              class="btn btn-lg btn-primary d-flex items-center"
              type="submit"
            >
              <span v-if="!loading" class="indicator-label">
                {{ $t("addUser") }}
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

<script>
import { defineComponent, ref } from "vue";
import Swal from "sweetalert2/dist/sweetalert2.js";

export default defineComponent({
  name: "add-customer-modal",
  setup(_, { emit }) {
    const formRef = ref(null);
    const addCustomerModalRef = ref(null);
    const loading = ref(false);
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

    const validateYear = (rule, value, callback) => {
      const yearRegex = /^[0-9]{4}$/;
      if (!value || !yearRegex.test(value)) {
        callback(new Error("Year must be a 4-digit number"));
      } else {
        callback();
      }
    };

    const rules = ref({
      firstName: [
        { required: true, message: "First name is required", trigger: "blur" },
      ],
      lastName: [
        { required: true, message: "Last name is required", trigger: "blur" },
      ],
      phoneNum: [
        {
          required: true,
          message: "Phone number is required",
          trigger: "blur",
        },
        {
          pattern: /^[0-9]+$/,
          message: "Phone number must be numeric",
          trigger: "blur",
        },
      ],
      carYear: [
        { required: true, message: "Year is required", trigger: "blur" },
        { validator: validateYear, trigger: "blur" },
      ],
      carModel: [
        { required: true, message: "Car model is required", trigger: "blur" },
      ],
      points: [
        { required: true, message: "points is required", trigger: "blur" },
      ],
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

    const resetForm = () => {
      formData.value = {
        firstName: "",
        lastName: "",
        phoneNum: "",
        carModel: "",
        carYear: "",
        pointsTransaction: "",
        verified: false,
        files: [],
      };
      if (formRef.value) formRef.value.resetFields();
    };

    const submit = async () => {
      if (!formRef.value) return;

      formRef.value.validate((valid) => {
        if (valid) {
          loading.value = true;
          emit("newRow", formData.value);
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

    return {
      formData,
      rules,
      submit,
      formRef,
      loading,
      addCustomerModalRef,
      resetForm,
      validateYear,
    };
  },
});
</script>
