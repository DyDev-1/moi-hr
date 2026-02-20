<template>
  <a-modal
    :open="isVisible"
    :title="titleModalString"
    :okText="buttonConfirmString"
    :cancelText="'បោះបង់'"
    @ok="handleOk"
    @cancel="closeModal()"
  >
    <a-form
      ref="editFormRef"
      :model="form_lists"
      name="editNode"
      :label-col="{ span: 24 }"
      :wrapper-col="{ span: 24 }"
      autocomplete="off"
    >
      <a-form-item
        label="ឈ្មោះ"
        name="org_name"
        :rules="[{ required: true, message: 'សូមមេត្តាបំពេញឈ្មោះតួនាទី!' }]"
      >
        <a-input v-model:value="form_lists.org_name" placeholder="សូមបំពេញនៅទីនេះ" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
// Importing
import { ref, onMounted, watch } from "vue";

// Variables
const editFormRef = ref(null);
const form_lists = ref({ id: null, org_name: '' });
const buttonConfirmString = ref('');
const titleModalString = ref('');

// Props
const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  },
  type: {
    type: Number,
    default: 1
  },
  formItems: {
    type: Object,
    default: {}
  }
});

const emit = defineEmits(["update:isVisible", "save"]);

watch(
  () => props.isVisible,
  (newVal) => {
    if (newVal && props.type === 2 && props.formItems) {
      // Initialize form values when modal opens for editing
      form_lists.value = { ...props.formItems };
    } else {
      // Reset form values when modal opens for adding
      form_lists.value = { id: null, org_name: '' };
    }
  }
);

const closeModal = () => {
  emit("update:isVisible", false);
};

const handleOk =  () => {
  try {
     editFormRef.value.validate();
    emit("save", { newNode: form_lists.org_name });
    closeModal();
    // let endpoint = '/api/create-role';
    // let method = 'POST';
    // let payload = { org_name: form_lists.value.org_name };

    // if (props.type === 2) {
    //   endpoint = `/api/update-role/${form_lists.value.id}`;
    //   method = 'PUT';
    //   payload = { id: form_lists.value.id, org_name: form_lists.value.org_name, is_edit: true };
    // }

    // const { data, error } = await useFetch(endpoint, {
    //   method,
    //   body: JSON.stringify(payload),
    //   headers: {
    //     'Content-Type': 'application/json'
    //   }
    // });

    // if (!error) {
    //   emit("save", { newNode: data.value });
    //   closeModal();
    // } else {
    //   console.error("API call error:", error);
    // }
  } catch (error) {
    console.error("Validation failed:", error);
  }
};

const handleFormType = () => {
  if (props.type === 1) {
    titleModalString.value = "បង្កើតរចនាសម្ព័ន្ធ";
    buttonConfirmString.value = 'បង្កើត';
  } else {
    titleModalString.value = "កែប្រែរចនាសម្ព័ន្ធ";
    buttonConfirmString.value = 'ធ្វើបច្ចុប្បន្នភាព';
    form_lists.value = { ...props.formItems };
  }
};

onMounted(() => {
  handleFormType();
});
</script>

<style scoped>
/* Add any styles if needed */
</style>
