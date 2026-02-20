<template>
  <div>
    <span class="contentheader">
      <h1>បញ្ជីឈ្មោះបុគ្គលិកស្នើរសុំច្បាប់</h1>
      <p>តារាងបង្ហាញបញ្ជីឈ្មោះបុគ្គលិក</p>
    </span>
    <a-card :style="{ width: '100%', borderRadius: '6px', padding: '10px' }">
      
      <template #extra>
      <div class="extra-container">
        <a-input
          placeholder="Select"
          class="custom-input"
          :bordered="true"
        >
          <template #suffix>
            <SearchOutlined />
          </template>
        </a-input>
        <a-select v-model:value="filters.status" placeholder="ស្ថានភាព" class="custom-select">
          <a-select-option value="1">កំពុងដំណើរការ</a-select-option>
          <a-select-option value="2">រូចរាល់</a-select-option>
        </a-select>
        <NuxtLink to="request_leave/add">
          <a-button size="default" class="create-button">
            <template #icon>
              <PlusOutlined />
            </template>
            បង្កើតការស្នើរសុំ
          </a-button>
        </NuxtLink>
      </div>
    </template>
      <div class="table-responsive">
        <a-table :columns="columns" :data-source="data" :pagination="false">
          <template #bodyCell="{ column, record }">
            <!-- user_name column -->
            <template v-if="column.dataIndex === 'user_name'">
              
              <a-space align="center">
                <a-avatar
                  :size="40"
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
            <template v-if="record.status == 1">
              <a-tag color="green"><span>កំពុងដំណើរការ</span></a-tag>
            </template>
            <template v-else>
              <a-tag color="error"><span>រួចរាល់</span></a-tag>
            </template>
          </template>


            <!-- actions column -->
            <template v-if="column.dataIndex === 'actions'">
              <div class="action-column">
       
                <a-button type="text" style="font-size: 20px; align-items: center; display: flex; padding: 2px;">
                <EyeOutlined />
              </a-button>
              <a-button type="text" @click="updateRequestLeave(record.key)" :style="{padding: '2px'}">
                <IconsEdit />
              </a-button>
              <a-popconfirm title="តើអ្នកច្បាស់ថាលុបទេ ?" ok-text="បាទ/ចាស" cancel-text="ទេ"
                @confirm="handleDeleteClick(record)">
                <a-button type="text" :style="{padding: '0px'}">
                  <IconsDelete />
                </a-button>
              </a-popconfirm>

              <a-button type="text" style="font-size: 20px; align-items: center; display: flex; padding: 0px;">
                <MoreOutlined />
              </a-button>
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
import {
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons-vue";

const router = useRouter();
definePageMeta({
  layout: "app",
});

// filters
const filters = reactive({
  role: null,
  date: null,
});
const current = ref(1)

const columns = ref([
  {
    title: "ឈ្មោះសាខា",
    dataIndex: "branch_name",
    key: "branch_name",
  },
  {
    title: "ថ្ងៃស្នើរសុំ",
    dataIndex: "request_date",
    key: "request_date",
  },
  {
    title: "អង្គភាព",
    dataIndex: "organization",
    key: "organization",
  },
  {
    title: "ស្ថានភាព",
    dataIndex: "status",
    key: "status",
  },
  {
    title: "ថ្ងៃបង្កើត",
    dataIndex: "create_date",
    key: "create_date",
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
    branch_name: "Jamal Kerrod",
    request_date: "12/22/2022",
    organization: "អគ្គនាយកដ្ឋាននគរបាលជាតិ",
    status: 1,
    create_date: '12/22/2021'
  },
  {
    key: "1",
    branch_name: "Jamal Kerrod",
    request_date: "12/22/2022",
    organization: "អគ្គនាយកដ្ឋាននគរបាលជាតិ",
    status: 1,
    create_date: '12/22/2021'
  },
  {
    key: "1",
    branch_name: "Jamal Kerrod",
    request_date: "12/22/2022",
    organization: "អគ្គនាយកដ្ឋាននគរបាលជាតិ",
    status: 1,
    create_date: '12/22/2021'
  },
  {
    key: "1",
    branch_name: "Jamal Kerrod",
    request_date: "12/22/2022",
    organization: "អគ្គនាយកដ្ឋាននគរបាលជាតិ",
    status: 1,
    create_date: '12/22/2021'
  },
  {
    key: "1",
    branch_name: "Jamal Kerrod",
    request_date: "12/22/2022",
    organization: "អគ្គនាយកដ្ឋាននគរបាលជាតិ",
    status: 1,
    create_date: '12/22/2021'
  },
  {
    key: "1",
    branch_name: "Jamal Kerrod",
    request_date: "12/22/2022",
    organization: "អគ្គនាយកដ្ឋាននគរបាលជាតិ",
    status: 1,
    create_date: '12/22/2021'
  },
  {
    key: "1",
    branch_name: "Jamal Kerrod",
    request_date: "12/22/2022",
    organization: "អគ្គនាយកដ្ឋាននគរបាលជាតិ",
    status: 1,
    create_date: '12/22/2021'
  }
]);


// functions
// Update Role
const updateRequestLeave = (id) => {
  router.push('/request_leave/edit/'+id)
};

const handleDeleteClick = (id) => {
  console.log(id);
}
const pagination = ref({
  pageSizeOptions: ['10', '20', '30', '40'],
  showSizeChanger: true,
  defaultPageSize: 10,
  showQuickJumper: true
});
</script>

<style>
/* Add your custom styles here */
.extra-container {
  display: flex;
  gap: 10px;
  /* flex-wrap: wrap; */
}

.custom-input, .custom-select, .create-button {
  flex: 1 1 auto;
  min-width: 100px;
}

.custom-input {
  max-width: 320px;
}
.custom-input .custom-select {
  max-width: 20px;
}

.create-button {
  background-color: #052066;
  color: #fff;
  white-space: nowrap;
  padding-left: 8px;
  padding-right: 8px;
}

@media (max-width: 768px) {
  .extra-container {
    flex-direction: column;
  }

  .custom-input, .custom-select, .create-button {
    width: 100%;
    max-width: 100%;
  }
  .ant-card .ant-card-head-wrapper {
    display: block;
  }
}
</style>