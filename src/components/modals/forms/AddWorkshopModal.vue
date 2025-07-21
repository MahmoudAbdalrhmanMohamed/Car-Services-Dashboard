<template>
  <div
    class="modal fade"
    id="kt_modal_add_workshop"
    ref="addCustomerModalRef"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">{{ $t("addWorkshop") }}</h2>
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
              <!-- Steps -->
              <el-steps
                :active="activeStep"
                finish-status="success"
                class="mb-10"
              >
                <el-step title="Account Info" />
                <el-step title="Workshop Details" />
                <el-step title="Services & Models" />
                <el-step title="Schedule" />
              </el-steps>

              <!-- Step 1: Account Information -->
              <div v-show="activeStep === 0">
                <h4 class="fw-bold mb-5">Account Information</h4>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2"
                    >First Name</label
                  >
                  <el-form-item prop="first_name">
                    <el-input
                      v-model="formData.first_name"
                      placeholder="First Name"
                    />
                  </el-form-item>
                </div>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2"
                    >Last Name</label
                  >
                  <el-form-item prop="last_name">
                    <el-input
                      v-model="formData.last_name"
                      placeholder="Last Name"
                    />
                  </el-form-item>
                </div>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2">Phone</label>
                  <el-form-item prop="phone">
                    <el-input
                      @blur="tyestPhone"
                      v-model="formData.phone"
                      placeholder="Phone Number"
                    />
                  </el-form-item>
                </div>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2">Password</label>
                  <el-form-item prop="password">
                    <el-input
                      v-model="formData.password"
                      type="password"
                      placeholder="Password"
                    />
                  </el-form-item>
                </div>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2"
                    >Confirm Password</label
                  >
                  <el-form-item prop="password_confirmation">
                    <el-input
                      v-model="formData.password_confirmation"
                      type="password"
                      placeholder="Confirm Password"
                    />
                  </el-form-item>
                </div>
              </div>

              <!-- Step 2: Workshop Details -->
              <div v-show="activeStep === 1">
                <h4 class="fw-bold mb-5">Workshop Details</h4>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2"
                    >Workshop Name</label
                  >
                  <el-form-item prop="name">
                    <el-input
                      v-model="formData.name"
                      placeholder="Workshop Name"
                    />
                  </el-form-item>
                </div>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2">Logo</label>
                  <el-form-item prop="logo_file">
                    <el-upload
                      v-model:file-list="formData.logo_file"
                      :limit="1"
                      :auto-upload="false"
                      list-type="picture-card"
                      :on-change="handleLogoUpload"
                      :on-remove="handleLogoRemove"
                    >
                      <el-button type="primary">Select Logo</el-button>
                      <template v-if="logoError" #tip>
                        <div class="el-upload__tip text-red-500">
                          {{ $t("messageError") }}
                        </div>
                      </template>
                    </el-upload>
                  </el-form-item>
                </div>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2">Address</label>
                  <el-form-item prop="address">
                    <el-input
                      v-model="formData.address"
                      placeholder="Workshop Address"
                    />
                  </el-form-item>
                </div>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2"
                    >Description</label
                  >
                  <el-form-item prop="description">
                    <el-input
                      type="textarea"
                      :rows="4"
                      v-model="formData.description"
                      placeholder="Workshop Description"
                    />
                  </el-form-item>
                </div>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2">Location</label>
                  <button
                    class="bg-blue-500 rounded-xl px-4 py-2 flex items-center justify-center gap-2"
                    @click="getCurrentLocation"
                    type="button"
                    :disabled="loading"
                  >
                    <span
                      v-if="loading"
                      class="spinner-border spinner-border-sm"
                    ></span>
                    {{ loading ? "Getting Location..." : "Current Location" }}
                  </button>
                  <div class="gap-4 hidden">
                    <el-form-item prop="latitude" class="flex-1">
                      <el-input
                        v-model="formData.latitude"
                        placeholder="Latitude"
                      />
                    </el-form-item>
                    <el-form-item prop="longitude" class="flex-1">
                      <el-input
                        v-model="formData.longitude"
                        placeholder="Longitude"
                      />
                    </el-form-item>
                  </div>
                  <div class="mt-3">
                    <MapboxMap
                      style="height: 300px; width: 100%"
                      :zoom="12"
                      :center="[
                        formData.longitude || 0,
                        formData.latitude || 0,
                      ]"
                      map-style="mapbox://styles/yasta/cm6f68so800ao01r5dbboe5o5"
                      access-token="pk.eyJ1IjoieWFzdGEiLCJhIjoiY200cmhta2h1MDUxdzJ2c2J1Z2d4Z3VlcCJ9.DpzpUq61dpH0mYXqPYZjdw"
                    >
                      <MapboxMarker
                        v-if="formData.latitude && formData.longitude"
                        :lng-lat="[
                          Number(formData.longitude),
                          Number(formData.latitude),
                        ]"
                        color="red"
                        :draggable="true"
                        @mb-dragend="handleMapClick"
                      />
                    </MapboxMap>
                  </div>
                </div>

                <div class="fv-row mb-7">
                  <label class="required fs-6 fw-semibold mb-2"
                    >Workshop Phone</label
                  >
                  <el-form-item prop="phone_workshop">
                    <el-input
                      v-model="formData.phone_workshop"
                      placeholder="Workshop Phone"
                    />
                  </el-form-item>
                </div>
              </div>

              <!-- Step 3: Services & Models -->
              <div v-show="activeStep === 2">
                <h4 class="fw-bold mb-5">Services & Models</h4>

                <!-- Services Multi-Select -->
                <div class="fv-row mb-10">
                  <label class="fs-6 fw-semibold mb-2">Services</label>
                  <el-form-item prop="services">
                    <el-select
                      v-model="formData.services"
                      placeholder="Select services"
                      size="large"
                      class="w-full"
                      multiple
                      filterable
                      remote
                      :remote-method="fetchServices"
                      @popup-scroll="fetchMoreServices"
                      :loading="servicesLoading"
                    >
                      <el-option
                        v-for="service in availableServices"
                        :key="service.id"
                        :label="service.name[locale]"
                        :value="service.id"
                      >
                        <div
                          class="flex items-center gap-4"
                          v-if="service.image"
                        >
                          <img
                            :src="service.image"
                            class="w-12 h-12"
                            :alt="service.name[locale]"
                          />
                          <p>{{ service.name[locale] }}</p>
                        </div>
                        <span v-else>{{ service.name[locale] }}</span>
                      </el-option>
                    </el-select>
                  </el-form-item>
                </div>

                <!-- Models Multi-Select -->
                <div class="fv-row mb-10">
                  <label class="fs-6 fw-semibold mb-2">Models</label>
                  <el-form-item prop="models">
                    <el-select
                      v-model="formData.models"
                      placeholder="Select models"
                      size="large"
                      class="w-full"
                      multiple
                      filterable
                      remote
                      :remote-method="fetchModels"
                      @popup-scroll="fetchMoreModels"
                      :loading="modelsLoading"
                    >
                      <el-option
                        v-for="model in availableModels"
                        :key="model.id"
                        :label="model.name[locale]"
                        :value="model.id"
                      >
                        <div class="flex items-center gap-4" v-if="model.image">
                          <img
                            :src="model.image"
                            class="w-12 h-12"
                            :alt="model.name[locale]"
                          />
                          <p>{{ model.name[locale] }}</p>
                        </div>
                        <span v-else>{{ model.name[locale] }}</span>
                      </el-option>
                    </el-select>
                  </el-form-item>
                </div>

                <div class="fv-row mb-10">
                  <label class="fs-6 fw-semibold mb-2">Workshop Images</label>
                  <el-form-item prop="images">
                    <el-upload
                      v-model:file-list="formData.images"
                      multiple
                      :auto-upload="false"
                      list-type="picture-card"
                      :on-change="handleImageUpload"
                      :on-remove="handleImageRemove"
                    >
                      <el-button type="primary">Select Images</el-button>
                    </el-upload>
                  </el-form-item>
                </div>

                <div class="fv-row mb-10">
                  <label class="fs-6 fw-semibold mb-2">Social Media</label>
                  <div
                    v-for="(social, index) in formData.socials"
                    :key="index"
                    class="mb-4"
                  >
                    <div class="d-flex gap-4">
                      <el-form-item
                        :prop="'socials.' + index + '.platform'"
                        :rules="socialRules.platform"
                        class="flex-1"
                      >
                        <el-select
                          v-model="social.platform"
                          placeholder="Platform"
                          class="w-full"
                        >
                          <el-option label="Facebook" value="facebook" />
                          <el-option label="Instagram" value="instagram" />
                          <el-option label="Twitter" value="twitter" />
                          <el-option label="LinkedIn" value="linkedin" />
                          <el-option label="YouTube" value="youtube" />
                        </el-select>
                      </el-form-item>
                      <el-form-item
                        :prop="'socials.' + index + '.url'"
                        :rules="socialRules.url"
                        class="flex-1"
                      >
                        <el-input v-model="social.url" placeholder="URL" />
                      </el-form-item>
                      <el-button
                        @click="removeSocial(index)"
                        type="danger"
                        icon="el-icon-delete"
                        circle
                      />
                    </div>
                  </div>
                  <el-button
                    @click="addSocial"
                    type="primary"
                    icon="el-icon-plus"
                  >
                    Add Social Media
                  </el-button>
                </div>
              </div>

              <!-- Step 4: Schedule -->
              <div v-show="activeStep === 3">
                <h4 class="fw-bold mb-5">Working Schedule</h4>

                <div
                  v-for="(schedule, index) in formData.schedules"
                  :key="index"
                  class="mb-8"
                >
                  <div
                    class="d-flex justify-content-between align-items-center mb-4"
                  >
                    <h5 class="fw-semibold">Day {{ index + 1 }}</h5>
                    <el-button
                      v-if="index > 0"
                      @click="removeSchedule(index)"
                      type="danger"
                      icon="el-icon-delete"
                      circle
                    />
                  </div>

                  <div class="fv-row mb-5">
                    <label class="fs-6 fw-semibold mb-2">Day of Week</label>
                    <el-form-item
                      :prop="'schedules.' + index + '.day_week'"
                      :rules="scheduleRules.day_week"
                    >
                      <el-select
                        v-model="schedule.day_week"
                        placeholder="Select day"
                        class="w-full"
                      >
                        <el-option
                          v-for="day in daysOfWeek"
                          :key="day.value"
                          :label="day.label"
                          :value="day.value"
                        />
                      </el-select>
                    </el-form-item>
                  </div>

                  <div class="fv-row">
                    <label class="fs-6 fw-semibold mb-2">Working Hours</label>
                    <el-form-item
                      :prop="'schedules.' + index + '.opening_time'"
                      :rules="scheduleRules.opening_time"
                    >
                      <div class="d-flex align-items-center">
                        <el-time-select
                          v-model="schedule.opening_time"
                          style="width: 240px"
                          :max-time="schedule.closing_time"
                          class="me-4"
                          placeholder="Start time"
                          start="00:00"
                          step="00:15"
                          end="23:45"
                          @change="updateScheduleTimes(index)"
                        />
                        <el-time-select
                          v-model="schedule.closing_time"
                          style="width: 240px"
                          :min-time="schedule.opening_time"
                          placeholder="End time"
                          start="00:00"
                          step="00:15"
                          end="23:45"
                          @change="updateScheduleTimes(index)"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>

                <el-button
                  @click="addSchedule"
                  type="primary"
                  icon="el-icon-plus"
                >
                  Add Another Day
                </el-button>
              </div>
            </div>
          </div>

          <div class="modal-footer flex-center">
            <button
              type="button"
              class="btn btn-light me-3"
              @click="prevStep"
              v-if="activeStep > 0"
            >
              Previous
            </button>

            <button type="button" class="btn btn-light me-3" @click="resetForm">
              {{ $t("discard") }}
            </button>

            <button
              type="button"
              class="btn btn-primary"
              @click="nextStep"
              v-if="activeStep < 3"
            >
              Next
            </button>

            <button
              v-else
              :data-kt-indicator="loading ? 'on' : null"
              class="btn btn-lg btn-primary"
              type="submit"
            >
              <span v-if="!loading" class="indicator-label">
                {{ $t("addWorkshop") }}
              </span>
              <span v-else class="indicator-progress">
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
import { ref, reactive } from "vue";
import { MapboxMap, MapboxMarker } from "@studiometa/vue-mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import Swal from "sweetalert2";
import { hideModal } from "../../../core/helpers/modal.ts";
import { useFetch } from "@vueuse/core";
import { useI18n } from "vue-i18n";

const { locale } = useI18n();

const emit = defineEmits(["data"]);

const activeStep = ref(0);
const loading = ref(false);
const formRef = ref(null);
const logoError = ref(false);
const imageError = ref(false);
const no = ref(true);
// Days of week options
const daysOfWeek = [
  { label: locale === "ar" ? "السبت" : "saturday", value: "saturday" },
  { label: locale === "ar" ? "الاحد" : "sunday", value: "sunday" },
  { label: locale === "ar" ? "الاثنين" : "monday", value: "monday" },
  { label: locale === "ar" ? "الثلاثاء" : "tuesday", value: "tuesday" },
  { label: locale === "ar" ? "الأربعاء" : "wednesday", value: "wednesday" },
  { label: locale === "ar" ? "الخميس" : "thursday", value: "thursday" },
  { label: locale === "ar" ? "الجمعة" : "friday", value: "friday" },
];

// Form data structure
const formData = reactive({
  // Step 1
  first_name: "",
  last_name: "",
  phone: "",
  password: "",
  password_confirmation: "",

  // Step 2
  name: "",
  logo_file: [],
  address: "",
  latitude: 30.03201296120622,
  longitude: 31.22592957390944,
  phone_workshop: "",
  description: "",

  // Step 3
  services: [],
  models: [],
  images: [],
  socials: [{ platform: "", url: "" }],

  // Step 4
  schedules: [
    {
      day_week: "",
      opening_time: "",
      closing_time: "",
    },
  ],
});

// Validation rules
const rules = {
  // Step 1 rules
  first_name: [
    { required: true, message: "First name is required", trigger: "blur" },
  ],
  last_name: [
    { required: true, message: "Last name is required", trigger: "blur" },
  ],
  phone: [{ required: true, message: "Phone is required", trigger: "blur" }],
  password: [
    { required: true, message: "Password is required", trigger: "blur" },
    {
      min: 6,
      message: "Password must be at least 6 characters",
      trigger: "blur",
    },
  ],
  password_confirmation: [
    { required: true, message: "Please confirm password", trigger: "blur" },
    {
      validator: (rule, value, callback) => {
        if (value !== formData.password) {
          callback(new Error("Passwords don't match"));
        } else {
          callback();
        }
      },
      trigger: "blur",
    },
  ],

  // Step 2 rules
  name: [
    { required: true, message: "Workshop name is required", trigger: "blur" },
  ],
  logo_file: [
    { required: true, message: "Logo is required", trigger: "change" },
  ],
  address: [
    { required: true, message: "Address is required", trigger: "blur" },
  ],
  latitude: [
    { required: true, message: "Latitude is required", trigger: "blur" },
  ],
  longitude: [
    { required: true, message: "Longitude is required", trigger: "blur" },
  ],
  phone_workshop: [
    { required: true, message: "Workshop phone is required", trigger: "blur" },
  ],
  description: [
    { required: true, message: "Description is required", trigger: "blur" },
  ],
};

const socialRules = {
  platform: [
    { required: false, message: "Platform is required", trigger: "blur" },
  ],
  url: [
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback();
          return;
        }

        // Strict https://www. validation
        const strictUrlPattern =
          /^https:\/\/www\.[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,5}(:[0-9]{1,5})?(\/.*)?$/i;

        if (!strictUrlPattern.test(value)) {
          callback(
            new Error(
              "URL must start with https://www. (e.g., https://www.example.com)",
            ),
          );
          return;
        }

        // Platform-specific validation (optional)
        const socialIndex = rule.field.split(".")[1];
        const social = formData.socials[socialIndex];

        if (social?.platform) {
          const platformDomains = {
            facebook: "facebook.com",
            instagram: "instagram.com",
            twitter: "twitter.com",
            linkedin: "linkedin.com",
            youtube: "youtube.com",
          };

          if (
            platformDomains[social.platform] &&
            !value.includes(platformDomains[social.platform])
          ) {
            callback(
              new Error(
                `URL must be a ${social.platform} URL (https://www.${platformDomains[social.platform]}/...)`,
              ),
            );
            return;
          }
        }

        callback();
      },
      trigger: ["blur", "change"],
    },
  ],
};

const scheduleRules = {
  day_week: [{ required: true, message: "Day is required", trigger: "blur" }],
  opening_time: [
    { required: true, message: "Opening time is required", trigger: "blur" },
  ],
  closing_time: [
    { required: true, message: "Closing time is required", trigger: "blur" },
  ],
};

// Mock data for services and models
const availableServices = ref([]);

const availableModels = ref([]);

// Navigation between steps
const nextStep = async () => {
  // Validate current step before proceeding
  let valid = true;

  if (activeStep.value === 0) {
    if (!no.value) {
      valid = false;
    } else {
      valid = await validateStep([
        "first_name",
        "last_name",
        "phone",
        "password",
        "password_confirmation",
      ]);
    }
  } else if (activeStep.value === 1) {
    valid = await validateStep([
      "name",
      "logo_file",
      "address",
      "latitude",
      "longitude",
      "phone_workshop",
      "description",
    ]);
  } else if (activeStep.value === 2) {
    // Step 3 is optional, no validation needed unless fields are filled
    if (formData.socials.length > 1) {
      for (let i = 0; i < formData.socials.length; i++) {
        if (formData.socials[i].platform || formData.socials[i].url) {
          valid = await validateSocials();
          break;
        }
      }
    }
  }

  if (valid) {
    activeStep.value++;
  }
};

const prevStep = () => {
  activeStep.value--;
};

const validateStep = async (fields) => {
  return new Promise((resolve) => {
    formRef.value?.validateField(fields, (valid) => {
      if (valid) {
        tyestPhone();
        resolve(true);
      } else {
        resolve(false);
      }
    });
  });
};

const validateSocials = async () => {
  let valid = true;

  for (let i = 0; i < formData.socials.length; i++) {
    const social = formData.socials[i];
    if ((social.platform || social.url) && (!social.platform || !social.url)) {
      valid = false;
      break;
    }
  }

  if (!valid) {
    Swal.fire(
      "Error",
      "Please complete all social media entries or remove them",
      "error",
    );
  }

  return valid;
};

// Handle file uploads
const handleLogoUpload = (file) => {
  if (file.size / 1024 / 1024 > 2) {
    logoError.value = true;
    return false;
  }
  logoError.value = false;
  return true;
};

const handleLogoRemove = () => {
  formData.logo_file = [];
};

const handleImageUpload = (file) => {
  if (file.size / 1024 / 1024 > 2) {
    imageError.value = true;
    return false;
  }
  imageError.value = false;
  return true;
};

const handleImageRemove = (file, fileList) => {
  formData.images = fileList;
};

// Social media management
const addSocial = () => {
  formData.socials.push({ platform: "", url: "" });
};

const removeSocial = (index) => {
  formData.socials.splice(index, 1);
};

// Schedule management
const addSchedule = () => {
  formData.schedules.push({
    day_week: "",
    opening_time: "",
    closing_time: "",
  });
};

const removeSchedule = (index) => {
  formData.schedules.splice(index, 1);
};

const updateScheduleTimes = (index) => {
  // This method can be used to perform any validation or side effects
  // when the times are changed, but it's not strictly necessary
  const schedule = formData.schedules[index];
  console.log(`Updated schedule ${index}:`, schedule);
};

const formatTime = (date) => {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}:00`;
};

// Map handling
const handleMapClick = (event) => {
  // Mapbox click event provides coordinates in event.lngLat
  console.log(event);

  if (event && event.target._lngLat) {
    formData.longitude = event.target._lngLat.lng;
    formData.latitude = event.target._lngLat.lat;
  }
};

// Form submission
const submit = async () => {
  // Validate all steps
  const valid = await formRef.value.validate();
  if (!valid) return;

  loading.value = true;

  try {
    const formDataToSend = new FormData();

    // Step 1 data
    formDataToSend.append("first_name", formData.first_name);
    formDataToSend.append("last_name", formData.last_name);
    formDataToSend.append("phone", formData.phone);
    formDataToSend.append("password", formData.password);
    formDataToSend.append(
      "password_confirmation",
      formData.password_confirmation,
    );

    // Step 2 data
    formDataToSend.append("name_workshop", formData.name);
    if (formData.logo_file.length) {
      formDataToSend.append("logo_file", formData.logo_file[0].raw);
    }
    formDataToSend.append("address", formData.address);
    formDataToSend.append("latitude", formData.latitude);
    formDataToSend.append("longitude", formData.longitude);
    formDataToSend.append("phone_workshop", formData.phone_workshop);
    formDataToSend.append("description", formData.description);

    // Step 3 data
    if (formData.services.length) {
      formData.services.forEach((i) => formDataToSend.append("services[]", i));
    }
    if (formData.models.length) {
      formData.services.forEach((i) =>
        formDataToSend.append("car_models[]", i),
      );
    }

    if (formData.images.length) {
      // Append images
      formData.images.forEach((image, index) => {
        formDataToSend.append(`images[${index}]`, image.raw);
      });
    }

    // Append socials
    if (formData.socials.length) {
      formData.socials.forEach((social, index) => {
        if (social.platform && social.url) {
          formDataToSend.append(`socials[${index}][platform]`, social.platform);
          formDataToSend.append(`socials[${index}][url]`, social.url);
        }
      });
    }
    if (formData.schedules.length) {
      // Append schedules
      formData.schedules.forEach((schedule, index) => {
        if (
          schedule.day_week &&
          schedule.opening_time &&
          schedule.closing_time
        ) {
          formDataToSend.append(
            `schedules[${index}][day_week]`,
            schedule.day_week,
          );
          formDataToSend.append(
            `schedules[${index}][opening_time]`,
            schedule.opening_time,
          );
          formDataToSend.append(
            `schedules[${index}][closing_time]`,
            schedule.closing_time,
          );
        }
      });
    }

    const response = await fetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/workshops`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          "Accept-Language": locale.value,
          "X-Localization": locale.value,
        },
        body: formDataToSend,
      },
    );

    const data = await response.json();

    if (response.ok && data?.status) {
      Swal.fire("Workshop added successfully!", "", "success");
      emit("data");
      resetForm();
      hideModal("#kt_modal_add_workshop");
    } else {
      Swal.fire({ icon: "error", text: data.message });
    }
  } catch (err) {
    Swal.fire("Error", err.message || "An unexpected error occurred.", "error");
    loading.value = false;
  } finally {
    loading.value = false;
  }
};

const resetForm = () => {
  formRef.value.resetFields();
  activeStep.value = 0;
  formData.socials = [{ platform: "", url: "" }];
  formData.schedules = [
    {
      day_week: "",
      opening_time: "",
      closing_time: "",
      timeRange: [],
    },
  ];
};

// Add these to your existing script
const servicesPage = ref(1);
const servicesTotalPages = ref(1);
const servicesSearchQuery = ref("");
const servicesLoading = ref(false);
const modelsPage = ref(1);
const modelsTotalPages = ref(1);
const modelsSearchQuery = ref("");
const modelsLoading = ref(false);

// Fetch services with search and pagination
const fetchServices = async (search = "") => {
  servicesLoading.value = true;
  servicesSearchQuery.value = search;
  servicesPage.value = 1;

  try {
    const { data } = await useFetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/services?search=${search}&page=${servicesPage.value}`,
      {
        method: "GET",
        headers: {
          "X-Localization": locale.value,
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    ).json();

    availableServices.value = [...data.value.data.data];
    servicesTotalPages.value = data.value.data.meta.total_pages;
    servicesLoading.value = false;
  } catch (error) {
    servicesLoading.value = false;

    console.error("Error fetching services:", error);
  }
};

// Fetch more services
const fetchMoreServices = async () => {
  if (servicesPage.value < servicesTotalPages.value) {
    servicesPage.value += 1;
    try {
      const { data } = await useFetch(
        `${import.meta.env.VITE_APP_API_URL_MEGATRON}/services?search=${servicesSearchQuery.value}&page=${servicesPage.value}`,
        {
          method: "GET",
          headers: {
            "X-Localization": locale.value,
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
        },
      ).json();

      availableServices.value.push(...data.value.data.data);
    } catch (error) {
      console.error("Error fetching more services:", error);
    }
  }
};

// Fetch models with search and pagination
const fetchModels = async (search = "") => {
  modelsLoading.value = true;
  modelsSearchQuery.value = search;
  modelsPage.value = 1;

  try {
    const { data } = await useFetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/models?search=${search}&page=${modelsPage.value}`,
      {
        method: "GET",
        headers: {
          "X-Localization": locale.value,
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    ).json();

    availableModels.value = [...data.value.data.data];
    modelsTotalPages.value = data.value.data.meta.total_pages;
    modelsLoading.value = false;
  } catch (error) {
    modelsLoading.value = false;
    console.error("Error fetching models:", error);
  }
};

// Fetch more models
const fetchMoreModels = async () => {
  if (modelsPage.value < modelsTotalPages.value) {
    modelsPage.value += 1;
    try {
      const { data } = await useFetch(
        `${import.meta.env.VITE_APP_API_URL_MEGATRON}/models?search=${modelsSearchQuery.value}&page=${modelsPage.value}`,
        {
          method: "GET",
          headers: {
            "X-Localization": locale.value,
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
        },
      ).json();

      availableModels.value.push(...data.value.data.data);
    } catch (error) {
      console.error("Error fetching more models:", error);
    }
  }
};

const tyestPhone = async () => {
  try {
    console.log(formData.phone);

    const response = await fetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/check-phone?phone=${formData.phone}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    );

    const data = await response.json();

    if (response.ok && data?.data?.status) {
      no.value = true;
      console.log(no.value);
    } else {
      no.value = false;
      console.log(no.value);
      Swal.fire({ icon: "error", text: data.message });
    }
  } catch (error) {
    no.value = false;
    console.log(no.value);
    Swal.fire({ icon: "error", text: error.data.message });
  } finally {
    loading.value = false;
  }
};

const getCurrentLocation = () => {
  if (navigator.geolocation) {
    loading.value = true;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Success callback
        formData.latitude = position.coords.latitude;
        formData.longitude = position.coords.longitude;
        loading.value = false;

        Swal.fire({
          icon: "success",
          title: "Location updated!",
          text: "Your current location has been set.",
          timer: 2000,
          showConfirmButton: false,
        });
      },
      (error) => {
        // Error callback
        loading.value = false;
        let errorMessage = "Unable to retrieve your location";

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage =
              "Location access was denied. Please enable location permissions in your browser settings.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage = "The request to get user location timed out.";
            break;
        }

        Swal.fire({
          icon: "error",
          title: "Location Error",
          text: errorMessage,
        });
      },
      {
        // Options
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      },
    );
  } else {
    Swal.fire({
      icon: "error",
      title: "Not Supported",
      text: "Geolocation is not supported by your browser.",
    });
  }
};
</script>
