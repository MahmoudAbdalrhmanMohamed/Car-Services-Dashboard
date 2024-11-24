<template>
  <div
    class="modal fade"
    id="kt_modal_update_schedule"
    ref="scheduleModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <!-- Modal Header -->
        <div class="modal-header">
          <h2 class="fw-bold">Update Schedule</h2>
          <button
            id="kt_modal_close"
            data-bs-dismiss="modal"
            class="btn btn-icon btn-sm btn-active-icon-primary"
            aria-label="Close Modal"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </button>
        </div>

        <!-- Modal Body -->
        <el-form
          @submit.prevent="submit"
          :model="formData"
          :rules="rules"
          ref="formRef"
        >
          <div class="modal-body py-10 px-lg-17">
            <div
              class="scroll-y me-n7 pe-7"
              id="kt_modal_schedule_scroll"
              data-kt-scroll="true"
              data-kt-scroll-activate="{default: false, lg: true}"
              data-kt-scroll-max-height="auto"
              data-kt-scroll-dependencies="#kt_modal_update_user_header"
              data-kt-scroll-wrappers="#kt_modal_update_user_scroll"
              data-kt-scroll-offset="300px"
            >
              <!-- Days of the Week -->
              <h4 class="fw-semibold mb-5">Working Days</h4>
              <el-form-item prop="day_week">
                <el-checkbox-group v-model="formData.day_week">
                  <el-checkbox
                    v-for="day in daysOfWeek"
                    :key="day.value"
                    :label="day.value"
                  >
                    {{ day.label }}
                  </el-checkbox>
                </el-checkbox-group>
              </el-form-item>

              <!-- Opening and Closing Times -->
              <h4 class="fw-semibold mb-5">Working Hours</h4>
              <el-form-item prop="openingCloseTime">
                <el-time-picker
                  v-model="formData.openingCloseTime"
                  is-range
                  range-separator="To"
                  start-placeholder="Opening Time"
                  end-placeholder="Closing Time"
                  class="w-100"
                />
              </el-form-item>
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
              <span v-if="!loading">Update Schedule</span>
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

// Props
const props = defineProps({
  currentUser: {
    type: Object,
    default: () => ({}),
  },
});

// Emit Event
const emit = defineEmits(["updateData"]);

// Form Data and Loading State
const formRef = ref(null);
const loading = ref(false);

const formData = ref({
  day_week: [], // Array of selected days
  openingCloseTime: [], // Array of [start, end] times
});

// Days of the Week Options
const daysOfWeek = [
  { label: "sunday", value: "sunday" },
  { label: "monday", value: "monday" },
  { label: "tuesday", value: "tuesday" },
  { label: "wednesday", value: "wednesday" },
  { label: "thursday", value: "thursday" },
  { label: "friday", value: "friday" },
  { label: "saturday", value: "saturday" },
];

// Validation Rules
const rules = {
  day_week: [
    {
      required: true,
      type: "array",
      message: "At least one day must be selected",
      trigger: "change",
    },
  ],
  openingCloseTime: [
    {
      required: true,
      type: "array",
      message: "Opening and closing times are required",
      trigger: "blur",
    },
  ],
};

// Watch for Prop Changes
watch(
  () => props.currentUser,
  (newUser) => {
    if (newUser) {
      formData.value.day_week = newUser.day_week || [];
      formData.value.openingCloseTime = [
        newUser.opening_time + ":00" || "",
        newUser.closing_time + ":00" || "",
      ];
      
    }
  },
);

// Reset Form Function
const resetForm = () => {
  formRef.value.resetFields();
};

// Submit Form Function
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true;

      // Emit the updated data
      const updatedData = {
        id: props.currentUser.id,
        day_week: formData.value.day_week,
        opening_time: formData.value.openingCloseTime[0],
        closing_time: formData.value.openingCloseTime[1],
      };

      setTimeout(() => {
        emit("updateData", updatedData);
        loading.value = false;
        Swal.fire("Schedule updated successfully!", "", "success");
        resetForm();
      }, 1500);
    }
  });
};
</script>

<style scoped>
.modal-header h2 {
  font-weight: bold;
}
</style>
