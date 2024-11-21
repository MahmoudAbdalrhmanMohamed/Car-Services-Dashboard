<template>
  <!--begin::Card-->
  <div :class="`card pt-4 ${cardClasses}`">
    <!--begin::Card header-->
    <div class="card-header border-0">
      <!--begin::Card title-->
      <div class="card-title">
        <h2 class="fw-bold">WorkShop</h2>
      </div>
    </div>

    <div class="card-body pt-0">
      <div class="fw-bold fs-2">
        <!-- $32,487.57 <span class="text-muted fs-4 fw-semibold">USD</span> -->
         Workshop name
        <div class="fs-7 fw-normal text-muted">
          <!-- Balance will increase the amount due on the customer's next invoice. -->
        </div>
      </div>
    </div>
    <!--end::Card body-->
  </div>
  <!--end::Card-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent } from "vue";

export default defineComponent({
  name: "credit-bilance",
  props: {
    cardClasses: String,
  },
  components: {},
  setup() {
    return {
      getAssetPath,
    };
  },
});
</script>
