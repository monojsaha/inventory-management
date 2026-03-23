---
description: Redesign a Vue 3 app into a modern SaaS-style interface with vertical sidebar navigation
---

Redesign this Vue 3 application's UI into a polished, modern SaaS-style interface. Replace any existing top navigation bar with a vertical sidebar on the left. Follow every step below in order.

---

## Phase 1 — Explore the current structure

Before touching any file, use the **Explore subagent** to understand:

1. Read `client/src/App.vue` — identify the current layout structure, navigation component, router-view placement, and any global styles or CSS variables
2. Read `client/src/main.js` — identify all registered routes and their component mappings
3. Scan `client/src/views/` — list every view, note its route path and what nav label it maps to
4. Scan `client/src/components/` — identify any existing nav/header/sidebar components
5. Note the current color palette, font sizes, and spacing units in use

Capture: route list with paths + labels + icon hints, current layout wrapper structure, and any existing CSS custom properties.

---

## Phase 2 — Design system tokens

Define these CSS custom properties in `client/src/App.vue` (or a `:root` block at the top of the global style section). Replace or extend any existing variables — do not duplicate them.

```css
:root {
  /* Sidebar */
  --sidebar-width: 224px;
  --sidebar-collapsed-width: 56px;
  --sidebar-bg: #0f172a;
  --sidebar-border: #1e293b;
  --sidebar-text: #94a3b8;
  --sidebar-text-active: #f8fafc;
  --sidebar-icon: #475569;
  --sidebar-icon-active: #f8fafc;
  --sidebar-item-hover-bg: #1e293b;
  --sidebar-item-active-bg: #1e293b;
  --sidebar-item-active-border: #3b82f6;

  /* Surface */
  --bg-base: #0f172a;
  --bg-surface: #1e293b;
  --bg-elevated: #263348;
  --border-default: #1e293b;
  --border-subtle: #334155;

  /* Typography */
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --text-muted: #475569;
  --text-xs: 0.75rem;
  --text-sm: 0.8125rem;
  --text-base: 0.875rem;

  /* Accent */
  --accent: #3b82f6;
  --accent-hover: #2563eb;
  --success: #22c55e;
  --warning: #f59e0b;
  --danger: #ef4444;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
}
```

---

## Phase 3 — Build the AppSidebar component

**MANDATORY: delegate to the vue-expert subagent** to create `client/src/components/AppSidebar.vue`.

Provide vue-expert with this full specification:

### AppSidebar.vue specification

**Props:** none
**Emits:** none
**Uses:** `useRoute` from vue-router, `useI18n` composable if present (for nav labels), `useAuth` if present (for user avatar/name at bottom)

**Structure:**
```
sidebar (nav element, fixed left, full height)
├── sidebar-header  (logo / app name at top, ~56px tall)
├── sidebar-nav     (flex-col, flex-grow, overflow-y auto)
│   ├── nav-section (optional group label, e.g. "MAIN")
│   │   └── nav-item × N  (icon + label, router-link)
│   └── nav-section (optional group label, e.g. "REPORTS")
│       └── nav-item × N
└── sidebar-footer  (user avatar + name + role, ~64px tall)
```

**Nav item behavior:**
- Uses `router-link` with `exact-active-class="is-active"` (or `useRoute` to compare `route.path`)
- Active item: left border accent (`--sidebar-item-active-border`), background `--sidebar-item-active-bg`, text `--sidebar-text-active`
- Hover: background `--sidebar-item-hover-bg`
- Layout: `display:flex; align-items:center; gap:10px; padding: 9px 16px; border-radius: 6px; font-size: var(--text-sm);`
- Icon: 18×18 SVG (inline), color inherits from item state

**Icons to use** (inline SVG, stroke-based, strokeWidth 1.5):
- Dashboard → grid/squares icon
- Inventory → cube/box icon
- Orders → clipboard/list icon
- Demand → chart/trending-up icon
- Spending → credit-card/dollar icon
- Reports → bar-chart icon
- Backlog → clock/alert icon
- (adapt to whatever routes actually exist in this app)

**Header:** Show app name "Inventory" in white, small subtitle "Management" in muted color, separated by a thin divider below.

**Footer:** Show user initials in a small avatar circle (bg: `--accent`), name and job title in two lines. Use `useAuth` composable if available, otherwise hardcode "Admin User".

**Styles:** scoped CSS, use the CSS variables from Phase 2. No Tailwind. No external icon libraries — inline SVG only.

---

## Phase 4 — Restructure App.vue layout

**MANDATORY: delegate to vue-expert subagent** to rewrite the layout shell in `client/src/App.vue`.

Provide vue-expert with this specification:

### App.vue layout specification

**Remove:** the existing top navigation bar component and its import.
**Add:** `<AppSidebar />` imported from `./components/AppSidebar.vue`.

**New template structure:**
```html
<div class="app-shell">
  <AppSidebar />
  <div class="app-main">
    <header class="app-topbar">
      <!-- page title (slot or dynamic from route meta) -->
      <!-- right side: filter bar if present, profile menu if present -->
    </header>
    <main class="app-content">
      <router-view />
    </main>
  </div>
</div>
```

**Layout CSS (non-scoped or :global):**
```css
.app-shell {
  display: flex;
  min-height: 100vh;
  background: var(--bg-base);
}

.app-sidebar {  /* on the AppSidebar root element */
  width: var(--sidebar-width);
  flex-shrink: 0;
  position: fixed;
  top: 0; left: 0; bottom: 0;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--sidebar-border);
  display: flex;
  flex-direction: column;
  z-index: 100;
}

.app-main {
  flex: 1;
  margin-left: var(--sidebar-width);
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow: hidden;
}

.app-topbar {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-6);
  background: var(--bg-base);
  border-bottom: 1px solid var(--border-default);
  position: sticky;
  top: 0;
  z-index: 50;
}

.app-content {
  flex: 1;
  padding: var(--space-6);
  overflow-y: auto;
}
```

**Page title in topbar:** Read the current route name from `useRoute().name` and display it as the topbar heading (e.g. "Dashboard", "Inventory"). Style: `font-size: 1rem; font-weight: 600; color: var(--text-primary)`.

**Preserve:** any existing modal rendering logic (`v-if` modals at root level), global state composable imports, and `<style>` blocks that define global resets or base body styles.

**Remove:** any `.navbar`, `.top-nav`, `.nav-header` CSS that only applied to the old top bar.

---

## Phase 5 — Polish view padding

**MANDATORY: delegate to vue-expert subagent** to audit each view in `client/src/views/`.

For each view file:
1. Remove any top padding or margin that was compensating for a top nav bar (typically `padding-top: 60px` or `margin-top: 64px` on the root element)
2. Ensure the view's root element uses `padding: 0` (padding is now handled by `.app-content`)
3. Replace any hardcoded color values that conflict with the new design system variables — use the CSS variables from Phase 2 where possible
4. Do NOT change any business logic, data fetching, computed properties, or filter functionality

---

## Phase 6 — Verify

After all changes are applied:

1. Check that `client/src/components/AppSidebar.vue` exists and has no import errors
2. Check that `App.vue` imports and uses `AppSidebar`
3. Confirm the old top nav component is no longer imported or rendered in `App.vue`
4. Confirm `router-view` is still present inside `.app-content`
5. Confirm all original routes still exist in `main.js` — this skill must not change routing

Report a brief summary: files changed, any issues found, and what the user should see when they reload `http://localhost:3000`.

---

## Constraints

- **Never** modify backend files (`server/`)
- **Never** modify `client/src/api.js`, composables, or any data logic
- **Never** change route definitions in `main.js`
- **Never** add new npm dependencies — inline SVG only for icons, plain CSS for styling
- **Always** delegate `.vue` file creation/modification to the **vue-expert subagent**
- Preserve all existing functionality: filters, modals, i18n, auth
