<template>
  <div>
    <!-- Modal -->
     <div v-if="is_modal">
         <Modal :type="type" v-model:visible="is_modal" :formItems="form_item"/>
     </div>
    <span class="contentheader">
      <h1>តួនាទីរបស់អង្គភាព</h1>
      <p>តារាងបង្ហាញតួនាទីសរុប</p>
    </span>
    <a-card :style="{ width: '100%', borderRadius: '6px', padding: '10px' }">
      <a-row :gutter="[16, 16]" align="middle" :style="{marginBottom: '10px'}">
    <a-col :xs="24" :sm="24" :md="16" :lg="18">
      <a-input
        placeholder="Select"
        class="custom-input"
        :bordered="true"
      >
        <template #suffix>
          <SearchOutlined />
        </template>
      </a-input>
    </a-col>
    <a-col :xs="24" :sm="24" :md="8" :lg="6">
      <a-button size="default" class="create-button" @click="addNewRole">
          <template #icon>
            <PlusOutlined />
          </template>
          បង្កើតតួនាទីអង្គភាព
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
                <a-avatar
                  :size="40"
                  style="color: #052066; background-color: #7367f029"
                  src="/favicon.svg"
                ></a-avatar>
                <span>{{ record.user_name }}</span>
              </a-space>
            </template>

            <!-- role column -->
            <template v-if="column.dataIndex === 'role_user'">
              <a-tag color="default" :style="{ color: 'rgba(5, 32, 102, 1)' }">
                <span>{{ record.role_user }}</span>
              </a-tag>
            </template>

            <!-- status column -->
            <template v-if="column.dataIndex === 'status'">
              <a-tag :color="record.status === 1 ? 'green' : 'error'">
                <span>{{
                  record.status === 1 ? "ដំណើរការ" : "ផ្អាកដំណើរការ"
                }}</span>
              </a-tag>
            </template>

            <!-- actions column -->
            <template v-if="column.dataIndex === 'actions'">
              <div class="action-column">
                <a-popconfirm
                  placement="bottomRight"
                  title="តើអ្នកប្រាកដលុបតូនាទីអង្គភាពទេ?"
                  ok-text="យល់ព្រម"
                  cancel-text="ទេ"
                  @confirm="handleDeleteClick(record.key)"
                >
                <a-button type="text" :style="{padding: '2px'}">
                <IconsDelete />
              </a-button>
                </a-popconfirm>
              <a-button type="text" @click="updateRole(record)" :style="{padding: '2px'}">
                <IconsEdit />
              </a-button>

              <CustomSwitch :value="record.status === 1" @change="() => handleSwitch(record)" :style="{padding: '2px'}" />
              </div>
            </template>
          </template>
          <template #footer>
            <a-pagination
              v-model:current="current"
              :total="50"
              show-less-items
            />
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
const cardTitle = "Card Title";
const current = ref(2);
const is_modal = ref(false)
const type = ref(1)
const form_item = ref({})
const columns = ref([
  {
    title: "តួនាទី",
    dataIndex: "role_name",
    key: "role_name",
  },
  {
    title: "ការពិពណ៌នា",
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
// add New Role
const addNewRole = async() =>{
  type.value = '1';
  is_modal.value = true

}

// Update Role
const updateRole = async(item) =>{
  is_modal.value = true
  type.value = '2';
  form_item.value = item
}

// delete handle

const handleDeleteClick = (id) =>{

} 

const handleSwitch = (item) => {
  item.status = item.status === 1 ? 0 : 1;
};
</script>

<style scoped>
/* Add your custom styles here */
.custom-input {
  width: 320px;
}

.create-button {
  background-color: #052066;
  color: #fff;
  width: 150px;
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
