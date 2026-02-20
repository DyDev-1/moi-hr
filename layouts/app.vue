<template>
  <div>
    <a-layout has-sider style="min-height: 100vh">
      <!-- Regular Sidebar -->
      <Sidebar v-show="!store.screenResponsive" class="regular-sidebar" />

      <!-- Responsive Sidebar -->
      <div v-show="store.screenResponsive && store.isToggle" class="responsive-sidebar"
        :class="{ 'translate-up': !store.isToggle, 'translate-down': store.isToggle }">
        <Sidebar />
      </div>

      <!-- Main Layout -->
      <a-layout :style="{ marginLeft: store.screenResponsive ? '0' : '200px' }">
        <Header />
        <a-layout-content
          :style="{
            borderRadius: '6px',
            margin: store.screenResponsive ? '0px 30px 20px 30px' : '0px 30px 20px 90px',
            overflow: 'initial'
          }"
        >
          <div :style="{ borderRadius: '6px', minHeight: '280px' }">
            <slot />
          </div>
        </a-layout-content>
        <a-layout-footer :style="{ margin: store.isToggle ? '20px' : '20px 20px 20px 70px' }">
          <Footer />
        </a-layout-footer>
      </a-layout>

      <!-- Overlay Background -->
      <div v-show="store.isToggle" class="overlay"></div>
    </a-layout>
  </div>
</template>


  <script setup>
  import { onMounted, onUnmounted, watch } from 'vue';
  import Sidebar from '@/components/Sidebar/index.vue';
  import Header from '@/components/Header/index.vue';
  import Footer from '@/components/Footer/index.vue';
  import { useToggleMenuStore } from '~/stores/toggleMenuStore';

  const store = useToggleMenuStore();

  const handleResize = () => {
    store.screenResponsive = window.innerWidth < 992;
    if (window.innerWidth > 992) {
      store.isToggle = false;
    }
  };

  onMounted(() => {
    window.addEventListener('resize', handleResize);
    handleResize(); // Check initial window size
  });

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
  });

  // Watch for changes in window width
  watch(store.screenResponsive, (newWidth) => {
    store.screenResponsive = newWidth < 992;
    if (newWidth > 992) {
      store.isToggle = false;
    }
  });
  </script>
 <style scoped>
 #components-layout-demo-fixed-sider .logo {
   height: 32px;
   background: rgba(255, 255, 255, 0.2);
   margin: 16px;
 }
 
 .site-layout .site-layout-background {
   background: #fff;
 }
 
 [data-theme='dark'] .site-layout .site-layout-background {
   background: #141414;
 }
 
 .responsive-sidebar {
   transition: transform 0.5s ease;
   z-index: 100;
 }
 
 .translate-up {
   transform: translate(-200%);
 }
 
 .translate-down {
   transform: translate(0%);
 }
 
 .overlay {
   position: fixed;
   top: 0;
   left: 0;
   width: 100%;
   height: 100%;
   background: rgba(0, 0, 0, 0.5);
   z-index: 99; /* Make sure it's below the sidebar but above the rest of the content */
 }
 
 /* Add any other styles needed for the layout */
 </style>
 