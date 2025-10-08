import { defineStore } from "pinia";

export default defineStore("modal", {
  // const isOpen = ref(0)
  state: () => ({
    isOpen: false,
  }),
  getters: {
    hiddenClass(state) {
      return !state.isOpen ? "hidden" : ""
    }
  }
})
