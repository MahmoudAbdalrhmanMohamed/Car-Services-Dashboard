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
            <KTIcon icon-name="exit-up" icon-class="fs-2" />
            {{ $t("export") }}
          </button>
          <button
            type="button"
            class="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#kt_modal_add_user"
          >
            <KTIcon icon-name="plus" icon-class="fs-2" />
            {{ $t("addUser") }}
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
        ref="pdfTable"
      >
        <template v-slot:firstName="{ row: user }">{{
          user.firstName
        }}</template>
        <template v-slot:lastName="{ row: user }">{{ user.lastName }}</template>
        <template v-slot:phone="{ row: user }">{{ user.phone }}</template>
        <template v-slot:photo="{ row: user }">{{ user.photo }}</template>
        <template v-slot:carModel="{ row: user }">{{ user.carModel }}</template>
        <template v-slot:carYear="{ row: user }">{{ user.carYear }}</template>
        <template v-slot:points="{ row: user }">{{ user.points }}</template>
        <template v-slot:pointsTransaction="{ row: user }">{{
          user.pointsTransaction
        }}</template>
        <template v-slot:verified="{ row: user }">{{ user.verified }}</template>
        <template v-slot:date="{ row: user }">{{ user.date }}</template>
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
            <div class="menu-item px-3">
              <router-link
                :to="`/apps/users/user/${user.id}`"
                class="menu-link px-3"
                >{{ $t("view") }}</router-link
              >
            </div>
          </div>
        </template>
      </Datatable>
    </div>
  </div>

  <ExportCustomerModal />
  <AddCustomerModal @newRow="addNewRow" />
  <UpdateServiceModal @updateData="updateData" :currentUser="currentUser" />
</template>

<script setup>
import { ref, onMounted } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import ExportCustomerModal from "@/components/modals/forms/ExportCustomerModal.vue";
import AddCustomerModal from "@/components/modals/forms/AddUserModal.vue";
import UpdateServiceModal from "@/components/modals/forms/UpdateUserModal.vue";
import users from "@/core/data/users.js";
import arraySort from "array-sort";
import { MenuComponent } from "@/assets/ts/components";
import { useI18n } from "vue-i18n";
const { t } = useI18n();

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
    columnName: t("firstName"),
    columnLabel: "firstName",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("lastName"),
    columnLabel: "lastName",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("phone"),
    columnLabel: "phone",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("photo"),
    columnLabel: "photo",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("carModel"),
    columnLabel: "carModel",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("carYear"),
    columnLabel: "carYear",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("points"),
    columnLabel: "points",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("pointsTransaction"),
    columnLabel: "pointsTransaction",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("verified"),
    columnLabel: "verified",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("createdDate"),
    columnLabel: "date",
    sortEnabled: true,
    columnWidth: 175,
  },
  {
    columnName: t("actions"),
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
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phoneNum,
    photo: data.files[0]?.url || "",
    date: new Date().toISOString().split("T")[0],
    verified: data.verified,
    carYear: data.carYear,
    carModel: data.carModel,
    points: data.points,
    pointsTransaction: data.pointsTransaction,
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
      id: currentUser.value.id,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      phone: updatedUser.phoneNum,
      photo: updatedUser.files[0].url,
      carModel: updatedUser.carModel,
      carYear: updatedUser.carYear,
      points: updatedUser.points,
      pointsTransaction: updatedUser.pointsTransaction,
      verified: updatedUser.verified,
      date: new Date().toISOString().split("T")[0],
    };
    currentUser.value = null;
  }
};
</script>
