<template>
  <!--begin::Card-->
  <div :class="`card pt-4 ${cardClasses}`">
    <!--begin::Card header-->
    <div class="card-header border-0">
      <!--begin::Card title-->
      <div class="card-title">
        <h2>Cars Details</h2>
      </div>
      <!--end::Card title-->
    </div>
    <!--end::Card header-->

    <!--begin::Card body-->
    <div class="card-body pt-0 pb-5">
      <Datatable
        :header="tableHeader"
        :data="tableData"
        :items-per-page="5"
        :items-per-page-dropdown-enabled="false"
      >
        <template v-slot:brand="{ row: payment }">
          {{ payment.brand }}
        </template>
        <template v-slot:model="{ row: payment }">
          {{ payment.model }}
        </template>
        <template v-slot:year="{ row: payment }">
          {{ payment.year }}
        </template>
        <template v-slot:date="{ row: payment }">
          {{ payment.date }}
        </template>
      </Datatable>
    </div>
    <!--end::Card body-->
  </div>
  <!--end::Card-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";

export default defineComponent({
  name: "payment-records",
  props: {
    cardClasses: String,
  },
  components: {
    Datatable,
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "brand",
        columnLabel: "brand",
        sortEnabled: false,
      },
      {
        columnName: "models",
        columnLabel: "model",
        sortEnabled: false,
      },
      {
        columnName: "years",
        columnLabel: "year",
        sortEnabled: false,
      },
      {
        columnName: "Date",
        columnLabel: "date",
        sortEnabled: false,
      },
    ]);
    const tableData = ref([
      {
        brand: "Toyta",
        description: "Payment for invoice",
        model: "Toyta corataina",
        year: "2017",
        date: "21 Oct 2020, 5:54 pm",
      },
    ]);

    return { tableHeader, tableData, getAssetPath };
  },
});
</script>
