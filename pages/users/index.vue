<template>
  <div>
    <!-- Modal -->
    <div v-if="is_modal">
      <Modal :type="type" v-model:visible="is_modal" :formItems="form_item" @close-modal="closeModal" />
    </div>
    <span class="contentheader">
      <h1>អ្នកប្រើប្រាស់ប្រព័ន្ធ</h1>
      <p>តារាងបង្ហាញអ្នកប្រើប្រាស់ប្រព័ន្ធសរុប</p>
    </span> <a-card :style="{ width: '100%', borderRadius: '6px', padding: '10px' }">
      <a-row :gutter="[16, 16]" align="middle" :style="{marginBottom: '10px'}">
    <a-col :xs="24" :sm="24" :md="16" :lg="18">
      <a-auto-complete v-model:value="searchValue" :options="autoCompleteOptions"
          class="custom-input" @search="handleSearch">
          <a-input v-model:value="searchValue" placeholder="Select" class="custom-input">
            <template #suffix>
              <SearchOutlined />
            </template>
          </a-input>
        </a-auto-complete>
    </a-col>
    <a-col :xs="24" :sm="24" :md="8" :lg="6">
        <a-button size="default" class="create-button" @click="addUser">
          <template #icon>
            <PlusOutlined />
          </template>
          បង្កើតអង្គភាព
        </a-button>
    </a-col>
    <ADivider :style="{margin: '2px 0'}"/>
  </a-row>
  <div class="table-responsive">
      <a-table :columns="columns" :data-source="data" :pagination="false">
        <template #bodyCell="{ column, record }">
          <!-- user_name column -->
          <template v-if="column.dataIndex === 'user_name'">

            <a-space align="center">
              <a-avatar :size="40" style="color: #052066; background-color: #7367f029">JK</a-avatar>
              <span>{{ record.user_name }}</span>
            </a-space>
          </template>


          <!-- role column -->
          <template v-if="column.dataIndex === 'role_user'">
            <a-tag color="default" :style="{ color: 'rgba(5, 32, 102, 1)' }"><span>{{ record.role_user }}</span></a-tag>
          </template>

          <!-- status column -->
          <template v-if="column.dataIndex === 'status'">
            <template v-if="record.status == 1">
              <a-tag color="green"><span>ដំណើរការ</span></a-tag>
            </template>
            <template v-else>
              <a-tag color="error"><span>ផ្អាកដំណើរការ</span></a-tag>
            </template>
          </template>

          <!-- actions column -->
          <template v-if="column.dataIndex === 'actions'">
            <div class="action-column">
              <a-popconfirm placement="bottomRight" title="តើអ្នកប្រាកដលុបអ្នកប្រើប្រាស់ប្រព័ន្ធទេ?" ok-text="យល់ព្រម"
                cancel-text="ទេ" @confirm="handleDeleteClick(record.key)">
                <a-button type="text" :style="{padding: '0px'}">
                  <IconsDelete />
                </a-button>
              </a-popconfirm>
              <a-button type="text" @click="updateUser(record)" :style="{padding: '0px'}">
                <IconsEdit />
              </a-button>

              <CustomSwitch :value="record.status === 1" @change="() => handleSwitch(record)" />
            </div>
          </template>
        </template>
        <template #footer>
          <a-pagination v-model:current="current" :total="50" show-less-items />
        </template>
      </a-table>
    </div>
    </a-card>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons-vue";
import CustomSwitch from "@/components/Uicontrol/Switch.vue";
import Modal from "./components/Modal.vue";
import {useToggleMenuStore} from "~/stores/toggleMenuStore";
const store = useToggleMenuStore();
definePageMeta({
  layout: "app",
});

// Variables
const cardTitle = "Card Title";
const current = ref(2);
const is_modal = ref(false)
const type = ref('1')
const form_item = ref({})
const columns = ref([
  {
    title: "អ្នកប្រើប្រាស់",
    dataIndex: "user_name",
    key: "user_name",
  },
  {
    title: "តួនាទីក្នុងប្រព័ន្ធ",
    dataIndex: "role_user",
    key: "role_user",
  },
  {
    title: "លេខទូរស័ព្ទ",
    dataIndex: "number_phone",
    key: "number_phone",
  },
  {
    title: "អុីម៉ែល",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "ស្ថានភាព",
    dataIndex: "status",
    key: "status",
  },
  {
    title: "សកម្មភាព",
    dataIndex: "actions",
    key: "actions",
  },
]);

const data = ref([
  {
    key: "1",
    user_name: "Jamal Kerrod",
    role_user: "ប្រធាននាយកដ្ឋាន",
    number_phone: "0964498886",
    email: "Enterprise@gmail.com",
    status: 1,
  },
  {
    key: "2",
    user_name: "Jamal Kerrod",
    role_user: "ប្រធាននាយកដ្ឋាន",
    number_phone: "0964498886",
    email: "Enterprise@gmail.com",
    status: 2,
  },
  {
    key: "3",
    user_name: "Jamal Kerrod",
    role_user: "ប្រធាននាយកដ្ឋាន",
    number_phone: "0964498886",
    email: "Enterprise@gmail.com",
    status: 3,
  },
  {
    key: "4",
    user_name: "Jamal Kerrod",
    role_user: "ប្រធាននាយកដ្ឋាន",
    number_phone: "0964498886",
    email: "Enterprise@gmail.com",
    status: 4,
  }
]);

// Define reactive state
const status_toggle = ref(false);
const searchValue = ref("");
const autoCompleteOptions = ref([]);

// Handle search event
const handleSearch = (value) => {
  if (value) {
    autoCompleteOptions.value = [
      { value: "Option 1" },
      { value: "Option 2" },
      { value: "Option 3" }
    ];
  } else {
    autoCompleteOptions.value = [];
  }
};

// functions
// add New user
const addUser = () => {
  is_modal.value = true
  type.value = '1';
}

// Update user
const updateUser = (item) => {
  is_modal.value = true
  type.value = '2',
    form_item.value = item
}

//delete user
const handleDeleteClick = (id) => {

}

const closeModal = (val) => {
  is_modal.value = val
}
const handleSwitch = (item) => {
  item.status = item.status === 1 ? 0 : 1;
};
</script>

<style>
/* Add your custom styles here */
</style>