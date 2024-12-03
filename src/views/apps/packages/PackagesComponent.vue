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
            :placeholder="$t('search')"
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
            <KTIcon icon-name="exit-up" icon-class="fs-2" />
            {{ $t("export") }}
          </button>
          <button
            type="button"
            class="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#kt_modal_add_package"
          >
            <KTIcon icon-name="plus" icon-class="fs-2" />
            {{ $t("addPackage") }}
          </button>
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
        ref="pdfTable"
      >
        <template v-slot:name="{ row: user }">{{ user.name }}</template>
        <template v-slot:description="{ row: user }">{{
          user.description
        }}</template>
        <template v-slot:userNumber="{ row: user }">{{
          user.userNumber
        }}</template>
        <template v-slot:methods="{ row: user }">{{ user.methods }}</template>
        <template v-slot:points="{ row: user }">{{ user.points }}</template>
        <template v-slot:duration="{ row: user }">{{ user.duration }}</template>

        <template v-slot:actions="{ row: user }">
          <a
            href="#"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
          >
            {{ $t("actions") }}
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
  <AddPackageModal @newRow="addNewRow" />
  <UpdatePackageModal @updateData="updateData" :currentUser="currentUser" />
</template>

<script setup>
import { ref, onMounted } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import ExportCustomerModal from "@/components/modals/forms/ExportCustomerModal.vue";
import AddPackageModal from "@/components/modals/forms/AddPackageModal.vue";
import UpdatePackageModal from "@/components/modals/forms/UpdatePackageModal.vue";
import users from "@/core/data/packages.js";
import arraySort from "array-sort";
import { MenuComponent } from "@/assets/ts/components";
import { useI18n } from "vue-i18n";
const { locale } = useI18n();

const currentUser = ref(null);
const selectedIds = ref([]);
const search = ref("");
const tableData = ref([]);
const initCustomers = ref([]);

onMounted(() => {
  if (Array.isArray(users)) {
    tableData.value = [...users];
    initCustomers.value = [...users];
  } else {
    console.error("Expected 'users' to be an array but got:", typeof users);
  }
});

const tableHeader = ref([
  {
    columnName: "name",
    columnLabel: "name",
    sortEnabled: true,
    columnWidth: 175,
  },

  {
    columnName: "description",
    columnLabel: "description",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "usersCount",
    columnLabel: "userNumber",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "points",
    columnLabel: "points",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "duration",
    columnLabel: "duration",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: "methods",
    columnLabel: "methods",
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

const openEditModal = (user) => {
  currentUser.value = { ...user };
};

const deleteFewCustomers = () => {
  selectedIds.value.forEach((id) => deleteCustomer(id));
  selectedIds.value = [];
};

const deleteCustomer = (id) => {
  tableData.value = tableData.value.filter((customer) => customer.id !== id);
  initCustomers.value = initCustomers.value.filter(
    (customer) => customer.id !== id,
  );
};

const searchItems = () => {
  if (search.value) {
    const lowerSearchValue = search.value.toLowerCase();
    tableData.value = initCustomers.value.filter((item) => {
      return Object.keys(item).some((key) => {
        const fieldValue = item[key];
        return (
          typeof fieldValue === "string" &&
          fieldValue.toLowerCase().includes(lowerSearchValue)
        );
      });
    });
  } else {
    tableData.value = [...initCustomers.value];
  }
  MenuComponent.reinitialization();
};

const sort = (sortData) => {
  const reverse = sortData.order === "desc";
  arraySort(tableData.value, sortData.label, { reverse });
};

const onItemSelect = (selectedItems) => {
  selectedIds.value = selectedItems;
};

const addNewRow = (data) => {
  const newUser = {
    id: Math.floor(Math.random() * 99999) + 1,
    name: data.name,
    description: data.description,
    userNumber: data.userNumber,
    methods: data.methods,
    points: data.points,
    duration: data.duration,
  };
  tableData.value.push(newUser);
  initCustomers.value.push(newUser);
};

// Update function to use updatedUser data directly
const updateData = (updatedUser) => {
  const index = tableData.value.findIndex(
    (user) => user.id === currentUser.value.id,
  );
  if (index !== -1) {
    tableData.value[index] = { ...tableData.value[index], ...updatedUser };
  }
  currentUser.value = null; // Reset after update
};
</script>
