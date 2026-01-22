/**
 * router/index.ts
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'

// 1. REMOVE or Comment out this line (This was causing the issue by looking for a missing index.vue)
// import { routes } from 'vue-router/auto-routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  
  // 2. Manually define the routes here
  routes: [
    {
      path: '/',
      name: 'Home',
      // We point this to HomeSection just to stop the "No match found" error.
      // Since your App.vue doesn't use <router-view>, this won't change your visual layout,
      // but it fixes the console warning.
      component: () => import('@/pages/Home.vue'), 
    },
  ],
})

// Workaround for Vite issue (Keep this part)
router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})

export default router