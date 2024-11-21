<template>
  <!--begin::Layout-->
  <div class="d-flex flex-column flex-xl-row">
    <!--begin::Sidebar-->
    <div class="flex-column flex-lg-row-auto w-100 w-xl-350px mb-10">
      <!--begin::Card-->
      <div class="card mb-5 mb-xl-8">
        <!--begin::Card body-->
        <div class="card-body pt-15">
          <!--begin::Summary-->
          <div class="d-flex flex-center flex-column mb-5">
            <!--begin::Avatar-->
            <div class="symbol symbol-100px symbol-circle mb-7">
              <img :src="getAssetPath('media/avatars/300-1.jpg')" alt="image" />
            </div>
            <!--end::Avatar-->

            <!--begin::Name-->
            <a
              href="#"
              class="fs-3 text-gray-800 text-hover-primary fw-bold mb-1"
            >
              User Name
            </a>

            <div class="fs-5 fw-semibold text-muted mb-6">
              Software Engineer
            </div>
          </div>
          <!--end::Summary-->

          <!--begin::Details toggle-->
          <div class="d-flex flex-stack fs-4 py-3">
            <div class="fw-bold rotate collapsible" role="button">
              Details
              <span class="ms-2 rotate-180">
                <KTIcon icon-name="down" icon-class="fs-3" />
              </span>
            </div>

            <span
              data-bs-toggle="tooltip"
              data-bs-trigger="hover"
              title="Edit customer details"
            >
            </span>
          </div>
          <!--end::Details toggle-->

          <div class="separator separator-dashed my-3"></div>

          <!--begin::Details content-->
          <div id="kt_customer_view_details" class="show">
            <div class="py-5 fs-6">
              <!--begin::Badge-->
              <div class="badge badge-light-info d-inline">Premium user</div>
              <!--end::Badge-->

              <div class="fw-bold mt-5">Account ID</div>
              <div class="text-gray-600">ID-45453423</div>

              <div class="fw-bold mt-5">Billing Email</div>
              <div class="text-gray-600">
                <a href="#" class="text-gray-600 text-hover-primary"
                  >email@email.com</a
                >
              </div>

              <div class="fw-bold mt-5">Billing Address</div>
              <div class="text-gray-600">
                101 Collin Street, <br />Melbourne 3000 VIC <br />Australia
              </div>

              <div class="fw-bold mt-5">Language</div>
              <div class="text-gray-600">
                {{ locale === "ar" ? "Arabic" : "English" }}
              </div>

              <div class="fw-bold mt-5">phone</div>
              <div class="text-gray-600">54238-8693</div>

              <div class="fw-bold mt-5">Tax ID</div>
              <div class="text-gray-600">TX-8674</div>
            </div>
          </div>
          <!--end::Details content-->
        </div>
        <!--end::Card body-->
      </div>
      <!--end::Card-->
    </div>
    <div class="tab-content" id="myTabContent">
      <!--begin:::Tab pane-->
      <div
        class="tab-pane fade show active"
        id="kt_customer_view_overview_tab"
        role="tabpanel"
      >
        <PaymentRecords card-classes="mb-6 mb-xl-9"></PaymentRecords>

        <!-- <PaymentMethods card-classes="mb-6 mb-xl-9"></PaymentMethods> -->

        <CreditBalance card-classes="mb-6 mb-xl-9"></CreditBalance>

        <Invoices card-classes="mb-6 mb-xl-9"></Invoices>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getAssetPath } from "@/core/helpers/assets";
import PaymentRecords from "@/components/customers/cards/overview/PaymentRecords.vue";
import CreditBalance from "@/components/customers/cards/overview/CreditBalance.vue";
import Invoices from "@/components/customers/cards/overview/Invoices.vue";
import { useI18n } from "vue-i18n";

const { locale } = useI18n();
</script>
