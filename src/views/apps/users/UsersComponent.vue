<template>
  <div class="card">
    <div class="card-header border-0 pt-6">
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
            placeholder="Search Customers"
          />
        </div>
      </div>

      <!-- Toolbar -->
      <div class="card-toolbar">
        <div
          v-if="!selectedIds.length"
          class="d-flex justify-content-end"
          data-kt-customer-table-toolbar="base"
        >
          <button
            type="button"
            class="btn btn-light-primary me-3"
            data-bs-toggle="modal"
            data-bs-target="#kt_customers_export_modal"
          >
            <KTIcon icon-name="exit-up" icon-class="fs-2" />
            {{ $t("export") }}
          </button>
          <!-- <button
            type="button"
            class="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#kt_modal_add_user"
          >
            <KTIcon icon-name="plus" icon-class="fs-2" />
            {{ $t("addUser") }}
          </button> -->
        </div>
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
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="tableData"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
        ref="pdfTable"
      >
        <template v-slot:first_name="{ row: user }">{{
          user.first_name
        }}</template>
        <template v-slot:lastName="{ row: user }">{{
          user.last_name
        }}</template>
        <template v-slot:phone="{ row: user }">{{ user.phone }}</template>
        <template v-slot:image="{ row: user }">{{ user.image }}</template>

        <template v-slot:type="{ row: user }">{{ user.type }}</template>

        <template v-slot:date="{ row: user }">{{ user.created_at }}</template>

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
                data-bs-target="#kt_modal_update_user"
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
    </div>
  </div>
  <ExportCustomerModal />
  <AddCustomerModal @newRow="addNewRow" />
  <UpdateUserModal @updateData="updateData" :currentUser="currentUser" />
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import { Dropdown } from "bootstrap";
import { useI18n } from "vue-i18n";
import { useFetch } from "@vueuse/core";
import debounce from "lodash.debounce";
import Swal from "sweetalert2";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import ExportCustomerModal from "@/components/modals/forms/ExportCustomerModal.vue";
import AddCustomerModal from "@/components/modals/forms/AddUserModal.vue";
import UpdateUserModal from "@/components/modals/forms/UpdateUserModal.vue";

const currentUser = ref(null);
const selectedIds = ref([]);
const search = ref("");
const tableData = ref([]);
const initCustomers = ref([]);
const { locale } = useI18n();

// Fetch customers
const fetching = async () => {
  try {
    const { data } = await useFetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/users`,
      {
        method: "GET",
        headers: {
          "X-localization": locale.value,
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    ).json();
    tableData.value = [...data.value.data.data];
    initCustomers.value = [...data.value.data.data];
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

fetching();

watch(locale, fetching);

const tableHeader = ref([
  {
    columnName: "firstName",
    columnLabel: "first_name",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "lastName",
    columnLabel: "lastName",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "phone",
    columnLabel: "phone",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "photo",
    columnLabel: "image",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "type",
    columnLabel: "type",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "createdDate",
    columnLabel: "date",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "actions",
    columnLabel: "actions",
    sortEnabled: false,
    columnWidth: 135,
  },
]);

// Delete a single customer
const deleteCustomer = async (id) => {
  const confirmResult = await Swal.fire({
    title: "Are you sure?",
    text: "You are about to delete this customer.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "No, cancel!",
    customClass: {
      confirmButton: "btn btn-danger",
      cancelButton: "btn btn-secondary",
    },
  });

  if (confirmResult.isConfirmed) {
    try {
      await useFetch(
        `${import.meta.env.VITE_APP_API_URL_MEGATRON}/users/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
        },
      );

      tableData.value = tableData.value.filter(
        (customer) => customer.id !== id,
      );
      initCustomers.value = initCustomers.value.filter(
        (customer) => customer.id !== id,
      );

      Swal.fire({
        title: "Deleted!",
        text: "The customer has been deleted.",
        icon: "success",
        confirmButtonText: "OK",
        customClass: {
          confirmButton: "btn btn-primary",
        },
      });
    } catch (error) {
      console.error("Error deleting customer:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to delete the customer. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
        customClass: {
          confirmButton: "btn btn-danger",
        },
      });
    }
  }
};

// Delete multiple customers
const deleteSelectedCustomers = async () => {
  if (!selectedIds.value.length) return;

  const confirmResult = await Swal.fire({
    title: "Are you sure?",
    text: `You are about to delete ${selectedIds.value.length} customers.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete them!",
    cancelButtonText: "No, cancel!",
    customClass: {
      confirmButton: "btn btn-danger",
      cancelButton: "btn btn-secondary",
    },
  });

  if (confirmResult.isConfirmed) {
    try {
      await Promise.all(
        selectedIds.value.map((id) =>
          useFetch(`${import.meta.env.VITE_APP_API_URL_MEGATRON}/users/${id}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            },
          }),
        ),
      );

      tableData.value = tableData.value.filter(
        (customer) => !selectedIds.value.includes(customer.id),
      );
      initCustomers.value = initCustomers.value.filter(
        (customer) => !selectedIds.value.includes(customer.id),
      );

      Swal.fire({
        title: "Deleted!",
        text: "The selected customers have been deleted.",
        icon: "success",
        confirmButtonText: "OK",
        customClass: {
          confirmButton: "btn btn-primary",
        },
      });
      selectedIds.value = [];
    } catch (error) {
      console.error("Error deleting selected customers:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to delete some customers. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
        customClass: {
          confirmButton: "btn btn-danger",
        },
      });
    }
  }
};

const openEditModal = (user) => {
  currentUser.value = user ? { ...user } : null;
};

const addNewRow = (data) => {
  const newUser = {
    id: Math.floor(Math.random() * 99999) + 1,
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phoneNum,
    photo: data.files[0]?.url || "",
    date: new Date()
      .toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
      .replace(",", "")
      .replace(" ", "-"),
  };
  tableData.value.push(newUser);
  initCustomers.value.push(newUser);
};

const updateData = (updatedUser) => {
  const index = tableData.value.findIndex(
    (user) => user.id === currentUser.value.id,
  );
  if (index !== -1) {
    tableData.value[index] = {
      ...currentUser.value,
      ...updatedUser,
      date: new Date()
        .toLocaleString("en-US", {
          year: "numeric",
          month: "short",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
        .replace(",", "")
        .replace(" ", "-"),
    };
  }
  currentUser.value = null;
};

const debouncedSearch = debounce(() => {
  if (search.value) {
    const lowerSearch = search.value.toLowerCase();
    tableData.value = initCustomers.value.filter((item) =>
      Object.values(item).some(
        (field) =>
          typeof field === "string" &&
          field.toLowerCase().includes(lowerSearch),
      ),
    );
  } else {
    tableData.value = [...initCustomers.value];
  }
}, 300);

const onItemSelect = (selectedItems) => {
  selectedIds.value = selectedItems;
};

const sort = ({ label, order }) => {
  const reverse = order === "desc";
  tableData.value.sort((a, b) =>
    reverse
      ? b[label].localeCompare(a[label])
      : a[label].localeCompare(b[label]),
  );
};

onMounted(() => {
  const dropdownElements = document.querySelectorAll(
    '[data-bs-toggle="dropdown"]',
  );
  dropdownElements.forEach((element) => {
    new Dropdown(element);
  });
});
</script>
