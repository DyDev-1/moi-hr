<template>
  <a-layout-sider
    width="260px"
    :style="{
      position: 'fixed',
      left: 0,
      top: 0,
      bottom: 0,
      backgroundColor: '#fff',
    }"
  >
    <a-row class="sidebar-header">
      <div class="logo">
        <img src="@/assets/images/favicon.svg" alt="logo" />
        <img src="@/assets/images/logo.svg" alt="logo-text" />
      </div>
      <img src="@/assets/icons/circle-dot.svg" alt="circle-dot" />
      <MenuFoldOutlined
        v-show="store.isToggle"
        :style="{ fontSize: '26px' }" 
        @click="handleToggle"
        class="menu-toggle"
      />
      <a-divider :style="{ margin: 0 }" />
    </a-row>

    <a-menu
      mode="inline"
      theme="light"
      :selectedKeys="selectedKeys"
      :openKeys="openKeys"
      @openChange="onOpenChange"
      style="height: 100%; border-right: 0"
    >
      <a-menu-item-group key="group1" title="រចនាសម្ព័ន្ធ">
        <a-menu-item key="/organization" class="success_btn">
          <NuxtLink to="/organization" @click="closeSidebar">
            <a-space>
              <ApartmentOutlined
                style="transform: translateX(2%) rotate(180deg);"
              />
              <span>អង្គភាព</span>
            </a-space>
          </NuxtLink>
        </a-menu-item>
      </a-menu-item-group>
      <a-menu-item-group key="group2" title="ធនធានមនុស្ស">
        <a-sub-menu key="sub1">
          <template #title>
            <a-space>
              <SolutionOutlined />
              <span>គ្រប់គ្រង់បុគ្គលិក</span>
            </a-space>
          </template>
          <a-menu-item key="/employee">
            <NuxtLink to="/employee" @click="closeSidebar">
              បញ្ជីឈ្មោះបុគ្គលិក
            </NuxtLink>
          </a-menu-item>
        </a-sub-menu>
      </a-menu-item-group>
      <a-menu-item-group key="group3" title="ទំរងស្នើសុំ">
        <a-sub-menu key="sub2">
          <template #title>
            <a-space>
              <ReconciliationOutlined />
              <span>ស្នើសុំច្បាប់</span>
            </a-space>
          </template>
          <a-menu-item key="/request_leave">
            <NuxtLink to="/request_leave" @click="closeSidebar">
              បញ្ជីឈ្មោះបុគ្គលិកស្នើសុំច្បាប់
            </NuxtLink>
          </a-menu-item>
        </a-sub-menu>
      </a-menu-item-group>

      <a-menu-item-group key="group4" title="អំពីប្រព័ន្ធ">
        <a-menu-item key="/organization/user_org_role">
          <NuxtLink to="/organization/user_org_role" @click="closeSidebar">
            <a-space>
              <TeamOutlined />
              <span>កំណត់តួនាទីរបស់អង្គភាព</span>
            </a-space>
          </NuxtLink>
        </a-menu-item>
        <a-menu-item key="/organization/user_organization">
          <NuxtLink to="/organization/user_organization" @click="closeSidebar">
            <a-space>
              <UserOutlined />
              <span>ប្រធានអង្គភាព</span>
            </a-space>
          </NuxtLink>
        </a-menu-item>

        <a-sub-menu key="sub3">
          <template #title>
            <SettingOutlined />
            <span>គ្រប់គ្រងអ្នកប្រើប្រាស់</span>
          </template>
          <a-menu-item key="/users">
            <NuxtLink to="/users" @click="closeSidebar">
              អ្នកប្រើប្រាស់ប្រព័ន្ធ
            </NuxtLink>
          </a-menu-item>
          <a-menu-item key="/users/user_roles">
            <NuxtLink to="/users/user_roles" @click="closeSidebar">
              តួនាទីក្នុងប្រព័ន្ធ
            </NuxtLink>
          </a-menu-item>
        </a-sub-menu>
      </a-menu-item-group>
    </a-menu>
  </a-layout-sider>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { MenuFoldOutlined, ApartmentOutlined, SolutionOutlined, ReconciliationOutlined, TeamOutlined, UserOutlined, SettingOutlined } from '@ant-design/icons-vue';
import { useToggleMenuStore } from '~/stores/toggleMenuStore';

const store = useToggleMenuStore();
const route = useRoute();

const selectedKeys = ref([route.path]);
const openKeys = ref(getOpenKeys(route.path));

// Watch the route path and update selectedKeys and openKeys accordingly
watch(
  () => route.path,
  (newPath) => {
    selectedKeys.value = [newPath];
    openKeys.value = getOpenKeys(newPath);
  }
);

// Function to determine open keys based on the current path
function getOpenKeys(path) {
  const subMenuKeys = {
    '/employee': 'sub1',
    '/request_leave': 'sub2',
    '/organization/user_org_role': 'sub3',
    '/organization/user_organization': 'sub3',
    '/users': 'sub3',
    '/users/user_roles': 'sub3',
  };
  return subMenuKeys[path] ? [subMenuKeys[path]] : [];
}

// Handle menu open state changes
const onOpenChange = (keys) => {
  openKeys.value = keys;
};

const handleToggle = () => {
  store.isToggle = !store.isToggle;
};

const closeSidebar = () => {
  return new Promise((resolve) => {
    setTimeout(resolve, 500);
  }).then(() => {
    store.isToggle = false;
  });
};
</script>

<style scoped lang="scss">
div {
  font-family: 'Hanuman-Regular';
}
.sidebar-header {
  padding: 10px 17px;
  background: #fff;
  justify-content: space-between;
  align-items: center;
  .logo > img:first-child {
    width: 43.1px;
  }
}
</style>
