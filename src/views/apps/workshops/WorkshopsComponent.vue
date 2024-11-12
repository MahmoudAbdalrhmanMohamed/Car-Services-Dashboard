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
            @input="searchItems()"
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
            Export
          </button>

          <button
            type="button"
            class="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#kt_modal_add_customer"
          >
            <KTIcon icon-name="plus" icon-class="fs-2" />
            Add User
          </button>
        </div>

        <div
          v-else
          class="d-flex justify-content-end align-items-center"
          data-kt-customer-table-toolbar="selected"
        >
          <div class="fw-bold me-5">
            <span class="me-2">{{ selectedIds.length }}</span
            >Selected
          </div>
          <button
            type="button"
            class="btn btn-danger"
            @click="deleteFewCustomers()"
          >
            Delete Selected
          </button>
        </div>
        <div
          class="d-flex justify-content-end align-items-center d-none"
          data-kt-customer-table-toolbar="selected"
        >
          <div class="fw-bold me-5">
            <span
              class="me-2"
              data-kt-customer-table-select="selected_count"
            ></span
            >Selected
          </div>
          <button
            type="button"
            class="btn btn-danger"
            data-kt-customer-table-select="delete_selected"
          >
            Delete Selected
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
        <template v-slot:name="{ row: user }">
          {{ user.name }}
        </template>
        <template v-slot:address="{ row: user }">
          {{ user.address }}
        </template>
        <template v-slot:phone="{ row: user }">
          {{ user.phone }}
        </template>
        <template v-slot:photo="{ row: user }">
          {{ user.photo }}
        </template>
        <template v-slot:rating="{ row: user }">
          {{ user.rating }}
        </template>
        <template v-slot:description="{ row: user }">
          {{ user.description }}
        </template>

        <template v-slot:date="{ row: user }">
          {{ user.date }}
        </template>
        <template v-slot:actions="{ row: user }">
          <a
            href="#"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
            >Actions
            <KTIcon icon-name="down" icon-class="fs-5 m-0" />
          </a>

          <div
            class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semibold fs-7 w-125px py-4"
            data-kt-menu="true"
          >
            <div class="menu-item px-3">
              <button
                type="button"
                class="btn menu-link px-3"
                data-bs-toggle="modal"
                style="width: 100%"
                data-bs-target="#kt_modal_update_service"
                @click="openEditModal(user)"
              >
                Edit
              </button>
            </div>

            <div class="menu-item px-3">
              <a @click="deleteCustomer(user.id)" class="menu-link px-3"
                >Delete</a
              >
            </div>
            <div class="menu-item px-3">
              <router-link
                :to="`/apps/workshops/workshop/${user.id}`"
                class="menu-link px-3"
                >View</router-link
              >
            </div>
            <!--end::Menu item-->
          </div>
          <!--end::Menu-->
        </template>
      </Datatable>
    </div>
  </div>

  <ExportCustomerModal></ExportCustomerModal>
  <AddCustomerModal></AddCustomerModal>
  <UpdateServiceModal></UpdateServiceModal>
</template>

<script>
import { defineComponent, onMounted, ref } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import ExportCustomerModal from "@/components/modals/forms/ExportCustomerModal.vue";
import AddCustomerModal from "@/components/modals/forms/AddCustomerModal.vue";
import UpdateServiceModal from "@/components/modals/forms/UpdateServiceModal.vue";
import users from "@/core/data/workshops.js";
import arraySort from "array-sort";
import { MenuComponent } from "@/assets/ts/components";

export default defineComponent({
  name: "Workshops-component",
  components: {
    Datatable,
    ExportCustomerModal,
    AddCustomerModal,
    UpdateServiceModal,
  },
  setup() {
    const currentCustomer = ref(null);
    const selectedIds = ref([]);
    const search = ref("");
    const tableData = ref([]);
    const initCustomers = ref([]);

    onMounted(() => {
      try {
        if (Array.isArray(users)) {
          tableData.value = [...users];
          initCustomers.value = [...users];
        } else {
          console.error(
            "Expected 'users' to be an array but got:",
            typeof users,
          );
        }
      } catch (error) {
        console.error("Failed to load users:", error);
      }
    });

    const tableHeader = ref([
      {
        columnName: "Name",
        columnLabel: "name",
        sortEnabled: true,
        columnWidth: 175,
      },
      {
        columnName: "Address",
        columnLabel: "address",
        sortEnabled: true,
        columnWidth: 175,
      },
      {
        columnName: "Phone",
        columnLabel: "phone",
        sortEnabled: true,
        columnWidth: 175,
      },
      {
        columnName: "Image",
        columnLabel: "photo",
        sortEnabled: true,
        columnWidth: 175,
      },
      {
        columnName: "Description",
        columnLabel: "description",
        sortEnabled: true,
        columnWidth: 175,
      },
      {
        columnName: "Rating",
        columnLabel: "rating",
        sortEnabled: true,
        columnWidth: 175,
      },
      {
        columnName: "Created Date",
        columnLabel: "date",
        sortEnabled: true,
        columnWidth: 175,
      },
      {
        columnName: "Actions",
        columnLabel: "actions",
        sortEnabled: false,
        columnWidth: 135,
      },
    ]);

    // Function to open edit modal
    const openEditModal = (user) => {
      currentCustomer.value = { ...user };
    };

    // Delete multiple selected customers
    const deleteFewCustomers = () => {
      selectedIds.value.forEach((id) => deleteCustomer(id));
      selectedIds.value = [];
    };

    // Delete a single customer by ID
    const deleteCustomer = (id) => {
      tableData.value = tableData.value.filter(
        (customer) => customer.id !== id,
      );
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
      console.log("Search results:", tableData.value);
    };

    // Sorting function
    const sort = (sortData) => {
      const reverse = sortData.order === "desc";
      arraySort(tableData.value, sortData.label, { reverse });
    };

    // Handling row selection
    const onItemSelect = (selectedItems) => {
      selectedIds.value = selectedItems;
    };

    return {
      tableData,
      tableHeader,
      deleteCustomer,
      search,
      searchItems,
      selectedIds,
      deleteFewCustomers,
      sort,
      onItemSelect,
      openEditModal,
      currentCustomer,
    };
  },
});
</script>
