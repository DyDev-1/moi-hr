import { defineStore } from 'pinia'

export const useToggleMenuStore = defineStore('toggleMenu', {
  state: () => ({
    screenResponsive: window.innerWidth < 992,
    isToggle: false
  }),
  actions: {
    toggleMenu() {
      this.isToggle = !this.isToggle
    }
  }
})
