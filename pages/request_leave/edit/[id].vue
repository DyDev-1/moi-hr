<template>
  <div>
    <span class="contentheader">
      <div>
        <h1 class="card_title">កែប្រែ ស្នើរសុំច្បាប់</h1>
        <p class="card_sub_title">សូមបំពេញព័ត៏មានសម្រាប់ដាក់ស្នើសុំឈប់សម្រាក</p>
      </div>
      <div class="steps-action">
        <a-button @click="cancelAction" class="cancel_btn">បោះបង់</a-button>
        <a-button class="success_btn" type="primary" @click="sendToRequest" v-if="status == 0">បញ្ជូលការស្នើរសុំ
          <SendOutlined />
        </a-button>
        <a-button class="success_btn" type="primary" v-else-if="status == 1 || status == 2 || status == 3"
          @click="previewDocRequest">ពិនិត្យសំណើរសុំច្បាប់
          <FileSearchOutlined />
        </a-button>
      </div>
    </span>
    <a-divider />
    <a-row :gutter="23">
      <a-col :xs = '24'
            :sm = '24'
            :md = '24'
            :lg = '7'>
        <a-form layout="vertical">
          <a-card>
            <template #title>
              <h1 class="card_title">គោលដៅបញ្ចូនឯកសារ</h1>
              <a-divider />
            </template>
            <a-form-item ref="reciever" name="reciever">
              <template #label>ជ្រើសរើសគោលដៅ</template>
              <a-select v-model:value="form.reciever" placeholder="Select Reciever" @change="selectReciever">
                <a-select-option v-for="option in options_reciever" :key="option.id" :value="option.id">
                  <template #default>
                    <div class="custom-label">
                      <a-flex align="Vertical">
                        <template v-if="form.reciever !== option.id">
                          <a-avatar :style="{ width: '38px', height: '38px' }" :src="option.avatar" />
                        </template>
                        <div>
                          <span>{{ option.name }}</span>
                          <br />
                          <span>តួនាទី៖ {{ option.role }}</span>
                        </div>
                      </a-flex>
                    </div>
                  </template>
                </a-select-option>
              </a-select>
            </a-form-item>
          </a-card>
          <a-card :style="{ marginTop: '30px' }">
            <template #title>
              <h1 class="card_title">ចរាចណ៍ឯកសារ</h1>
              <a-divider />
            </template>
            <a-steps direction="vertical" size="small" :current="status">
              <a-step>
                <template #title>
                  <a-flex align="center" class="step-content">
                    <a-avatar :style="{ width: '40px', height: '40px' }"
                      src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" />
                    <a-flex direction="column" class="step-text">
                      <div class="step-name">
                        ផន វណ្ណាឬទ្ធិ
                        <br />
                        <span :style="{ fontSize: '10px' }">បញ្ជូនបន្តទៅ ហ៊ាង ស្រីរ័ត្ន</span>
                        <br />
                        <span :style="{ fontSize: '9px' }">25/05/2020 13:35</span>
                      </div>
                    </a-flex>
                  </a-flex>
                </template>
                <template #description> </template>
              </a-step>
              <a-step>
                <template #title>
                  <a-flex align="center" class="step-content">
                    <a-avatar :style="{ width: '40px', height: '40px' }"
                      src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" />

                    <a-flex direction="column" class="step-text">
                      <div class="step-name">
                        ហ៊ាង ស្រីរ័ត្ន
                        <br />
                        <span :style="{ fontSize: '10px' }">បញ្ជូនបន្តទៅ ហ៊ាង ស្រីរ័ត្ន</span>
                        <br />
                        <span :style="{ fontSize: '9px' }">25/05/2020 13:35</span>
                      </div>
                    </a-flex>
                  </a-flex>
                </template>
                <template #description> </template>
              </a-step>
              <a-step v-if="status == 1 || status == 2">
                <template #title>
                  <a-flex align="center" class="step-content">
                    <a-avatar :style="{ width: '40px', height: '40px' }"
                      src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" />

                    <a-flex direction="column" class="step-text">
                      <div class="step-name">
                        ហ៊ាង ស្រីរ័ត្ន
                        <br />
                        <span :style="{ fontSize: '10px' }">បញ្ជូនបន្តទៅ ហ៊ាង ស្រីរ័ត្ន</span>
                        <br />
                        <span :style="{ fontSize: '9px' }">25/05/2020 13:35</span>
                      </div>
                    </a-flex>
                  </a-flex>
                </template>
                <template #description> </template>
              </a-step>
              <a-step v-if="status == 2 || status == 3">
                <template #title>
                  <a-flex align="center" class="step-content">
                    <a-avatar :style="{ width: '40px', height: '40px' }"
                      src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" />

                    <a-flex direction="column" class="step-text">
                      <div class="step-name">
                        ហ៊ាង ស្រីរ័ត្ន
                        <br />
                        <span :style="{ fontSize: '10px' }">បញ្ជូនបន្តទៅ ហ៊ាង ស្រីរ័ត្ន</span>
                        <br />
                        <span :style="{ fontSize: '9px' }">25/05/2020 13:35</span>
                      </div>
                    </a-flex>
                  </a-flex>
                </template>
                <template #description> </template>
              </a-step>
              <a-step v-if="status == 3">
                <template #title>
                  <a-flex align="center" class="step-content">
                    <a-avatar :style="{ width: '40px', height: '40px' }"
                      src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" />

                    <a-flex direction="column" class="step-text">
                      <div class="step-name">
                        ហ៊ាង ស្រីរ័ត្ន
                        <br />
                        <span :style="{ fontSize: '10px' }">ចរាចរណ៍ឯកសារជោគជ័យ</span>
                        <br />
                        <span :style="{ fontSize: '9px' }">25/05/2020 13:35</span>
                      </div>
                    </a-flex>
                  </a-flex>
                </template>
                <template #description> </template>
              </a-step>
            </a-steps>
          </a-card>
        </a-form>
      </a-col>

      <a-col :xs = '24'
            :sm = '24'
            :md = '24'
            :lg = '17'>
        <a-card>
          <template v-if="status == 0">
            <h1 class="card_title">ព័ត៏មានស្នើសុំច្បាប់</h1>
            <a-form layout="vertical">
              <a-row :gutter="12">
                <a-col span="12">
                  <a-form-item ref="employee_name" name="employee_name">
                    <template #label> ឈ្មោះបុគ្គលិក </template>
                    <a-select v-model:value="form.employee_name" placeholder="Select Employee" @change="selectEmployee">
                      <a-select-option v-for="option in options_employee" :key="option.id" :value="option.id">
                        <template #default>
                          <div class="custom-label">
                            <a-flex align="Vertical">
                              <template v-if="form.employee_name !== option.id">
                                <a-avatar :style="{ width: '38px', height: '38px' }" :src="option.avatar" />
                              </template>
                              <div>
                                <span>{{ option.name }}</span>
                                <br />
                                <span>តួនាទី៖ {{ option.role }}</span>
                              </div>
                            </a-flex>
                          </div>
                        </template>
                      </a-select-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col span="12">
                  <a-form-item>
                    <template #label> កាលបរិច្ឆេទសុំច្បាប់ </template>
                    <a-range-picker :style="{ width: '100%' }" v-model:value="form.date_request_leave"
                      :format="dateFormat" />
                  </a-form-item>
                </a-col>

                <a-col span="24">
                  <a-form-item name="reason">
                    <template #label> មូលហេតុ </template>
                    <a-textarea placeholder="សូមបំពេញមូលហេតុនៅទីនេះ" v-model:value="form.reason" />
                  </a-form-item>
                </a-col>
                <a-col span="24">
                  <a-form-item name="doc_verify">
                    <template #label> លិខិតយោង </template>
                    <a-textarea placeholder="លិខិតយោង" v-model:value="form.doc_verify" />
                  </a-form-item>
                </a-col>
                <a-col span="24">
                  <a-form-item name="file_doc">
                    <template #label> ឯកសារបញ្ជាក់ </template>
                    <div class="box-form" :style="{ display: 'flex', justifyContent: 'center' }">
                      <a-upload v-model:file-list="form.file_doc" :action="uploadUrl" list-type="picture"
                        :style="{ width: '1200px' }">
                        <a-button>
                          <upload-outlined />
                          Upload
                        </a-button>
                      </a-upload>
                    </div>
                  </a-form-item>
                </a-col>
              </a-row>
            </a-form>
          </template>
          <template v-if="status == 1 || status == 2 || status == 3">
            <h1 class="card_title">គោលដៅបញ្ចូនឯកសារ</h1>
            <a-row :gutter="16">
              <a-col :span="8">
                <a-card title="អ្នកស្នើរសុំ" :bordered="false">

                  <span>ឈ្មោះ ៖ <span>{{ selected_employee.name }}</span></span>
                  <br />
                  <span>តួរនាទី ៖ <span>{{ selected_employee.role }}</span></span>
                  <br />
                  <span>ចេញពី ៖ <span>GDDTM</span></span>
                  <br />
                  <span>ទូរស័ព្ទលេខ ៖ <span>{{ selected_employee.number_phone }}</span></span>
                </a-card>
              </a-col>
              <a-col :span="8"
                :style="{ display: 'flex', alignItems: 'center', fontSize: '26px', justifyContent: 'center' }">
                <IconsSend />
              </a-col>
              <a-col :span="8">
                <a-card title="Card title" :bordered="false">
                  <span>ឈ្មោះ ៖ <span>{{ selected_reciever.name }}</span></span>
                  <br />
                  <span>តួរនាទី ៖ <span>{{ selected_reciever.role }}</span></span>
                  <br />
                  <span>ចេញពី ៖ <span>GDDTM</span></span>
                  <br />
                  <span>ទូរស័ព្ទលេខ ៖ <span>{{ selected_reciever.number_phone }}</span></span>

                </a-card>
              </a-col>
            </a-row>

          </template>
        </a-card>
        <a-card :style="{ marginTop: '30px' }">
          <template v-if="selected_employee != {} && status == 0">
            <h1 class="card_title">ព័ត៏មានបុគ្គល</h1>

            <a-row :gutter="12">
              <a-col span="24">
                <a-card>
                  <a-flex gap="middle" horizontal align="center">
                    <a-avatar :style="{ width: '38px', height: '38px' }" :src="selected_employee.avatar" />
                    <div>
                      <h1>
                        {{ selected_employee.name }}
                      </h1>
                      <span>តួនាទី ៖ {{ selected_employee.role }}</span> <span>អង្គភាព ៖ {{
          selected_employee.organization }}</span>
                    </div>
                  </a-flex>
                </a-card>
              </a-col>
            </a-row>
          </template>

          <template v-if="(selected_employee != {} && status == 1) || status == 2 || status == 3">
            <h1 class="card_title">ព័ត៏មានបុគ្គល</h1>

            <a-row :gutter="12">
              <a-col span="24">
                <a-card>
                  <a-flex gap="middle" horizontal align="center">
                    <a-avatar :style="{ width: '38px', height: '38px' }" :src="selected_employee.avatar" />
                    <div>
                      <h1>
                        {{ selected_employee.name }}
                      </h1>
                      <span>តួនាទី ៖ {{ selected_employee.role }}</span> <span>អង្គភាព ៖ {{
          selected_employee.organization }}</span>
                    </div>
                  </a-flex>
                  <a-row :gutter="12">
                    <a-col span="24">
                      <h1 class="cart_title">រយៈឈប់សម្រាក</h1>
                      <a-space :size="20">
                        <span>
                          <IconsCalendarClock /> ឈប់សម្រាករយៈពេល៖ 1 ថ្ងៃ
                        </span>
                        <span>
                          <IconsCalendar /> គិតចាប់ពី៖ 22 មេសា 2024 ~ 22 មេសា 2024
                        </span>
                      </a-space>
                    </a-col>
                    <a-col span="24">
                      <h1 class="cart_title">មូលហេតុ​ហេតុ</h1>
                      <span> {{ form.reason }} </span>
                    </a-col>
                    <a-col span="24">
                      <h1 class="cart_title">យោងលិខិត</h1>
                      <span> {{ form.doc_verify }} </span>
                    </a-col>
                    <a-col span="24">

                      <div class="file-cards">
                        <a-card v-for="file in form.file_doc" :key="file.uid" style="width: 100%; margin: 16px;">
                          <div class="card-content">
                            <a-card-meta :title="file.name" description="File uploaded" />
                            <a-button type="text" @click="previewDocRequest">
                              <EyeOutlined />
                            </a-button>
                          </div>
                        </a-card>
                      </div>
                    </a-col>
                  </a-row>
                </a-card>
              </a-col>
            </a-row>
          </template>

        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";

definePageMeta({
  layout: "app",
});

// variables
const uploadUrl = "https://www.mocky.io/v2/5cc8019d300000980a055e76";
const router = useRouter();
const selected_employee = ref({})
const selected_reciever = ref({})
const status = ref(0)
const dateFormat = "YYYY/MM/DD";

const form = reactive({
  reciever: null,
  employee_name: null,
  date_request_leave: null,
  reason: null,
  doc_verify: null,
  file_doc: [],
});

// province_data
const options_employee = ref([
  {
    id: 1,
    name: "Jordan Stevenson",
    avatar: "https://t.ly/pl3VT",
    role: "អភិបាលខេត្ត",
    number_phone: '09999999999',
    organization: 'ខេត្តព្រៃវែង'
  },
  {
    id: 2,
    name: "Jordan Stevenson",
    avatar: "https://t.ly/pl3VT",
    role: "អភិបាលខេត្ត",
    number_phone: '09999999999',
    organization: 'ខេត្តព្រៃវែង'
  },
  {
    id: 3,
    name: "Jordan Stevenson",
    avatar: "https://t.ly/pl3VT",
    role: "អភិបាលខេត្ត",
    number_phone: '09999999999',
    organization: 'ខេត្តព្រៃវែង'
  },
]);

const options_reciever = ref([
  {
    id: 1,
    name: "Jordan Stevenson",
    avatar: "https://t.ly/pl3VT",
    role: "អភិបាលខេត្ត",
    number_phone: '09999999999',
    organization: 'ខេត្តព្រៃវែង'
  },
  {
    id: 2,
    name: "Jordan Stevenson",
    avatar: "https://t.ly/pl3VT",
    role: "អភិបាលខេត្ត",
    number_phone: '09999999999',
    organization: 'ខេត្តព្រៃវែង'
  },
  {
    id: 3,
    name: "Jordan Stevenson",
    avatar: "https://t.ly/pl3VT",
    role: "អភិបាលខេត្ត",
    number_phone: '09999999999',
    organization: 'ខេត្តព្រៃវែង'
  },
]);


// functions 
const selectReciever = (id) => {
  let reciever = options_reciever.value.find((e) => e.id == id);
  selected_reciever.value = reciever
}

const selectEmployee = (id) => {
  console.log('sdkjfak');
  console.log(id);
  let employee = options_employee.value.find((e) => e.id == id);
  selected_employee.value = employee
}


// send function
const sendToRequest = () => {
  // api send to request
  //  if success return status 

  status.value = 1; //inprogress

  //   settime out 4s to sending success
  setTimeout(() => {
    status.value = 2;
  }, 4000); // Change value after 3 seconds

  setTimeout(() => {
    status.value = 3;
  }, 4000); // Change value after 3 seconds
}

// previewDocRequest
const previewDocRequest = async () => {
  // Load the image from assets
  const imageUrl = new URL('/assets/images/pdf/doc1.png', import.meta.url).href;

  // Fetch the image and convert it to base64
  const response = await fetch(imageUrl);
  const blob = await response.blob();
  const reader = new FileReader();

  reader.readAsDataURL(blob);
  reader.onloadend = () => {
    const base64Image = reader.result;

    // Define the PDF document
    const docDefinition = {
      pageSize: 'A4',
      pageMargins: [0, 0, 0, 0], // Set page margins to 0 to cover the full page with images
      content: [
        {
          image: base64Image,
          width: 595, // A4 width in points (1 inch = 72 points)
          height: 842, // A4 height in points
          fit: [595, 842], // Ensure the image covers the full A4 page
        }
      ],
    };

    // Generate and download the PDF
    pdfMake.createPdf(docDefinition).open();
  };

  //   $pdfMake.createPdf(docDefinition).open(); 
}

// cancel Action
const cancelAction = () => {
  router.push("/request_leave");
};

// the finish update insert form
const finishAllOrganization = () => {
  // api insert and update
};
</script>

<style scoped>
.contentheader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.steps-content {
  border: 1px dashed #e9e9e9;
  border-radius: 6px;
  background-color: #fafafa;
  min-height: 200px;
  text-align: center;
}

.steps-action {
  display: flex;
  gap: 8px;
  /* Add space between buttons */
}

.custom-steps {
  padding-left: 10%;
  padding-right: 10%;
}

:deep(.custom-steps .ant-steps-item-process .ant-steps-item-icon) {
  background-color: rgba(5, 32, 102, 1);
}

:deep(.custom-steps .ant-steps-item-subtitle) {
  display: block !important;
  margin-inline-start: 0px !important;
}

[data-theme="dark"] .steps-content {
  background-color: #2f2f2f;
  border: 1px dashed #404040;
}

.step-content {
  display: flex;
  align-items: center;
}

.step-text {
  margin-left: 8px;
}

.step-name {
  font-weight: bold;
}

.step-sub-name {
  font-size: 12px;
  color: #888;
}

.custom-select .ant-select-selector {
  height: 40px;
  /* Adjust height as needed */
}

.file-cards {
  display: flex;
  flex-wrap: wrap;
}

.card-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}
</style>
