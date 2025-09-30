import {
  createRoute,
  createRootRouteWithContext,
  Outlet,
} from '@tanstack/react-router'
import { QueryClient } from '@tanstack/react-query'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import { Navbar } from './components/layout/Navbar'
import { DashboardPage } from './pages/dashboard/DashboardPage'
import { ContentTypeListPage } from './pages/content-types/ContentTypeListPage'
import { ContentTypeFormPage } from './pages/content-types/ContentTypeFormPage'
import { ContentEntryListPage } from './pages/content/ContentEntryListPage'
import { ContentEntryFormPage } from './pages/content/ContentEntryFormPage'
import { MediaLibraryPage } from './pages/media/MediaLibraryPage'
import { ApiDocumentationPage } from './pages/api/ApiDocumentationPage'
import { SettingsIndexPage } from './pages/settings/SettingsIndexPage'
import { RolesListPage } from './pages/rbac/RolesListPage'
import { RoleFormPage } from './pages/rbac/RoleFormPage'
import { LocalizationSettingsPage } from './pages/localization/LocalizationSettingsPage'

// Root route with authentication check
export const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: async ({ location }) => {
    const cookies = new URLSearchParams(document.cookie.split("; ").join("&"))
    let _sessionUser = cookies.get("user_id")
    if (_sessionUser === "Guest" || !_sessionUser) {
      window.location.href = "/login?redirect-to=" + location.pathname
    }
  },
  component: () => (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <TanStackRouterDevtools />
    </>
  ),
})

// Dashboard route
export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => <DashboardPage />,
})

// Content Types routes
export const contentTypesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'content-types',
  component: () => <Outlet />,
})

export const contentTypesIndexRoute = createRoute({
  getParentRoute: () => contentTypesRoute,
  path: '/',
  component: () => <ContentTypeListPage />,
})

export const contentTypeDetailRoute = createRoute({
  getParentRoute: () => contentTypesRoute,
  path: '$contentTypeId',
  component: () => <ContentTypeFormPage />,
})

// Content Manager routes
export const contentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'content',
  component: () => <Outlet />,
})

export const contentIndexRoute = createRoute({
  getParentRoute: () => contentRoute,
  path: '/',
  component: function ContentList() {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6">Content Manager</h1>
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">No content types available. Create a content type first.</p>
        </div>
      </div>
    )
  },
})

export const contentTypeEntriesRoute = createRoute({
  getParentRoute: () => contentRoute,
  path: '$contentTypeId',
  component: () => <Outlet />,
})

export const contentTypeEntriesIndexRoute = createRoute({
  getParentRoute: () => contentTypeEntriesRoute,
  path: '/',
  component: () => <ContentEntryListPage />,
})

export const contentEntryDetailRoute = createRoute({
  getParentRoute: () => contentTypeEntriesRoute,
  path: '$entryId',
  component: () => <ContentEntryFormPage />,
})

// Media Library routes
export const mediaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'media',
  component: () => <MediaLibraryPage />,
})

// API Documentation routes
export const apiRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'api',
  component: () => <ApiDocumentationPage />,
})

// Settings routes
export const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'settings',
  component: () => <Outlet />,
})

// Settings index page
export const settingsIndexRoute = createRoute({
  getParentRoute: () => settingsRoute,
  path: '/',
  component: () => <SettingsIndexPage />,
})

// Roles routes
export const rolesRoute = createRoute({
  getParentRoute: () => settingsRoute,
  path: 'roles',
  component: () => <Outlet />,
})

export const rolesIndexRoute = createRoute({
  getParentRoute: () => rolesRoute,
  path: '/',
  component: () => <RolesListPage />,
})

export const roleDetailRoute = createRoute({
  getParentRoute: () => rolesRoute,
  path: '$roleId',
  component: () => <RoleFormPage />,
})

// Localization routes
export const localizationRoute = createRoute({
  getParentRoute: () => settingsRoute,
  path: 'localization',
  component: () => <LocalizationSettingsPage />,
})

// Export the route tree
export const routeTree = rootRoute.addChildren([
  indexRoute,
  contentTypesRoute.addChildren([
    contentTypesIndexRoute,
    contentTypeDetailRoute,
  ]),
  contentRoute.addChildren([
    contentIndexRoute,
    contentTypeEntriesRoute.addChildren([
      contentTypeEntriesIndexRoute,
      contentEntryDetailRoute,
    ]),
  ]),
  mediaRoute,
  apiRoute,
  settingsRoute.addChildren([
    settingsIndexRoute,
    rolesRoute.addChildren([
      rolesIndexRoute,
      roleDetailRoute,
    ]),
    localizationRoute,
  ]),
])
