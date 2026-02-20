<template>
  <a-modal
    :open="visible"
    title="បង្កើតតួនាទី"
    :okText="buttonConfirmString"
    :cancelText="'បោះបង់'"
    @cancel="failOnSave"
    @ok="onSave"
  >
    <a-form
      ref="editFormRef"
      :model="formLists"
      name="editNode"
      :label-col="{ span: 24 }"
      :wrapper-col="{ span: 24 }"
      autocomplete="off"
    >
      <a-form-item
        label="ឈ្មោះតួនាទី"
        name="role_name"
        :rules="[{ required: true, message: 'សូមមេត្តាបំពេញឈ្មោះតួនាទី!' }]"
      >
        <a-input v-model:value="formLists.role_name" placeholder="សូមបំពេញនៅទីនេះ"/>
      </a-form-item>
      <a-form-item
        label="ការពិពណ៌នា"
        name="desc"
      >
        <a-textarea v-model:value="formLists.desc" placeholder="សូមបំពេញនៅទីនេះ"/>
      </a-form-item>
    </a-form>
    <template #footer>
      <div class="custom-footer">
        <a-button @click="failOnSave" class="cancel_btn">បោះបង់</a-button>
        <a-button type="primary" @click="onSave" class="success_btn">{{ buttonConfirmString }}</a-button>
      </div>
    </template>
  </a-modal>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';

// Props
const props = defineProps({
  visible: Boolean,
  type: {
    type: String,
    default: ''
  },
  formItems: {
    type: Object,
    default: () => ({})
  }
});

const emits = defineEmits(['update:visible', 'save']);

// Variables
const editFormRef = ref(null);
const formLists = ref({ role_name: '', desc: '' });
const buttonConfirmString = ref('');

// Watchers
watch(() => props.visible, (newVal) => {
  if (newVal) {
    handleFormType();
  }
  isVisible.value = newVal;
});

const isVisible = ref(props.visible);

watch(isVisible, (newVal) => {
  emits('update:visible', newVal);
});

// Methods
const handleFormType = () => {
  if (props.type === '1') {
    buttonConfirmString.value = 'បង្កើត';
    formLists.value = { role_name: '', desc: '' };
  } else {
    buttonConfirmString.value = 'ធ្វើបច្ចុប្បន្នភាព';
    formLists.value = { ...props.formItems };
  }
};

const onSave = async () => {
  try {
    await editFormRef.value.validate();
    emits('save', formLists.value);
    isVisible.value = false; // Close modal after successful save
  } catch (error) {
    console.log('Validation failed:', error);
  }
};

const failOnSave = () => {
  isVisible.value = false; // Close modal when cancel is clicked
};

onMounted(() => {
  handleFormType();
});
</script>

<style scoped>
.custom-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px; /* Add spacing between buttons if needed */
}

.custom-footer .ant-btn {
  margin-left: 8px;
}
</style>
