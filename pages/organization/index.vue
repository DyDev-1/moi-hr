<template>
  <div>
    <span class="contentheader">
      <h1>អង្គភាព</h1>
      <p>តារាងបង្ហាញរអង្គភាពសរុប</p>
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
      <NuxtLink to="organization/add">
        <a-button size="default" class="create-button">
          <template #icon>
            <PlusOutlined />
          </template>
          បង្កើតអង្គភាព
        </a-button>
      </NuxtLink>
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
              <a-popconfirm
                placement="bottomRight"
                title="តើអ្នកប្រាកដលុបអង្គភាពទេ?"
                ok-text="យល់ព្រម"
                cancel-text="ទេ"
                @confirm="handleDeleteClick(record.key)">
                <a-button type="text" :style="{padding: '2px'}">
                  <IconsDelete />
                </a-button>
              </a-popconfirm>
              <NuxtLink :to="`organization/edit/${record.key}`">
                <a-button type="text" :style="{padding: '2px'}">
                  <IconsEdit />
                </a-button>
              </NuxtLink>
              <CustomSwitch :value="record.status === 1" @change="() => handleSwitch(record)" />
            </div>
          </template>
        </template>
        <template #footer>
          <a-pagination v-model:current="current" :total="50" show-less-items itemActiveBg="red"/>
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
  SearchOutlined
} from "@ant-design/icons-vue";
import CustomSwitch from "@/components/Uicontrol/Switch.vue";

definePageMeta({
  layout: "app",
});

const current = ref(2);
const columns = ref([
  {
    title: "ឈ្មោះអង្គភាព",
    dataIndex: "org_name",
    key: "org_name",
  },
  {
    title: "ប្រធានអង្គភាព",
    dataIndex: "head_of_unit",
    key: "head_of_unit",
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
    org_name: "អគ្គនាយក​ដ្ឋាន​រដ្ឋបាល",
    head_of_unit: "Jamal Kerrod",
    status: 1,
  },
  {
    key: "2",
    org_name: "អគ្គនាយក​ដ្ឋាន​រដ្ឋបាល",
    head_of_unit: "Jamal Kerrod",
    status: 0,
  },
  {
    key: "3",
    org_name: "អគ្គនាយក​ពន្ធនាគារ",
    head_of_unit: "Jamal Kerrod",
    status: 1,
  }
]);

const handleSwitch = (item) => {
  item.status = item.status === 1 ? 0 : 1;
};

const handleDeleteClick = (id) => {
  // Handle delete logic here
};
</script>

<style scoped>
.contentheader {
  margin-bottom: 20px;
}


.custom-input .ant-input-suffix {
  color: red;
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

