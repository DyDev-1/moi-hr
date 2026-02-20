<template>
  <div>
    <!-- Modal -->
    <div v-if="is_modal">
      <Modal :type="type" v-model:visible="is_modal" :formItems="form_item" @close-modal="closeModal" />
    </div>
    <span class="contentheader">
      <h1>ប្រធានអង្គភាព</h1>
      <p>តារាងបង្ហាញអង្គភាពសរុប</p>
    </span>
    <a-card :style="{ width: '100%', borderRadius: '6px', padding: '10px' }">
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
        <a-button size="default" class="create-button" @click="addNewUserOrg">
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
              <a-popconfirm placement="bottomRight" title="តើអ្នកប្រាកដលុបប្រធានអង្គភាពទេ?" ok-text="យល់ព្រម"
                cancel-text="ទេ" @confirm="handleDeleteClick(record.key)">
                <a-button type="text" :style="{padding: '0px'}">
                  <IconsDelete />
                </a-button>
              </a-popconfirm>
              <a-button type="text" @click="updateUserOrg(record)"  :style="{padding: '0px'}">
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
definePageMeta({
  layout: "app",
});

// Variables
const current = ref(2);
const is_modal = ref(false)
const type = ref('1')
const form_item = ref({})
const columns = ref([
  {
    title: "ប្រធានអង្គភាព",
    dataIndex: "role_name",
    key: "role_name",
  },
  {
    title: "អុីម៉ែល",
    dataIndex: "desc",
    key: "desc",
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
    role_name: "ប្រធាននាយកដ្ឋាន",
    desc: "បំពេញការពិពណ៌នាអំពីតួនាទី",
    status: 1,
  },
  {
    key: "2",
    role_name: "ប្រធាននាយកដ្ឋាន",
    desc: "បំពេញការពិពណ៌នាអំពីតួនាទី",
    status: 2,
  },
  {
    key: "3",
    role_name: "ប្រធាននាយកដ្ឋាន",
    desc: "បំពេញការពិពណ៌នាអំពីតួនាទី",
    status: 1,
  }
]);

// Define reactive state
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
// add New User Org
const addNewUserOrg = () => {
  is_modal.value = true
  type.value = '1';
}

// Update User Org
const updateUserOrg = (item) => {
  is_modal.value = true
  type.value = '2',
    form_item.value = item
}

// delete User Org
const handleDeleteClick = (id) => {

}

const closeModal = (val) => {
  is_modal.value = val
}

// switch toggle
const handleSwitch = (item) => {
  item.status = item.status === 1 ? 0 : 1;
};
</script>

<style>
/* Add your custom styles here */

.contentheader {
  margin-bottom: 20px;
}


.action-column {
  display: flex;
  gap: 8px;
}
/* button head card */
.custom-input {
  width: 320px;
}

.create-button {
  background-color: #052066;
  color: #fff;
  width: 121px;
  float: right;
}

@media (max-width: 992px) {
  .custom-input {
  width: 100%;
}

.create-button {
  width: 100%;
}
}
</style>