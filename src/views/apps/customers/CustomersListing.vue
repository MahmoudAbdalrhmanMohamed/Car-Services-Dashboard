<template>
  <div class="card">
    <div class="card-header border-0 pt-6">
      <div class="card-title">
        <div
          class="d-flex align-items-center position-relative my-1"
          :class="locale === 'ar' ? 'flex-row-reverse' : ''"
        >
          <KTIcon
            icon-name="magnifier"
            icon-class="fs-1 position-absolute ms-6"
          />
          <input
            type="text"
            v-model="search"
            @input="searchItems"
            class="form-control form-control-solid w-250px ps-15"
            :placeholder="$t('searchServices')"
          />
        </div>
      </div>
      <div class="card-toolbar">
        <div
          v-if="!selectedIds.size"
          class="d-flex justify-content-end"
          data-kt-customer-table-toolbar="base"
        >
          <!-- <button
            type="button"
            class="btn btn-light-primary me-3"
            data-bs-toggle="modal"
            data-bs-target="#kt_customers_export_modal"
          >
            <KTIcon icon-name="exit-up" icon-class="fs-2" /> {{ $t("export") }}
          </button> -->
          <button
            type="button"
            class="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#kt_modal_add_customer"
          >
            <KTIcon icon-name="plus" icon-class="fs-2" /> {{ $t("addService") }}
          </button>
        </div>
        <div
          v-else
          class="d-flex justify-content-end align-items-center"
          data-kt-customer-table-toolbar="selected"
        >
          <div class="fw-bold me-5">
            <span class="me-2">{{ selectedIds.size }}</span>
            {{ $t("selected") }}
          </div>
          <button
            type="button"
            class="btn btn-danger"
            @click="deleteFewCustomers"
            aria-label="Delete Selected Services"
          >
            {{ $t("deleteSelected") }}
          </button>
        </div>
      </div>
    </div>
    <div class="card-body pt-0">
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="tableData"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:name="{ row: customer }">{{ customer.name }}</template>
        <template v-slot:image="{ row: customer }">{{
          customer.image
        }}</template>
        <template v-slot:actions="{ row: customer }">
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
                data-bs-target="#kt_modal_update_service"
                @click="openEditModal(customer)"
              >
                {{ $t("edit") }}
              </button>
            </div>
            <div class="menu-item px-3">
              <a @click="deleteCustomer(customer.id)" class="menu-link px-3">
                {{ $t("delete") }}
              </a>
            </div>
          </div>
        </template>
      </Datatable>
    </div>
  </div>

  <ExportCustomerModal></ExportCustomerModal>
  <AddCustomerModal @newRow="addNewRow" />
  <UpdateServiceModal
    @updateData="updateData"
    :currentService="currentCustomer"
  />
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { Dropdown } from "bootstrap";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import ExportCustomerModal from "@/components/modals/forms/ExportCustomerModal.vue";
import AddCustomerModal from "@/components/modals/forms/AddCustomerModal.vue";
import UpdateServiceModal from "@/components/modals/forms/UpdateServiceModal.vue";
import { customers, getData } from "@/core/data/customers.js";
import { useI18n } from "vue-i18n";
import { useFetch } from "@vueuse/core";

const { locale } = useI18n();

const currentCustomer = ref(null);
const selectedIds = ref(new Set());
const search = ref("");
const tableData = ref([]);
const initCustomers = ref([]);

const tableHeader = ref([
  {
    columnName: "servicesName",
    columnLabel: "name",
    sortEnabled: true,
    columnWidth: 150,
  },
  {
    columnName: "photo",
    columnLabel: "image",
    sortEnabled: true,
    columnWidth: 150,
  },
  {
    columnName: "actions",
    columnLabel: "actions",
    sortEnabled: false,
    columnWidth: 150,
  },
]);

const fetching = async () => {
  try {
    await getData(locale);
    tableData.value = [...customers.value];
    initCustomers.value = [...customers.value];
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

// Fetching directly without onMounted
fetching(); // Directly calling the function

// Watch for locale changes and re-fetch data if needed
watch(locale, async () => {
  await fetching();
});

const openEditModal = (customer) => {
  currentCustomer.value = { ...customer };
};

const updateData = (data) => {
  const index = tableData.value.findIndex(
    (item) => item.id === currentCustomer.value.id,
  );
  if (index !== -1) {
    tableData.value[index] = {
      ...tableData.value[index],
      name: data.nameAr,
      image: data.files[0]?.url || "",
    };
  }
};

const addNewRow = (data) => {
  tableData.value.push({
    id: data.data.id,
    name: data.data.name,
    image: data.data.image,
  });
};

const deleteFewCustomers = () => {
  selectedIds.value.forEach((id) => deleteCustomer(id));
  selectedIds.value.clear();
};

const deleteCustomer = async (id) => {
  const { data } = await useFetch(
    `${import.meta.env.VITE_APP_API_URL_MEGATRON}/services/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    },
  ).json();
  if (data.value.status) {
    Swal.fire({
      text: "Service has been successfully deleted!",
      icon: "success",
      confirmButtonText: "Ok, got it!",
      customClass: { confirmButton: "btn btn-primary" },
    });
    tableData.value = tableData.value.filter((customer) => customer.id !== id);
    initCustomers.value = [...tableData.value];
  }
};

const searchItems = () => {
  const query = search.value.toLowerCase();
  if (query) {
    tableData.value = initCustomers.value.filter((customer) =>
      ["name"].some((key) => customer[key]?.toLowerCase().includes(query)),
    );
  } else {
    tableData.value = [...initCustomers.value];
  }
};

const sort = ({ label, order }) => {
  const reverse = order === "desc" ? -1 : 1;
  tableData.value.sort((a, b) => {
    const valA = a[label];
    const valB = b[label];
    if (typeof valA === "number" && typeof valB === "number") {
      return reverse * (valA - valB);
    }
    return reverse * String(valA).localeCompare(String(valB));
  });
};

const onItemSelect = (selectedItems) => {
  selectedIds.value = new Set(selectedItems);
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
