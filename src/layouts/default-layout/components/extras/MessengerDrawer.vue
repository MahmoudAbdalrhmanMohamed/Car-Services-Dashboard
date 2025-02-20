<template>
  <div
    id="kt_drawer_chat"
    class="bg-body"
    data-kt-drawer="true"
    data-kt-drawer-name="chat"
    data-kt-drawer-activate="true"
    data-kt-drawer-overlay="true"
    data-kt-drawer-width="{default:'300px', 'md': '500px'}"
    data-kt-drawer-direction="end"
    data-kt-drawer-toggle="#kt_drawer_chat_toggle"
    data-kt-drawer-close="#kt_drawer_chat_close"
  >
    <div class="card w-100" id="kt_drawer_chat_messenger">
      <div class="card-header pe-5" id="kt_drawer_chat_messenger_header">
        <div class="card-title">
          <div class="d-flex justify-content-center flex-column me-3">
            <a
              href="#"
              class="fs-4 fw-bold text-gray-900 text-hover-primary me-1 mb-2 lh-1"
              >{{ $t("chatbot") }}</a
            >

            <div class="mb-0 lh-1">
              <span
                class="badge badge-success badge-circle w-10px h-10px me-1"
              ></span>
              <span class="fs-7 fw-semibold text-gray-500">Active</span>
            </div>
          </div>
        </div>

        <div class="card-toolbar">
          <div
            class="btn btn-sm btn-icon btn-active-icon-primary"
            id="kt_drawer_chat_close"
          >
            <KTIcon icon-name="cross" icon-class="fs-2x" />
          </div>
        </div>
      </div>

      <div class="card-body" id="kt_drawer_chat_messenger_body">
        <div
          class="scroll-y me-n5 pe-5"
          ref="messagesRef"
          data-kt-element="messages"
          data-kt-scroll="true"
          data-kt-scroll-activate="true"
          data-kt-scroll-height="auto"
          data-kt-scroll-dependencies="#kt_drawer_chat_messenger_header, #kt_drawer_chat_messenger_footer"
          data-kt-scroll-wrappers="#kt_drawer_chat_messenger_body"
          data-kt-scroll-offset="0px"
        >
          <template v-for="(item, index) in messages" :key="index">
            <MessageOut
              ref="messagesOutRef"
              v-if="item.type === 'out'"
              :image="img"
              :time="item.time"
              :text="item.text"
            ></MessageOut>
            <MessageIn
              ref="messagesInRef"
              v-if="item.type === 'in'"
              :name="item.name"
              :image="'/media/Floating Robot.jpg'"
              :time="item.time"
              :text="item.text"
              :isWorkshop="item.isWorkshop"
              :workshopLogo="item.workshopLogo"
              :workshopName="item.workshopName"
              :workshopAddress="item.workshopAddress"
              :workshopId="String(item.workshopId)"
            ></MessageIn>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getAssetPath } from "@/core/helpers/assets";
import { ref } from "vue";
import MessageIn from "@/components/messenger-parts/MessageIn.vue";
import MessageOut from "@/components/messenger-parts/MessageOut.vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

const route = useRoute();
const { t, locale } = useI18n();
const messagesRef = ref();
const messagesInRef = ref();
const messagesOutRef = ref();
const img = ref();
const messages = ref([]);

const fetchChatData = async () => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_APP_API_URL_MEGATRON}/users/${route.params.id}/chatbot`,
      {
        headers: {
          "X-localization": locale.value,
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    );
    const data = await response.json();

    if (data.status && data.data) {
      img.value = data.data.image_user;
      messages.value = data.data.messages.map((chat) => {
        if (chat.sender_type === "bot" && chat.workshop_is) {
          return {
            type: "in",
            name: t("chatbot"),
            image: getAssetPath("media/avatars/300-25.jpg"),
            time: chat.created_at,
            isWorkshop: true,
            workshopLogo: chat.response.logo,
            workshopName: chat.response.name,
            workshopAddress: chat.response.address,
            workshopId: chat.response.id,
          };
        } else {
          return {
            type: chat.sender_type === "user" ? "out" : "in",
            image: getAssetPath(
              chat.sender_type === "user"
                ? "media/avatars/300-1.jpg"
                : "media/avatars/300-25.jpg",
            ),
            time: chat.created_at,
            text: chat.response.message,
          };
        }
      });
    }
  } catch (error) {
    console.error("Failed to fetch chat data:", error);
  }
};

fetchChatData();
</script>
