<template>
    <div>
      <span class="contentheader">
        <h1>បញ្ជីឈ្មោះបុគ្គលិក</h1>
        <p>តារាងបង្ហាញបញ្ជីឈ្មោះបុគ្គលិក</p>
      </span>
      <a-card :style="{ width: '100%', borderRadius: '6px', padding: '15px' }">
        <template #title>
          <a-row>
            <a-col span="24">
              <p class="card-title">កំណត់បង្ហាញទិន្នន័យ</p>
            </a-col>
          </a-row>
          <a-row :gutter="[16, 16]">
            <a-col :xs="24" :sm="24" :md="12" :lg="8">
              <a-select
                v-model:value="filters.role"
                placeholder="ជ្រើសរើសមុខតំណែង"
                style="width: 100%"
              >
                <a-select-option value="1">ជ្រើសរើសមុខតំណែង1</a-select-option>
                <a-select-option value="2">ជ្រើសរើសមុខតំណែង2</a-select-option>
              </a-select>
            </a-col>
  
            <a-col :xs="24" :sm="24" :md="12" :lg="8">
              <a-select
                v-model:value="filters.status"
                placeholder="ជ្រើសរើសស្ថានភាពបុគ្គលិក"
                style="width: 100%"
              >
                <a-select-option value="1"
                  >ជ្រើសរើសស្ថានភាពបុគ្គលិក1</a-select-option
                >
                <a-select-option value="2"
                  >ជ្រើសរើសស្ថានភាពបុគ្គលិក2</a-select-option
                >
              </a-select>
            </a-col>
            <a-col :xs="24" :sm="24" :md="12" :lg="8">
              <a-range-picker
                :style="{ width: '100%' }"
                v-model:value="filters.date"
              />
            </a-col>
          </a-row>
          <a-divider />
          <a-row :gutter="[16, 16]">
            <a-col :xs="24" :sm="24" :md="24">
              <a-flex
                :style="{ width: '100%', marginBottom: '10px' }"
                justify="space-between"
                align="center"
                :vertical="false"
              >
                <div class="custom-input-wrapper">
                  <a-auto-complete
                    v-model:value="searchValue"
                    :options="autoCompleteOptions"
                    class="custom-input"
                    @search="handleSearch"
                  >
                    <a-input
                      v-model:value="searchValue"
                      placeholder="Select"
                      class="custom-input"
                    >
                      <template #suffix>
                        <SearchOutlined />
                      </template>
                    </a-input>
                  </a-auto-complete>
                </div>
                <div class="action-buttons">
                  <a-button class="export-btn" @click="exportData">
                    <IconsExport />
                    Export
                    <DownOutlined style="margin-left: 8px" />
                  </a-button>
                  <NuxtLink to="/employee/add">
                    <a-button
                      class="add-button"
                      :style="{
                        backgroundColor: '#052066',
                        color: '#fff',
                        paddingLeft: '10px',
                        paddingRight: '10px'
                      }"
                    >
                      <template #icon>
                        <PlusOutlined />
                      </template>
                      បន្ថែមប្រធានអង្គភាព
                    </a-button>
                  </NuxtLink>
                </div>
              </a-flex>
            </a-col>
          </a-row>
        </template>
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
                  <a-button type="text" @click="updateEmployee(record.id)" :style="{padding: '2px'}">
                    <IconsEdit />
                  </a-button>
                  <a-button
                    type="text"
                    style="font-size: 20px; align-items: center; display: flex; padding: 2px;"
                    @click="exportDocPolice(record.id)"
                  >
                    <EyeOutlined />
                  </a-button>
                  <a-button
                    type="text"
                    style="font-size: 22px; align-items: center; display: flex; padding: 2px;"
                  >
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
  
      <div v-if="isPolicePdfShow">
        <PDFPolicePDF
          :print="isPolicePdfShow"
          :item="EmployeeReportItem"
          @close-print="closeEmployeePdf"
        />
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive } from "vue";
  import {
    PlusOutlined,
    SearchOutlined,
    DownOutlined,
    EyeOutlined,
    MoreOutlined,
  } from "@ant-design/icons-vue";
  
  // import PDFEmployeePDF from '@/components/PDF/';
  
  definePageMeta({
    layout: "app",
  });
  
  // Variables
  const current = ref(2);
  const isPolicePdfShow = ref(false);
  const EmployeeReportItem = ref({
    info_persional: {
      img_profile: [],
      identity_card: "ID0000001",
      full_name: "ជីរី",
      eng_name: "Jerry",
      sex: 1,
      ethnicity: "ខ្មែរ",
      national: "ខ្មែរ",
      dob: "04/10/2001",
      id_num_civil_serv: "ID00000001",
      id_card_civil_serv: "ID00000001",
      num_phone: "099999999",
      city_province: "តាកែវ",
      district: "សំរោង",
      commune: "ខ្វាវ",
      village: "ខ្វាវ",
      cur_permanent_city_province: "ភ្នំពេញ",
      cur_permanent_city_district: "អូបាយក្អម",
      cur_permanent_city_commune: "សែនសុខ",
      cur_permanent_city_village: "ទ្រុងមាន់",
      street_num: "6A",
      house_num: "001",
    },
    info_education: {
      general_edu: [
        {
          level_education: "Test level",
          country: "cambodia",
          train_institution: "test train",
          degree_obtained: "test degree",
          date_education: ["01/01/2018", "01/01/2024"],
        }
      ],
      vocational_training: [
        {
          level_education: "Test level",
          country: "cambodia",
          train_institution: "test train",
          degree_obtained: "test degree",
          date_education: ["01/01/2018", "01/01/2024"],
        }
      ],
      lang_roficiency: [
        {
          level_education: "Test level",
          country: "cambodia",
          train_institution: "test train",
          degree_obtained: "test degree",
          date_education: ["01/01/2018", "01/01/2024"],
        }
      ],
      essential_courses: [
        {
          level_education: "Test level",
          country: "cambodia",
          train_institution: "test train",
          degree_obtained: "test degree",
          date_education: ["01/01/2018", "01/01/2024"],
        }
      ],
    },
    exp_history_work: {
      work_history: {
        date_into_state: "2023/01/02",
        date_curr_appointment: "2023/01/02",
        curr_position: "អនុប្រធានការិយាល័យ",
        organization: "ការិយាល័យរដ្ឋបាល",
        type_framework: ""
      },
      exp_work_ministry: [
        {
         date: ["2023/01/02", "2023/01/02"],
          position: "នាយករដ្ឋមន្រ្តី",
          organization: ""
        }
      ],
      any_exp_history_work: [
        {
         date: ["2023/01/02", "2023/01/02"],
          position: "",
          organization: ""
        }
      ],
      work_privatesector: [
        {
         date: ["", ""]  ,
          position: "",
          organization: ""
        }
      ],
      award_praise: [
        {
          date: "",
          ministry_of_inst: null,
          desc: "",
          doc_file: [],
        }
      ],
      discipline: [
        {
          date: "",
          ministry_of_inst: null,
          desc: "",
          doc_file: [],
        }
      ],
    },
    info_family: {
      father: {
        name: "តេស",
        status_alive: 1,
        dob: "1970/04/10",
        job: "គ្រូបង្រៀន",
        province: "តាកែវ",
        district: "សំរោង",
        commune: "ខ្វាវ",
        village: "វះពោះ",
      },
      mother: {
        name: "តេស",
        status_alive: 1,
        dob: "1970/04/10",
        job: "គ្រូបង្រៀន",
        province: "ភំ្នពេញ",
        district: "សុនសែខ",
        commune: "អូបាយក្អម",
        village: "ទ្រុងមាន់",
      },
      //1 marriaged, 2 single
      marital_info: {
        marital_status: 1,
        name: "",
        status_alive: 1,
        dob: "",
        job: "",
        province: null,
        district: null,
        commune: null,
        village: null,
      },
      child_info: [
        {
          name: "",
          dob: "",
          sex: 1,
          job: "",
        },
      ],
    },
  });
  const router = useRouter();
  
  // Filters
  const filters = reactive({
    role: null,
    date: null,
  });
  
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
      id: "1",
      user_name: "Jamal Kerrod",
      role_user: "ប្រធាននាយកដ្ឋាន",
      number_phone: "0964498886",
      email: "Enterprise@gmail.com",
      status: 1,
    },
    {
      id: "2",
      user_name: "Jamal Kerrod",
      role_user: "ប្រធាននាយកដ្ឋាន",
      number_phone: "0964498886",
      email: "Enterprise@gmail.com",
      status: 2,
    },
    {
      id: "3",
      user_name: "Jamal Kerrod",
      role_user: "ប្រធាននាយកដ្ឋាន",
      number_phone: "0964498886",
      email: "Enterprise@gmail.com",
      status: 3,
    },
    {
      id: "4",
      user_name: "Jamal Kerrod",
      role_user: "ប្រធាននាយកដ្ឋាន",
      number_phone: "0964498886",
      email: "Enterprise@gmail.com",
      status: 4,
    },
  ]);
  
  const exportDocPolice = (id) => {
    // const list = data.value.find((e) => e.id === id);
    // EmployeeReportItem.value = { list };
    isPolicePdfShow.value = true;
  };
  
  const closeEmployeePdf = (val) => {
    isPolicePdfShow.value = val;
    EmployeeReportItem.value = {};
  };
  
  // Define reactive state
  const searchValue = ref("");
  const autoCompleteOptions = ref([]);
  
  // Handle search event
  const handleSearch = (value) => {
    autoCompleteOptions.value = value
      ? [{ value: "Option 1" }, { value: "Option 2" }, { value: "Option 3" }]
      : [];
  };
  
  // Export data function
  const exportData = () => {
    // Your export logic here
  };
  
  // Update employee function
  const updateEmployee = (id) => {
    // Your update logic here
    router.push("/employee/edit/" + id);
  };
  // fetch data
  // useFetch()
  
  </script>
  
  <style scoped>
  .card-title {
    font-size: 16px;
    font-weight: 500;
    color: #052066;
  }
  .export-btn {
    display: inline-flex;
    align-items: center;
  }
  
  .custom-input-wrapper {
    width: 320px;
  }
  
  .custom-input {
    width: 100%;
  }
  
  .export-btn,
  .add-button {
    margin-left: 10px;
    width: auto;
  }
  
  .action-buttons {
    display: flex;
    align-items: center;
  }
  
  @media (max-width: 992px) {
    .ant-flex {
      display: block;
    }
    .custom-input-wrapper {
      width: 100%;
    }
  
    .export-btn,
    .add-button {
      width: 100%;
      margin-top: 10px;
      margin-left: 0 !important;
    }
  
    .action-buttons {
      flex-direction: column;
      align-items: stretch;
      width: 100%;
    }
  }
  </style>
  