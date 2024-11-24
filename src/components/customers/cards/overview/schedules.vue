<template>
  <div :class="['card', cardClasses]">
    <div class="card-header border-0 pt-6">
      <p class="flex capitalize md:text-2xl text-lg">scedules</p>
      <!-- Search Bar -->

      <div class="card-title">
        <div class="d-flex align-items-center position-relative my-1">
          <KTIcon
            icon-name="magnifier"
            icon-class="fs-1 position-absolute ms-6"
          />
          <input
            type="text"
            v-model="search"
            @input="debouncedSearch"
            class="form-control form-control-solid w-250px ps-15"
            placeholder="Search Scedules"
          />
        </div>
      </div>

      <!-- Toolbar -->
      <div class="card-toolbar">
        <div
          v-if="!selectedIds.length"
          class="d-flex justify-content-end"
          data-kt-customer-table-toolbar="base"
        ></div>
        <div
          v-else
          class="d-flex justify-content-end align-items-center"
          data-kt-customer-table-toolbar="selected"
        >
          <div class="fw-bold me-5">
            <span class="me-2">{{ selectedIds.length }}</span>
            {{ $t("selected") }}
          </div>
          <button
            type="button"
            class="btn btn-danger"
            @click="deleteSelectedCustomers"
          >
            {{ $t("deleteSelected") }}
          </button>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="card-body pt-0">
      <Datatable
        v-if="tableData.length"
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="tableData"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
        ref="pdfTable"
      >
        <!-- Services Slot -->
        <template v-slot:services="{ row: user }">
          <div class="flex gap-2">
            <span
              :key="index"
              :class="badgeClasses[index % badgeClasses.length]"
              v-for="(service, index) in user.day_week || []"
            >
              {{ service }}
            </span>
          </div>
        </template>
        <template v-slot:opening_time="{ row: user }">
          {{ user.opening_time }}
        </template>
        <template v-slot:closing_time="{ row: user }">
          {{ user.closing_time }}
        </template>
        <!-- Actions Slot -->
        <template v-slot:actions="{ row: user }">
          <a
            href="#"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            {{ $t("actions") }}
            <KTIcon icon-name="down" icon-class="fs-5 m-0" />
          </a>
          <div
            class="dropdown-menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semibold fs-7 w-125px py-4"
            aria-labelledby="dropdownMenuButton"
          >
            <div class="menu-item px-3">
              <button
                type="button"
                class="menu-link px-3 w-full"
                data-bs-toggle="modal"
                data-bs-target="#kt_modal_update_schedule"
                @click="openEditModal(user)"
              >
                {{ $t("edit") }}
              </button>
            </div>
            <div class="menu-item px-3">
              <a @click="deleteCustomer(user.id)" class="menu-link px-3">{{
                $t("delete")
              }}</a>
            </div>
          </div>
        </template>
      </Datatable>

      <!-- Empty State -->
      <div v-else class="text-center py-5">
        <h5>{{ $t("noData") }}</h5>
      </div>
    </div>
  </div>

  <!-- Update Socials Modal -->
  <schedulesModal @updateData="updateData" :currentUser="currentUser" />
</template>

<script setup>
import { ref } from "vue";
import debounce from "lodash.debounce";
import { useI18n } from "vue-i18n";
import Swal from "sweetalert2";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import schedulesModal from "@/components/modals/forms/schedulesModal.vue";

// Props
defineProps({
  cardClasses: {
    type: String,
    default: "",
  },
});

const currentUser = ref();
const selectedIds = ref([]);
const search = ref("");
const tableData = ref([]);
const initCustomers = ref([]);
const { locale } = useI18n();

// Table Headers
const tableHeader = ref([
  { columnName: "Working Days", columnLabel: "services", sortEnabled: true },
  {
    columnName: "Opening Time",
    columnLabel: "opening_time",
    sortEnabled: true,
  },
  {
    columnName: "Closing Time",
    columnLabel: "closing_time",
    sortEnabled: true,
  },
  { columnName: "Actions", columnLabel: "actions", sortEnabled: false },
]);

// Initial Static Data
tableData.value = [
  {
    id: 1,
    day_week: ["sunday", "monday"],
    opening_time: "8:00",
    closing_time: "18:00",
  },
  {
    id: 2,
    day_week: ["sunday", "monday"],
    opening_time: "8:00",
    closing_time: "18:00",
  },
  {
    id: 3,
    day_week: ["sunday", "monday"],
    opening_time: "8:00",
    closing_time: "18:00",
  },
];
initCustomers.value = [...tableData.value];

// Badge Classes
const badgeClasses = [
  "badge-primary",
  "badge-secondary",
  "badge-success",
  "badge-danger",
  "badge-warning",
  "badge-info",
];

// Search Functionality
const debouncedSearch = debounce(() => {
  if (search.value) {
    const query = search.value.toLowerCase();
    tableData.value = initCustomers.value.filter((customer) =>
      customer.services.some((service) =>
        service.toLowerCase().includes(query),
      ),
    );
  } else {
    tableData.value = [...initCustomers.value];
  }
}, 300);

// Delete Customer
const deleteCustomer = async (id) => {
  const confirmed = await Swal.fire({
    title: "Delete this customer?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete!",
  });
  if (confirmed.isConfirmed) {
    tableData.value = tableData.value.filter((customer) => customer.id !== id);
    Swal.fire("Deleted!", "The customer was removed.", "success");
  }
};

const sort = ({ label, order }) => {
  const reverse = order === "desc";

  tableData.value.sort((a, b) => {
    const aValue = a[label] || ""; // Default to an empty string if undefined/null
    const bValue = b[label] || ""; // Default to an empty string if undefined/null

    // Ensure we are comparing strings
    if (typeof aValue === "string" && typeof bValue === "string") {
      return reverse
        ? bValue.localeCompare(aValue)
        : aValue.localeCompare(bValue);
    }

    // For non-string types, perform a basic comparison
    if (aValue > bValue) return reverse ? -1 : 1;
    if (aValue < bValue) return reverse ? 1 : -1;
    return 0;
  });
};
// Open Edit Modal
const openEditModal = (user) => {
  currentUser.value = { ...user };
};

// Update Data
const updateData = (updatedUser) => {
  const index = tableData.value.findIndex((user) => user.id === updatedUser.id);
  if (index !== -1) tableData.value[index] = updatedUser;
};
</script>

<style scoped>
.badge-primary {
  background-color: #0d6efd;
  color: #fff;
  padding: 0.3em 0.5em;
  border-radius: 0.25em;
}
.badge-secondary {
  background-color: #6c757d;
  color: #fff;
  padding: 0.3em 0.5em;
  border-radius: 0.25em;
}
.badge-success {
  background-color: #198754;
  color: #fff;
  padding: 0.3em 0.5em;
  border-radius: 0.25em;
}
.badge-danger {
  background-color: #dc3545;
  color: #fff;
  padding: 0.3em 0.5em;
  border-radius: 0.25em;
}
.badge-warning {
  background-color: #ffc107;
  color: #212529;
  padding: 0.3em 0.5em;
  border-radius: 0.25em;
}
.badge-info {
  background-color: #0dcaf0;
  color: #212529;
  padding: 0.3em 0.5em;
  border-radius: 0.25em;
}
</style>
