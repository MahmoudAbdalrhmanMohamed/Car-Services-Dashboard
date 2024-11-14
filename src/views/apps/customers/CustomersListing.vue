<template>
  <div class="card">
    <div class="card-header border-0 pt-6">
      <div class="card-title">
        <div class="d-flex align-items-center position-relative my-1">
          <KTIcon
            icon-name="magnifier"
            icon-class="fs-1 position-absolute ms-6"
          />
          <input
            type="text"
            v-model="search"
            @input="searchItems"
            class="form-control form-control-solid w-250px ps-15"
            placeholder="Search Customers"
          />
        </div>
      </div>
      <div class="card-toolbar">
        <div
          v-if="selectedIds.length === 0"
          class="d-flex justify-content-end"
          data-kt-customer-table-toolbar="base"
        >
          <button
            type="button"
            class="btn btn-light-primary me-3"
            data-bs-toggle="modal"
            data-bs-target="#kt_customers_export_modal"
          >
            <KTIcon icon-name="exit-up" icon-class="fs-2" /> {{ $t("export") }}
          </button>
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
            <span class="me-2">{{ selectedIds.length }}</span
            >{{ $t("selected") }}
          </div>
          <button
            type="button"
            class="btn btn-danger"
            @click="deleteFewCustomers"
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
        <template v-slot:photo="{ row: customer }">{{
          customer.photo
        }}</template>
        <template v-slot:date="{ row: customer }">{{ customer.date }}</template>
        <template v-slot:actions="{ row: customer }">
          <a
            href="#"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
            >{{ $t("actions") }}
            <KTIcon icon-name="down" icon-class="fs-5 m-0" />
          </a>
          <div
            class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semibold fs-7 w-125px py-4"
            data-kt-menu="true"
          >
            <div class="menu-item px-3">
              <button
                type="button"
                class="menu-link px-3"
                data-bs-toggle="modal"
                style="width: 100%"
                data-bs-target="#kt_modal_update_service"
                @click="openEditModal(customer)"
              >
                {{ $t("edit") }}
              </button>
            </div>
            <div class="menu-item px-3">
              <a @click="deleteCustomer(customer.id)" class="menu-link px-3">
                {{ $t("delete") }}</a
              >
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
import { ref, onMounted } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import ExportCustomerModal from "@/components/modals/forms/ExportCustomerModal.vue";
import AddCustomerModal from "@/components/modals/forms/AddCustomerModal.vue";
import UpdateServiceModal from "@/components/modals/forms/UpdateServiceModal.vue";
import customers from "@/core/data/customers";
import arraySort from "array-sort";
import { MenuComponent } from "@/assets/ts/components";
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const currentCustomer = ref(null);
const tableData = ref([...customers]);
const initCustomers = ref([...customers]);
const selectedIds = ref([]);
const search = ref("");

const tableHeader = ref([
  {
    columnName: t("servicesName"),
    columnLabel: "name",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("photo"),
    columnLabel: "photo",
    sortEnabled: true,
    columnWidth: 230,
  },
  {
    columnName: t("createdDate"),
    columnLabel: "date",
    sortEnabled: true,
    columnWidth: 225,
  },
  {
    columnName: t("actions"),
    columnLabel: "actions",
    sortEnabled: false,
    columnWidth: 135,
  },
]);

const openEditModal = (customer) => {
  currentCustomer.value = { ...customer };
};

const updateData = (data) => {
  tableData.value.forEach((item) => {
    if (item.id === currentCustomer.value.id) {
      item.name = data.nameAr;
      item.photo = data.files[0].url;
    }
  });
};

const addNewRow = (data) => {
  tableData.value.push({
    id: Math.floor(Math.random() * 99999) + 1,
    name: data.nameAr,
    photo: data.files[0].url,
    date: new Date().toISOString().split("T")[0],
  });
};

const deleteFewCustomers = () => {
  selectedIds.value.forEach((id) => deleteCustomer(id));
  selectedIds.value = [];
};

const deleteCustomer = (id) => {
  tableData.value = tableData.value.filter((customer) => customer.id !== id);
};

const searchItems = () => {
  if (search.value) {
    const query = search.value.toLowerCase();
    tableData.value = initCustomers.value.filter((customer) => {
      return Object.values(customer).some((field) => {
        return typeof field === "string" && field.toLowerCase().includes(query);
      });
    });
  } else {
    tableData.value = [...initCustomers.value];
  }
  MenuComponent.reinitialization();
};

const sort = ({ label, order }) => {
  const reverse = order === "desc";
  arraySort(tableData.value, label, { reverse });
};

const onItemSelect = (selectedItems) => {
  selectedIds.value = selectedItems;
};

onMounted(() => {
  initCustomers.value = [...tableData.value];
});
</script>
