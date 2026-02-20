<template>
  <div>
    <!-- Modal -->
    <div v-if="isOrganizationModal">
      <OrganizationChartModal
        :isVisible="isOrganizationModal"
        :type="type"
        :nodeData="org_chart"
        :formItems="editFormOrganizationChart"
        @close-modal="CloseOrganizationModal"
        @update:isVisible="isOrganizationModal = $event"
        @save="handleSave"
      />
    </div>

    <span class="contentheader">
      <h1>បង្កើតអង្គភាព</h1>
      <div class="steps-action">
        <a-button @click="cancelAction" class="cancel_btn">បោះបង់</a-button>
        <a-button v-if="current > 0" @click="prev" class="back_btn">ថយក្រោយ</a-button>
        <a-button v-if="current < steps.length - 1" @click="next"
        class="next_btn">បន្ទាប់</a-button
        >
        <a-button
        class="success_btn"
          v-if="current === steps.length - 1"
          type="primary"
          @click="finishAllOrganization"
          >រួចរាល់</a-button
        >
      </div>
    </span>
    <a-steps :current="current" :items="steps" class="custom-steps" />
    
    <a-divider />
    <a-card :style="{ width: '100%', borderRadius: '6px', padding: '10px' }">
      <template #title>
          <span class="card_title">{{ title_card }}</span>
        </template>
      <div class="steps-content">
       
        <template v-if="current === 0">
   
          <a-form
            ref="formRef"
            :model="org_information"
            name="dynamic_rule"
            layout="vertical"
            :rules="rules"
          >
            <a-row :gutter="24">
              <a-col :lg="12" :md="12" :sm="24" :xs="24">
                <a-form-item ref="name" name="name">
                  <template #label> ឈ្មោះអង្គភាព </template>
                  <a-input
                    v-model:value="org_information.name"
                    placeholder="សូមបំពេញនៅទីនេះ"
                  />
                </a-form-item>
              </a-col>
              <a-col :lg="12" :md="12" :sm="24" :xs="24">
                <a-form-item ref="unit_of_head" name="unit_of_head">
                  <template #label> ប្រធានអង្គភាព </template>
                  <a-select
                    v-model:value="org_information.unit_of_head"
                    placeholder="please select your zone"
                  >
                    <a-select-option value="shanghai">Zone one</a-select-option>
                    <a-select-option value="beijing">Zone two</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col :span="24">
                <a-form-item ref="desc" name="desc">
                  <template #label> ការពិពណ៌នា </template>
                  <a-textarea
                    v-model:value="org_information.desc"
                    placeholder="សូមបំពេញនៅទីនេះ"
                  />
                </a-form-item>
              </a-col>
            </a-row>
          </a-form>
        </template>

        <!-- Step 2 -->
        <template v-if="current === 1">
          <div @wheel="preventScroll" class="organizationChart overscroll">
            <OrganizationChart
              :zoom="true"
              :pan="true"
              :datasource="org_chart"
              @nodeClick="handleNodeClick"
              class="organizationChart"
            >
              <!-- Node template -->
              <template #default="{ nodeData }">
                <div
                  class="custom-node-class"
                  :class="{
                    'root-node': nodeData.isRoot,
                    node: !nodeData.isRoot,
                  }"
                >
                  <div class="node-actions">
                    <a-button
                      type="text"
                      primary
                      @click="openOptionsModal(nodeData)"
                    >
                      <MoreOutlined />
                    </a-button>
                  </div>
                  <div class="node-name">{{ nodeData.org_name }}</div>
                  <div
                    v-if="!nodeData.children || nodeData.children.length === 0"
                    class="add-button_under"
                  >
                    <a-button
                      shape="circle"
                      :icon="h(PlusOutlined)"
                      @click="createNode(nodeData)"
                    />
                  </div>
                  <div v-else class="add-button">
                    <a-button
                      shape="circle"
                      :icon="h(PlusOutlined)"
                      @click="createNode(nodeData)"
                    />
                  </div>
                </div>
              </template>
            </OrganizationChart>
          </div>

          <!-- Options Modal for edit/delete -->
          <a-modal
            v-model:open="showOptionsModal"
            title="មុខងារ"
            centered
            @cancel="closeOptionsModal"
          >
            <template #footer>
              <!-- Leave this empty to hide the default buttons -->
            </template>
            <a-row :gutter="[20, 20]">
              <a-col :span="24">
                <a-button
                  type="text"
                  @click="handleEditClick"
                  style="display: inline-flex; align-items: center"
                >
                  <template #icon>
                    <IconsEdit />
                  </template>
                  <span style="margin-left: 4px">កែប្រែ</span>
                </a-button>
              </a-col>
              <a-col :span="24">
                <a-popconfirm
                  placement="bottomRight"
                  title="តើអ្នកប្រាកដលុបអង្គភាពទេ?"
                  ok-text="យល់ព្រម"
                  cancel-text="ទេ"
                  @confirm="handleDeleteClick"
                >
                  <a-button
                    type="text"
                    style="display: inline-flex; align-items: center"
                  >
                    <template #icon>
                      <IconsDelete />
                    </template>
                    <span style="margin-left: 4px">លុប</span></a-button
                  >
                </a-popconfirm>
              </a-col>
            </a-row>
          </a-modal>
        </template>
      </div>
    </a-card>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import OrganizationChart from "vue3-organization-chart";
import OrganizationChartModal from "../components/OrganizationChartModal.vue";
import "vue3-organization-chart/dist/orgchart.css";
import { MoreOutlined, PlusOutlined } from "@ant-design/icons-vue";

definePageMeta({
  layout: "app",
});

// variables
const router = useRouter();
const type = ref(1);
const formRef = ref();
const current = ref(0);
const org_information = reactive({
  name: "",
  unit_of_head: "",
  desc: "",
});

const steps = [
  {
    title: "ព័ត៌មានអង្គភាព",
    subTitle: "ព័ត៌មានបឋមអំពីអង្គភាព",
  },
  {
    title: "រចនាសម្ព័ន្ធ​អង្គភាព​",
    subTitle: "រៀបចំរចនាសម្ព័ន្ធ",
  },
];

// step 2
const showOptionsModal = ref(false);
const isOrganizationModal = ref(false);
const editFormOrganizationChart = ref({ id: null, org_name: "" });
let editedNode = null;
let nodeToAdd = null;
const org_chart = ref({
  id: "1",
  org_name: "ក្រសួងមហាផ្ទៃ",
  isRoot: true,
  children: [],
});

// validation
const rules = {
  name: [
    {
      required: true,
      message: "សូមមេត្តាបំពេញឈ្មោះអង្គភាព",
      trigger: "change",
    },
  ],
  unit_of_head: [
    {
      required: true,
      message: "សូមមេត្តាជ្រើសរើសប្រធានអង្គភាព",
      trigger: "change",
    },
  ],
};

// functions
const next = () => {
  // check validation
  formRef.value
    .validate()
    .then(() => {
      if (current.value < steps.length - 1) {
        current.value++;
      }
    })
    .catch((error) => {
      console.log("error", error);
    });
};
const prev = () => {
  if (current.value > 0) {
    current.value--;
  }
};

// Chart Organization
const handleNodeClick = (node) => {
  nodeToAdd = node;
};

const openOptionsModal = (node) => {
  editedNode = node;
  showOptionsModal.value = true;
};

const closeOptionsModal = () => {
  showOptionsModal.value = false;
  editedNode = null;
};

const handleEditClick = () => {
  editFormOrganizationChart.value.org_name = editedNode.org_name;
  showOptionsModal.value = false;
  isOrganizationModal.value = true;
  type.value = '2';
};

const handleDeleteClick = () => {
  if (editedNode) {
    deleteNode(editedNode);
  }
  closeOptionsModal();
};

const CloseOrganizationModal = (value) => {
  isOrganizationModal.value = false;
  editedNode = null;
  editFormOrganizationChart.value.org_name = "";
};

const createNode = (parentNode) => {
  editedNode = parentNode;
  isOrganizationModal.value = true;
  type.value = '1';
};

const deleteNode = (node) => {
  const findAndRemove = (currentNode, targetNode) => {
    if (!currentNode || !currentNode.children) return false;
    console.log(currentNode.children);
    console.log(targetNode);
    const index = currentNode.children.findIndex(
      (child) => child.org_name === targetNode.org_name
    );
    if (index !== -1) {
      currentNode.children.splice(index, 1);
      return true;
    }
    return currentNode.children.some((child) =>
      findAndRemove(child, targetNode)
    );
  };
  findAndRemove(org_chart.value, node);
};

// title card step
const title_card = computed(()=>{
  if(current.value == 0){
    return 'ព័ត៌មានអង្គភាព';
  }
  else{
    return 'ការកសាងរចនាសម្ព័ន្ធ';
  }
})
// Prevent scroll
const preventScroll = (event) => {
  event.preventDefault();
};

const handleSave = (data) => {
  console.log(org_chart);
  console.log(data);
  if (type.value == '1') {
    // Insert node
    if (!nodeToAdd.children) {
      nodeToAdd.children = [];
    }
    nodeToAdd.children.push(data.newNode);
  } else if (type.value == '2') {
    // Update node
    editedNode.org_name = data.newNode.org_name;
  }
  isOrganizationModal.value = false;
  editedNode = null;
  nodeToAdd = null;
};

// cancel Action
const cancelAction = () => {
  router.push("/organization");
};

// the finish update insert form
const finishAllOrganization = () => {
  // api insert and update
  router.push('/organization')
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
  padding: 20px;
}

.steps-action {
  display: flex;
  gap: 8px; /* Add space between buttons */
}
.custom-steps {
   padding-left: 20%;
   padding-right: 20%;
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

/* Styles for the modal */
.modal {
  display: block;
  position: fixed;
  z-index: 1000;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  overflow: auto;
}

.modal-content {
  background-color: #fefefe;
  margin: 10% auto;
  padding: 20px;
  border: 1px solid #ccc;
  width: 60%;
  max-width: 500px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 5px;
}

.close-btn {
  color: #aaa;
  float: right;
  font-size: 28px;
  font-weight: bold;
  cursor: pointer;
}

.close-btn:hover,
.close-btn:focus {
  color: black;
  text-decoration: none;
  cursor: pointer;
}

.chartOrgchartContainer {
  width: 100% !important;
  min-height: 500px !important;
}

.custom-node-class::before {
  border: none;
}

.custom-node-class {
  background-color: #f0f0f0;
  border-radius: 5px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  width: 200px; /* Adjust width as needed */
  box-sizing: border-box; /* Include border in total width and height */
}

.node-actions {
  display: flex;
  justify-content: flex-end;
  width: 100%;
}

.add-button {
  margin-top: 10px;
  cursor: pointer;
  position: absolute;
  bottom: 35px;
  right: -40px;
}
.add-button_under {
  margin-top: 10px;
  cursor: pointer;
  position: absolute;
  bottom: -41px;
}

.edit-btn,
.delete-btn,
.add-btn {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 3px;
  cursor: pointer;
}

.edit-btn:hover,
.delete-btn:hover,
.add-btn:hover {
  background-color: #0056b3;
}
.organizationChart {
  overflow: auto;
}
/* chart Node */

:deep(.chartDownLine) {
  background: #aaa;
  margin-left: auto;
  margin-right: auto;
  height: 3rem;
  width: 0.125rem;
  float: none;
}

:deep(.chartLines) {
  height: 3rem;
  width: 0.125rem;
  border-radius: 1rem; /* Adjust this value for desired roundness */
}

:deep(.chartRightLine) {
  position: relative; /* Added for arrow positioning */
}

:deep(.chartRightLine)::after {
  content: "";
  position: absolute;
  right: -0.5rem;
  top: 41px;
  transform: translateX(2%) rotate(90deg);
  border-width: 0.5rem;
  border-style: solid;
  border-color: transparent transparent transparent #aaa;
}

:deep(.chartLines .chartRightLine) {
  border-right-color: #aaa;
  border-left-color: #aaa;
}

:deep(.chartLines .chartLeftLine) {
  border-right-color: #aaa;
  border-left-color: #aaa;
}

:deep(.chartLines .chartTopLine) {
  border-top-color: #aaa;
}
.organizationChart.overscroll {
  overflow: hidden !important;
}
:deep(.chartNode) {
  max-width: fit-content !important;
  border: none !important;
  margin: 8px !important;
}
.custom-node-class.root-node {
  border-left: 1px solid rgba(215, 134, 12, 1) !important;
  border-width: 10px !important;
}
.custom-node-class.node {
  border-left: 1px solid #0056b3 !important;
  border-width: 10px !important;
}
</style>
