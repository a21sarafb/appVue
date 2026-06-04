import type { Router } from 'vue-router'
import { authService } from '@/services/auth.service'

export function setupNavigationGuards(router: Router): void {
  // Global before guard
  router.beforeEach(async (to, _from, next) => {
    const requiresAuth = to.meta.requiresAuth
    const guestOnly = to.meta.guestOnly
    const isAuthenticated = authService.isAuthenticated()

    // Route requires authentication
    if (requiresAuth && !isAuthenticated) {
      next({ name: 'login', query: { redirect: to.fullPath } })
      return
    }

    // Route is guest-only (e.g. login page) but user is authenticated
    if (guestOnly && isAuthenticated) {
      next({ name: 'dashboard' })
      return
    }

    next()
  })

  // Global after hook for analytics / page titles
  router.afterEach((to) => {
    const breadcrumb = to.meta.breadcrumb
    if (breadcrumb) {
      document.title = `${breadcrumb} — TaskFlow`
    } else {
      document.title = 'TaskFlow — Project Management'
    }
  })
}
