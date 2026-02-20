<template>
  <a-modal :okText="buttonConfirmString" :cancelText="'បោះបង់'" width="690px" :open="isVisible" @cancel="failOnSave">
    <h1 class="title_modal">{{ titleString }}</h1>
    <p class="sub_title_modal">សូមធ្វើការបំពេញព័ន្ធរបស់អ្នកប្រើប្រាស់ថ្មី</p>
    <a-form ref="editFormRef" :model="form" name="editNode" :label-col="{ span: 24 }" :wrapper-col="{ span: 24 }"
      autocomplete="off">
      <a-form-item label="Image">
        <div class="upload-container">
          <div class="custom-avatar" :class="{ empty: !imageUrl }">
            <img v-if="imageUrl" :src="imageUrl" alt="Avatar" />
            <div v-else style="text-align: center">
              <smile-outlined style="font-size: 20px" />
              <p>Data Not Found</p>
            </div>
            <a-button v-if="imageUrl" shape="circle" :icon="h(CloseOutlined)" @click="deleteImage" class="delete-icon"
              size="small" />
          </div>
          <a-upload v-model:file-list="form.profile" action="#" :showUploadList="false" @change="handleFileChange"
            :beforeUpload="beforeUpload" accept="image/png, image/jpeg, image/jpg">
            <a-button :style="{ backgroundColor: '#052066', color: '#fff' }">
              {{ imageUrl ? "ភ្ជាប់រូបថតថ្មី" : "ភ្ជាប់រូបថត" }}
            </a-button>
            <p>អនុញ្ញាត្តិរូបថតជាប្រភេទ JPG, JPEG ឬ PNG ប៉ុណ្ណោះ</p>
          </a-upload>
        </div>
      </a-form-item>

      <a-form-item label="ឈ្មោះគណនី" name="user_org_name" :rules="nameRules">
        <a-input v-model:value="form.user_org_name" placeholder="សូមបំពេញឈ្មោះគណនី" />
      </a-form-item>
      <template v-if="type == '1'">
        <a-form-item label="លេខសម្ងាត់" name="password" :rules="passwordRules">
          <a-input-password v-model:value="form.password" placeholder="************">
          </a-input-password>
        </a-form-item>
      </template>
      <template v-else>
        <a-form-item label="លេខសម្ងាត់ថ្មី" name="new_password" :rules="newPasswordRules">
          <a-input v-model:value="form.new_password" placeholder="************" />
        </a-form-item>
        <a-form-item label="បញ្ជាក់ពាក្យសម្ងាត់ថ្មី" name="confirm_password" :rules="confirmPasswordRules">
          <a-input v-model:value="form.confirm_password" placeholder="************" />
        </a-form-item>
      </template>
      <a-form-item label="លេខទូរស័ព្ទ" name="number_phone" :rules="phoneRules">
        <a-input v-model:value="form.number_phone" placeholder="សូមបំពេញលេខទូរស័ព្ទ" addon-before="+855" />
      </a-form-item>

      <a-form-item label="អ៉ីម៉េល" name="email" :rules="emailRules">
        <a-input v-model:value="form.email" placeholder="example@gmail.com" />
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
import { ref, reactive, computed, watch, onMounted } from "vue";
import { SmileOutlined, CloseOutlined } from "@ant-design/icons-vue";

const editFormRef = ref(null);
const form = reactive({ profile: [], user_org_name: "", password: "", number_phone: "", email: "", confirm_password: "", new_password: "" });
const buttonConfirmString = ref("");
const titleString = ref("");
const imageUrl = ref("");

const props = defineProps({
  visible: Boolean,
  type: String,
  formItems: Object,
});

const emits = defineEmits(["update:visible", "closeModal"]);

const isVisible = ref(props.visible);

watch(() => props.visible, (newVal) => {
  isVisible.value = newVal;
});

watch(isVisible, (newVal) => {
  emits("update:visible", newVal);
});

const nameRules = computed(() => [{ required: true, message: 'សូមមេត្តាបំពេញឈ្មោះគណនី!' }]);
const passwordRules = computed(() => [{ required: true, message: 'សូមមេត្តាបំពេញលេខសម្ងាត់!' }]);
const newPasswordRules = computed(() => [{ required: true, message: 'សូមមេត្តាបំពេញលេខសម្ងាត់ថ្មី!' }]);
const confirmPasswordRules = computed(() => [{ required: true, message: 'សូមមេត្តាបញ្ជាក់លេខសម្ងាត់ថ្មី!' }]);
const phoneRules = computed(() => [{ required: true, message: 'សូមមេត្តាបំពេញលេខទូរស័ព្ទ!' }]);
const emailRules = computed(() => [{ required: true, type: 'email', message: 'សូមមេត្តាបំពេញអ៉ីម៉េលត្រឹមត្រូវ!' }]);

const onSave = async () => {
  try {
    await editFormRef.value.validateFields();
    isVisible.value = false;
    emits('closeModal');
  } catch (error) {
    console.log('Validation failed:', error);
  }
};

const failOnSave = () => {
  isVisible.value = false;
  emits('closeModal');
};

const handleFileChange = (info) => {
  const file = info.file.originFileObj || info.file;
  const reader = new FileReader();
  reader.onload = (e) => { imageUrl.value = e.target.result; };
  reader.readAsDataURL(file);
};

const beforeUpload = (file) => {
  const isJpgOrPng = file.type === "image/jpeg" || file.type === "image/png";
  if (!isJpgOrPng) {
    message.error("You can only upload JPG/PNG file!");
    imageUrl.value = "";
    return Upload.LIST_IGNORE;
  }
  return isJpgOrPng;
};

const deleteImage = () => { imageUrl.value = ""; };

const handleFormType = () => {
  if (props.type == "1") {
    buttonConfirmString.value = "បង្កើត";
    titleString.value = "បន្ថែមអ្នកប្រើប្រាស់";
  } else {
    buttonConfirmString.value = "ធ្វើបច្ចុប្បន្នភាព";
    titleString.value = "កែប្រែអ្នកប្រើប្រាស់";
    Object.assign(form, props.formItems);
  }
};

onMounted(() => {
  handleFormType();
});
</script>

<style scoped>
.upload-container {
  display: flex;
  align-items: center;
}

.custom-avatar {
  position: relative;
  width: 100px;
  height: 100px;
  border: 1px solid #d9d9d9;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 16px;
  border-radius: 6px;
  padding: 2px;
}

.custom-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.custom-avatar.empty {
  color: #999;
  font-size: 11px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.delete-icon {
  position: absolute;
  top: -5px;
  right: -7px;
  font-size: 10px;
  color: #fff;
  background-color: rgb(175, 175, 175);
  border-radius: 50%;
  cursor: pointer;
}
</style>