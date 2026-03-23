<template>
  <nav class="app-sidebar" :class="{ 'is-collapsed': isCollapsed }">

    <!-- Header: logo + toggle button -->
    <div class="sidebar-header">
      <div class="sidebar-logo" v-show="!isCollapsed">
        <span class="logo-primary">{{ t('nav.companyName') }}</span>
        <span class="logo-sub">{{ t('nav.subtitle') }}</span>
      </div>
      <button class="sidebar-toggle" @click="toggle" :title="isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <!-- Chevron left when expanded, chevron right when collapsed -->
          <polyline v-if="!isCollapsed" points="15 18 9 12 15 6"/>
          <polyline v-else points="9 18 15 12 9 6"/>
        </svg>
      </button>
    </div>

    <!-- Navigation -->
    <div class="sidebar-nav">
      <router-link to="/" class="nav-item" :class="{ 'is-active': route.path === '/' }" :title="isCollapsed ? t('nav.overview') : ''">
        <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="7" height="7"/>
          <rect x="14" y="3" width="7" height="7"/>
          <rect x="14" y="14" width="7" height="7"/>
          <rect x="3" y="14" width="7" height="7"/>
        </svg>
        <span class="nav-label">{{ t('nav.overview') }}</span>
      </router-link>

      <router-link to="/inventory" class="nav-item" :class="{ 'is-active': route.path.startsWith('/inventory') }" :title="isCollapsed ? t('nav.inventory') : ''">
        <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
          <line x1="12" y1="22.08" x2="12" y2="12"/>
        </svg>
        <span class="nav-label">{{ t('nav.inventory') }}</span>
      </router-link>

      <router-link to="/orders" class="nav-item" :class="{ 'is-active': route.path.startsWith('/orders') }" :title="isCollapsed ? t('nav.orders') : ''">
        <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
          <line x1="9" y1="12" x2="15" y2="12"/>
          <line x1="9" y1="16" x2="13" y2="16"/>
        </svg>
        <span class="nav-label">{{ t('nav.orders') }}</span>
      </router-link>

      <router-link to="/spending" class="nav-item" :class="{ 'is-active': route.path.startsWith('/spending') }" :title="isCollapsed ? t('nav.finance') : ''">
        <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
          <line x1="1" y1="10" x2="23" y2="10"/>
        </svg>
        <span class="nav-label">{{ t('nav.finance') }}</span>
      </router-link>

      <router-link to="/demand" class="nav-item" :class="{ 'is-active': route.path.startsWith('/demand') }" :title="isCollapsed ? t('nav.demandForecast') : ''">
        <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
          <polyline points="17 6 23 6 23 12"/>
        </svg>
        <span class="nav-label">{{ t('nav.demandForecast') }}</span>
      </router-link>

      <router-link to="/reports" class="nav-item" :class="{ 'is-active': route.path.startsWith('/reports') }" :title="isCollapsed ? 'Reports' : ''">
        <svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="20" x2="18" y2="10"/>
          <line x1="12" y1="20" x2="12" y2="4"/>
          <line x1="6" y1="20" x2="6" y2="14"/>
        </svg>
        <span class="nav-label">Reports</span>
      </router-link>
    </div>

    <!-- Footer: avatar + user info -->
    <div class="sidebar-footer">
      <div class="user-avatar" :title="isCollapsed ? currentUser.name : ''">{{ getInitials(currentUser.name) }}</div>
      <div class="user-info" v-show="!isCollapsed">
        <div class="user-name">{{ currentUser.name }}</div>
        <div class="user-role">{{ currentUser.jobTitle }}</div>
      </div>
    </div>

  </nav>
</template>

<script>
import { useRoute } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import { useI18n } from '../composables/useI18n'
import { useSidebar } from '../composables/useSidebar'

export default {
  name: 'AppSidebar',
  setup() {
    const route = useRoute()
    const { currentUser, getInitials } = useAuth()
    const { t } = useI18n()
    const { isCollapsed, toggle } = useSidebar()

    return {
      route,
      currentUser,
      getInitials,
      t,
      isCollapsed,
      toggle
    }
  }
}
</script>

<style scoped>
/* ── Base sidebar ── */
.app-sidebar {
  width: var(--sidebar-width, 220px);
  flex-shrink: 0;
  background: var(--sidebar-bg, #0f172a);
  border-right: 1px solid var(--sidebar-border, #1e293b);
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  overflow: hidden;
  transition: width 0.2s ease;
}

/* ── Collapsed state ── */
.app-sidebar.is-collapsed {
  width: 56px;
}

/* ── Header ── */
.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 12px;
  border-bottom: 1px solid var(--sidebar-border, #1e293b);
  flex-shrink: 0;
  min-height: 56px;
}

.is-collapsed .sidebar-header {
  justify-content: center;
  padding: 16px 8px;
}

.sidebar-logo {
  overflow: hidden;
  flex: 1;
  margin-right: 8px;
}

.logo-primary {
  display: block;
  font-size: 0.9375rem;
  font-weight: 700;
  color: #f8fafc;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.logo-sub {
  display: block;
  font-size: 0.6875rem;
  color: #475569;
  margin-top: 3px;
  white-space: nowrap;
}

/* ── Toggle button ── */
.sidebar-toggle {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid #1e293b;
  border-radius: 5px;
  color: #475569;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  padding: 0;
}

.sidebar-toggle:hover {
  background: #1e293b;
  color: #94a3b8;
  border-color: #334155;
}

/* ── Nav ── */
.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar-nav::-webkit-scrollbar { width: 0; }

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 6px;
  color: var(--sidebar-text, #94a3b8);
  text-decoration: none;
  font-size: 0.8125rem;
  font-weight: 500;
  border-left: 2px solid transparent;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  white-space: nowrap;
  overflow: hidden;
}

/* Collapsed: center icons */
.is-collapsed .nav-item {
  padding: 9px 0;
  justify-content: center;
  border-left-color: transparent;
  border-left-width: 0;
  border-radius: 8px;
}

.is-collapsed .nav-item.is-active {
  background: var(--sidebar-item-active-bg, #1e293b);
}

.nav-item:hover {
  background: var(--sidebar-item-hover-bg, #1e293b);
  color: #cbd5e1;
}

.nav-item.is-active {
  background: var(--sidebar-item-active-bg, #1e293b);
  color: var(--sidebar-text-active, #f8fafc);
  border-left-color: var(--sidebar-item-active-border, #3b82f6);
}

.nav-icon {
  flex-shrink: 0;
  opacity: 0.6;
  transition: opacity 0.15s ease;
}

.nav-item.is-active .nav-icon,
.nav-item:hover .nav-icon {
  opacity: 1;
}

.nav-label {
  overflow: hidden;
  text-overflow: ellipsis;
  transition: opacity 0.15s ease, max-width 0.2s ease;
  max-width: 160px;
}

.is-collapsed .nav-label {
  max-width: 0;
  opacity: 0;
  pointer-events: none;
}

/* ── Footer ── */
.sidebar-footer {
  padding: 14px 16px;
  border-top: 1px solid var(--sidebar-border, #1e293b);
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.is-collapsed .sidebar-footer {
  justify-content: center;
  padding: 14px 8px;
}

.user-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--accent, #3b82f6);
  color: #fff;
  font-size: 0.6875rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: default;
}

.user-info {
  overflow: hidden;
  flex: 1;
}

.user-name {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #e2e8f0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-role {
  font-size: 0.6875rem;
  color: #475569;
  margin-top: 1px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
