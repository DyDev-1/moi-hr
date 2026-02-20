<template>
  <a-modal :okText="buttonConfirmString" :cancelText="'បោះបង់'" width="690px" :open="isVisible" @cancel="failOnSave">
    <a-flex justify="center">
      <h1 class="title_modal">{{ titleString }}</h1>
    </a-flex>

    <a-divider :style="{ margin: 0 }" />
    <a-form ref="editFormRef" :model="form" name="editNode" :label-col="{ span: 24 }" :wrapper-col="{ span: 24 }"
      autocomplete="off">
      <a-form-item label="ឈ្មោះសិទ្ធប្រើប្រាស់" name="per_name" :rules="perNameRules">
        <a-input v-model:value="form.per_name" placeholder="សូមបំពេញឈ្មោះគណនី" />
      </a-form-item>

      <a-form-item name="acc_manage" :rules="accManageRules">
        <template #label>
          <span>គ្រប់គ្រងគណនី</span>
          <span class="checkall">
            <a-checkbox :indeterminate="state.accManage.indeterminate" @change="onCheckAllaccManage">
              ជ្រើសទាំងអស់
            </a-checkbox>
          </span>
        </template>
        <a-checkbox-group name="acc_manage" v-model:value="form.acc_manage">
          <a-row>
            <a-col :span="12" v-for="option in accManageOptions" :key="option.id">
              <a-checkbox :value="option.id">{{ option.label }}</a-checkbox>
            </a-col>
          </a-row>
        </a-checkbox-group>
      </a-form-item>

      <a-form-item name="employee_manage" :rules="employeeManageRules">
        <template #label>
          <span>គ្រប់គ្រងបុគ្គលិក</span>
          <span class="checkall">
            <a-checkbox v-model:checked="state.employeeManage.checkAll"
              :indeterminate="state.employeeManage.indeterminate" @change="onCheckAllemployeeManage">
              ជ្រើសទាំងអស់
            </a-checkbox>
          </span>
        </template>
        <div>
          <a-checkbox-group name="employee_manage" v-model:value="form.employee_manage">
            <template v-for="option in employeeManageOptions" :key="option.id">
              <a-checkbox :value="option.id">{{ option.label }}</a-checkbox>
            </template>
          </a-checkbox-group>
        </div>
      </a-form-item>

      <a-form-item name="req_leave_manage">
        <template #label>
          <a-space></a-space>
          <span>គ្រប់គ្រងការស្នើសុំច្បាប់</span>
          <span class="checkall" >

            <a-checkbox v-model:checked="state.reqLeaveManage.checkAll"
              :indeterminate="state.reqLeaveManage.indeterminate" @change="onCheckAllReqLeaveManage">
              ជ្រើសទាំងអស់
            </a-checkbox>
          </span>
        </template>
        <div>
          <a-checkbox-group v-model:value="form.checkedListReqLeaveManage" name="req_leave_manage">
            <template v-for="option in reqLeaveManageOptions" :key="option.id">
              <a-checkbox :value="option.id">{{ option.label }}</a-checkbox>
            </template>
          </a-checkbox-group>
        </div>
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

const editFormRef = ref(null);
const buttonConfirmString = ref("");
const titleString = ref("");
const accManageOptions = [
  { id: 1, label: 'សិទ្ធបង្កើតគណនី' },
  { id: 2, label: 'សិទ្ធកែប្រែព័ត៌មានគណនី' }
];
const employeeManageOptions = [
  { id: 1, label: 'នាយកដ្ឋាន' },
  { id: 2, label: 'នាយកដ្ឋាន' },
  { id: 3, label: 'នាយកដ្ឋាន 3' },
  { id: 4, label: 'នាយកដ្ឋាន 5' }
];
const reqLeaveManageOptions = [
  { id: 1, label: 'បង្កើតការស្នើសុំច្បាប់' }
];

const state = reactive({
  accManage: {
    indeterminate: true,
    checkAll: false,
  },
  employeeManage: {
    indeterminate: true,
    checkAll: false,
  },
  reqLeaveManage: {
    indeterminate: true,
    checkAll: false,
  },
});

const form = reactive({
  per_name: '',
  acc_manage: [],
  employee_manage: [],
  checkedListReqLeaveManage: [],
});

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

const perNameRules = computed(() => [
  { required: true, message: 'សូមមេត្តាបំពេញឈ្មោះគណនី!' }
]);
const accManageRules = computed(() => [
  { type: 'array', required: true, message: 'សូមមេត្តាបំពេញឈ្មោះគណនី!' }
]);
const employeeManageRules = computed(() => [
  { type: 'array', required: true, message: 'សូមមេត្តាបំពេញឈ្មោះគណនី!' }
]);

const rules = reactive({
  per_name: perNameRules.value,
  checkedListAccManage: accManageRules.value
});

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

const onCheckAllaccManage = (e) => {
  form.acc_manage = e.target.checked ? accManageOptions.map(option => option.id) : [];
  state.accManage.indeterminate = false;
};

const onCheckAllemployeeManage = (e) => {
  form.employee_manage = e.target.checked ? employeeManageOptions.map(option => option.id) : [];
  state.employeeManage.indeterminate = false;
};

const onCheckAllReqLeaveManage = (e) => {
  form.checkedListReqLeaveManage = e.target.checked ? reqLeaveManageOptions.map(option => option.id) : [];
  state.reqLeaveManage.indeterminate = false;
};

const handleFormType = () => {
  if (props.type === "1") {
    buttonConfirmString.value = "សម្រេច";
    titleString.value = "បង្កើតតួនាទី និងកំណត់សិទ្ធប្រើប្រាស់ប្រព័ន្ធ";
  } else {
    buttonConfirmString.value = "សម្រេច កែប្រែ";
    titleString.value = "កែប្រែតួនាទី និងកំណត់សិទ្ធប្រើប្រាស់ប្រព័ន្ធ";
    Object.assign(form, props.formItems);
  }
};

watch(

);

watch(
  () => form.checkedListemployeeManage,
  (val) => {
    state.employeeManage.indeterminate = !!val.length && val.length < employeeManageOptions.length;
    state.employeeManage.checkAll = val.length === employeeManageOptions.length;
  }
);

watch(
  () => form.checkedListReqLeaveManage,
  (val) => {
    state.reqLeaveManage.indeterminate = !!val.length && val.length < reqLeaveManageOptions.length;
    state.reqLeaveManage.checkAll = val.length === reqLeaveManageOptions.length;
  }
);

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

.label-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.extra-label {
  margin-left: auto;
  /* Push the additional label to the right */
}

.checkall {
  padding-inline-start: 430px;

}
.ant-form label{
  width: max-content !important;
}

@media (max-width: 768px) {
  .checkall {
    padding-inline-start: 170px;
}
}
@media (max-width: 440px) {
  .checkall {
    padding-inline-start: 20px;
}
}

</style>