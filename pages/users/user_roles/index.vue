<template>
  <div>
    <!-- Modal -->
    <div v-if="is_modal">
      <PermissionModal :type="type" v-model:visible="is_modal" :formItems="form_item" @close-modal="closeModal" />
    </div>
    <span class="contentheader">
      <h1>តួនាទីក្នុងប្រព័ន្ធ</h1>
      <p>តារាងបង្ហាញតួនាទីក្នុងប្រព័ន្ធសរុប</p>
    </span>
    <a-card :style="{ width: '100%', borderRadius: '6px', padding: '10px' }">
  
      <a-row :gutter="[16, 16]" align="middle" :style="{marginBottom: '10px'}">
    <a-col :xs="24" :sm="24" :md="16" :lg="18">
      <p class="card_title">កំណត់បង្ហាញទិន្នន័យ</p>
    </a-col>
    <a-col :xs="24" :sm="24" :md="8" :lg="6">
   
        <a-button size="default" class="create-button"  @click="addUserRole">
          <template #icon>
            <PlusOutlined />
          </template>
          បន្ថែមតួនាទីថ្មី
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
              <a-popconfirm placement="bottomRight" title="តើអ្នកប្រាកដលុបអ្នកប្រើប្រាស់ប្រព័ន្ធទេ?" ok-text="យល់ព្រម"
                cancel-text="ទេ" @confirm="handleDeleteClick(record.key)">
                <a-button type="text" :style="{padding: '2px'}">
                  <IconsDelete />
                </a-button>
              </a-popconfirm>
              <a-button type="text" @click="updateUserRole(record)" :style="{padding: '2px'}">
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
import { PlusOutlined } from "@ant-design/icons-vue";
import CustomSwitch from "@/components/Uicontrol/Switch.vue";
import PermissionModal from "./components/PermissionModal.vue";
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

// functions
// add New Role
const addUserRole = () => {
  is_modal.value = true
  type.value = '1';
}

// Update Role
const updateUserRole = (item) => {
  is_modal.value = true
  type.value = '2',
    form_item.value = item
}

// 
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
.create-button {
  background-color: #052066;
  color: #fff;
  white-space: nowrap;
  padding-left: 8px;
  padding-right: 8px;
}
</style>