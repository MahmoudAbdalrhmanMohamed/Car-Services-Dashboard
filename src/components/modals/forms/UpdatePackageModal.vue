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
          <h2 class="fw-bold">{{ $t("updatePackage") }}</h2>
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
            <div class="scroll-y me-n7 pe-7" id="kt_modal_add_customer_scroll">
              <!-- First Name -->
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("name")
                }}</label>
                <el-form-item prop="name">
                  <el-input
                    v-model="formData.name"
                    type="text"
                    :placeholder="$t('name')"
                  />
                </el-form-item>
              </div>

              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("description")
                }}</label>
                <el-form-item prop="description">
                  <el-input
                    v-model="formData.description"
                    type="text"
                    :placeholder="$t('description')"
                  />
                </el-form-item>
              </div>

              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("usersCount")
                }}</label>
                <el-form-item prop="userNumber">
                  <el-input
                    v-model="formData.userNumber"
                    type="number"
                    :placeholder="$t('usersCount')"
                  />
                </el-form-item>
              </div>

              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("methods")
                }}</label>
                <el-form-item prop="methods">
                  <el-input
                    v-model="formData.methods"
                    type="text"
                    :placeholder="$t('methods')"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("points")
                }}</label>
                <el-form-item prop="points">
                  <el-input
                    v-model="formData.points"
                    type="number"
                    :placeholder="$t('points')"
                  />
                </el-form-item>
              </div>
              <div class="fv-row mb-7">
                <label class="required fs-6 fw-semibold mb-2">{{
                  $t("duration")
                }}</label>
                <el-form-item prop="duration">
                  <el-input
                    v-model="formData.duration"
                    type="text"
                    :placeholder="$t('duration')"
                  />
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
              {{ $t("discard") }}
            </button>
            <button
              :data-kt-indicator="loading ? 'on' : null"
              class="btn btn-lg btn-primary d-flex items-center"
              type="submit"
            >
              <span v-if="!loading" class="indicator-label">
                {{ $t("updatePackage") }}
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

const props = defineProps({
  currentUser: {
    type: Object,
    default: () => ({}),
  },
});
const emit = defineEmits(["updateData"]);

const formRef = ref(null);
const loading = ref(false);
const formData = ref({
  name: "",
  description: "",
  userNumber: "",
  methods: "",
  points: "",
  duration: "",
});

const rules = ref({
  name: [{ required: true, message: "name is required", trigger: "blur" }],
  description: [
    { required: true, message: "description is required", trigger: "blur" },
  ],
  userNumber: [
    { required: true, message: "userNumber is required", trigger: "blur" },
  ],
  methods: [
    { required: true, message: "methods is required", trigger: "blur" },
  ],
  points: [{ required: true, message: "points is required", trigger: "blur" }],
  duration: [
    { required: true, message: "duration is required", trigger: "blur" },
  ],
});

const resetForm = () => {
  formRef.value.resetFields();
};

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true;
      emit("updateData", formData.value); // Emit formData directly
      loading.value = false;
      Swal.fire({
        text: "Package has been successfully updated!",
        icon: "success",
        confirmButtonText: "Ok, got it!",
        customClass: { confirmButton: "btn btn-primary" },
      });
      resetForm();
    }
  });
};

// Watch currentUser to update formData whenever currentUser changes
watch(
  () => props.currentUser,
  (newUser) => {
    if (newUser) {
      formData.value = {
        name: newUser.name,
        description: newUser.description,
        userNumber: newUser.userNumber,
        duration: newUser.duration,
        points: newUser.points,
        methods: newUser.methods,
      };
    } else {
      resetForm();
    }
  },
);
</script>
