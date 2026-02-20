<!-- components/Header.vue -->
<template>
  <a-layout-header class="layout-header" >
    <a-row justify="space-between" class="header-layout">
     <a-col :xs="3" :sm="3" class="toggleMenu">
      <MenuUnfoldOutlined :style="{ fontSize: '26px' }" @click="handleToggle" class="menu-toggle"/>
           
     </a-col  >
      <a-col :xs="7" :sm="7" :md="7" :lg="10" class="search-box-header">
        <a-input placeholder=" Search (Ctrl + /)" class="custom-input" :bordered="false"
          :style="{ width: '100%', height: '38px', textColors: 'red' }">
          <template #prefix>
            <SearchOutlined /> 
          </template>
        </a-input>
      </a-col>
      <a-col :xs="21" :sm="14" :md="14" :lg="14" class="head-item-right">
    <a-space align="center" size="large">
      <!-- Language Dropdown -->
      <a-dropdown :trigger="['click']">
        <template #default>
          <IconsEnglish :style="{ fontSize: '26px', cursor: 'pointer', borderRadius: '100%'}" v-if="defaul_lang == 'en'"/>
          <a-avatar :style="{ width: '27px', height: '27px', cursor: 'pointer', marginBottom: '20px'}" src="/kh-circle.png" v-else/>

          

        </template>
        <template #overlay>
          <a-menu @click="languageChange">
            <a-menu-item key="en">English</a-menu-item>
            <a-menu-item key="kh">ខ្មែរ</a-menu-item>
            <!-- Add more languages as needed -->
          </a-menu>
        </template>
      </a-dropdown>

      <!-- Theme Toggle (Icon) -->
      <IconsMoonStar :style="{ fontSize: '26px', cursor: 'pointer' }"  />

      <!-- Appstore Icon (not a dropdown) -->
      <AppstoreAddOutlined :style="{ fontSize: '26px', transform: 'scaleX(-1)', cursor: 'pointer' }" />

      <!-- Notification Dropdown -->
      <a-dropdown :trigger="['click']">
        <template #default>
          <a-badge count="4" :offset="[-2, 5]">
            <IconsBell :style="{ fontSize: '26px', color: '#4b465c', cursor: 'pointer' }" />
          </a-badge>
        </template>
        <template #overlay>
          <a-menu>
            <a-menu-item key="1">Notification 1</a-menu-item>
            <a-menu-item key="2">Notification 2</a-menu-item>
            <a-menu-item key="3">Notification 3</a-menu-item>
            <!-- Add more notifications as needed -->
          </a-menu>
        </template>
      </a-dropdown>

      <!-- Profile Dropdown -->
      <a-dropdown :trigger="['click']" >
        <template #default>
          <a-avatar :style="{ width: '38px', height: '38px', cursor: 'pointer' }" src="/login.png" />
        </template>
        <template #overlay>
          <a-menu @click="handleOptionAcc">
            <a-menu-item key="account"><UserOutlined /> គណនី</a-menu-item>
            <a-menu-item key="logout"><LogoutOutlined /> ចាកចេញ</a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
    </a-space>
  </a-col>
    </a-row>
  </a-layout-header>
</template>

<script  setup>
import { AppstoreAddOutlined, SearchOutlined } from '@ant-design/icons-vue'
import {useToggleMenuStore} from "~/stores/toggleMenuStore";
const store = useToggleMenuStore();
const defaul_lang = ref('kh')

// toggle menu
const handleToggle = () =>{
  store.isToggle = !store.isToggle;
}

const languageChange = ({ key }) => {
  defaul_lang.value = key
};
const handleOptionAcc = ({ key }) => {
     switch (key) {
      case 'account':
        
        break;
      case 'logout':
        break;
      default:
        break;
     }
};
</script>

<style scoped lang="scss">
.menu-toggle{
  cursor: pointer;
}
.header-layout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.space-align-container {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
}

.space-align-block {
  margin: 8px 4px;
  border: 1px solid #40a9ff;
  padding: 4px;
  flex: none;
}

.space-align-block .mock-block {
  display: inline-block;
  padding: 32px 8px 16px;
  background: rgba(150, 150, 150, 0.2);
}

.head-item-right {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 20px;
  font-weight: 900;

}

a-avatar {
  border: 2px solid #fff;
}

a-menu-item:hover {
  background-color: #f5f5f5;
}
// layout
.layout-header{
margin: 20px 20px 20px 90px; 
padding: 10px; 
background: #fff; 
height: auto;
}
.toggleMenu{
  display: none;
}
.search-box-header{
  display: flex;
   align-items: center;
    font-size: 26px
}
.demo-dropdown-wrap :deep(.ant-dropdown-button) {
  margin-right: 10px;
  margin-bottom: 10px;
  padding: 30px;
}
@media (max-width: 992px) {
  .layout-header{
margin: 20px 20px 20px 30px; 
.toggleMenu{
  display: block;
}
}
}
@media (max-width: 630px) {

.search-box-header{
  display: none
}
}
</style>
