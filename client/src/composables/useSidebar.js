import { ref, watch } from 'vue'

const STORAGE_KEY = 'sidebar-collapsed'

// Singleton state — shared across all components that import this composable
const isCollapsed = ref(localStorage.getItem(STORAGE_KEY) === 'true')

watch(isCollapsed, (val) => {
  localStorage.setItem(STORAGE_KEY, String(val))
})

export function useSidebar() {
  const toggle = () => {
    isCollapsed.value = !isCollapsed.value
  }

  return { isCollapsed, toggle }
}
