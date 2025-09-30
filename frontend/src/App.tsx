import { FrappeProvider } from 'frappe-react-sdk'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './routes'

// Create a client
const queryClient = new QueryClient()

// Create a router instance
const router = createRouter({ 
  routeTree, 
  context: {
    queryClient,
  }
  // Since we're using Frappe backend, we need to use hash routing
  // for compatibility with the Frappe routing system
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <FrappeProvider>
        <div className="min-h-screen bg-neutral-50 w-full">
          <RouterProvider router={router} />
        </div>
      </FrappeProvider>
    </QueryClientProvider>
  )
}

export default App
