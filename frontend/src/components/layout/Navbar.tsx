import { Link, useRouter } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'
import { User, LogOut, Menu, X, ChevronDown, Layers, FileText, Image, Database, Settings } from 'lucide-react'

export function Navbar() {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)
  
  const currentPath = router.state.location.pathname
  
  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/'
    return currentPath.startsWith(path)
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [userMenuRef])
  
  return (
    <nav className="bg-white border-b border-neutral-200 text-neutral-800 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link 
              to="/" 
              className="text-lg font-semibold flex items-center space-x-2 text-primary"
            >
              <span className="bg-primary-light text-primary rounded p-1 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2zm0 2v4h6V5H5zm8 0v4h6V5h-6zm-8 6v4h6v-4H5zm8 0v4h6v-4h-6zm-8 6v4h6v-4H5zm8 0v4h6v-4h-6z"/>
                </svg>
              </span>
              <span>Frappe CMS</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/') 
                ? 'text-primary bg-primary-light' 
                : 'text-neutral-600 hover:text-primary hover:bg-neutral-50'}`}
            >
              <Layers size={16} className="mr-1.5" strokeWidth={2.5} />
              Dashboard
            </Link>
            <Link 
              to="/content-types" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/content-types') 
                ? 'text-primary bg-primary-light' 
                : 'text-neutral-600 hover:text-primary hover:bg-neutral-50'}`}
            >
              <Database size={16} className="mr-1.5" strokeWidth={2.5} />
              Content Types
            </Link>
            <Link 
              to="/content" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/content') 
                ? 'text-primary bg-primary-light' 
                : 'text-neutral-600 hover:text-primary hover:bg-neutral-50'}`}
            >
              <FileText size={16} className="mr-1.5" strokeWidth={2.5} />
              Content
            </Link>
            <Link 
              to="/media" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/media') 
                ? 'text-primary bg-primary-light' 
                : 'text-neutral-600 hover:text-primary hover:bg-neutral-50'}`}
            >
              <Image size={16} className="mr-1.5" strokeWidth={2.5} />
              Media
            </Link>
            <Link 
              to="/settings" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/settings') 
                ? 'text-primary bg-primary-light' 
                : 'text-neutral-600 hover:text-primary hover:bg-neutral-50'}`}
            >
              <Settings size={16} className="mr-1.5" strokeWidth={2.5} />
              Settings
            </Link>
          </div>
          
          {/* User Profile */}
          <div className="flex items-center">
            <div className="relative" ref={userMenuRef}>
              <button 
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center space-x-2 hover:bg-neutral-100 px-3 py-2 rounded-md transition-colors focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <div className="bg-primary-light text-primary p-1 rounded-full">
                  <User size={16} />
                </div>
                <span className="text-sm font-medium hidden md:inline">Admin</span>
                <ChevronDown size={14} className="hidden md:inline" />
              </button>
              
              {/* User Dropdown */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-md py-1 z-10 border border-neutral-200 overflow-hidden">
                  <Link 
                    to="/settings" 
                    className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    Profile Settings
                  </Link>
                  <div className="border-t border-neutral-200"></div>
                  <button 
                    className="block w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                    onClick={() => {
                      document.cookie = "user_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                      window.location.href = "/login";
                    }}
                  >
                    <div className="flex items-center space-x-2">
                      <LogOut size={14} />
                      <span>Logout</span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 rounded-md text-neutral-600 hover:bg-neutral-100 focus:outline-none focus:ring-1 focus:ring-primary"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200 shadow-sm">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link 
              to="/" 
              className={`block px-3 py-2.5 rounded-md text-sm ${isActive('/') 
                ? 'text-primary bg-primary-light font-medium' 
                : 'text-neutral-600 hover:bg-neutral-50 hover:text-primary'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="flex items-center">
                <Layers size={16} className="mr-3" />
                Dashboard
              </div>
            </Link>
            <Link 
              to="/content-types" 
              className={`block px-3 py-2.5 rounded-md text-sm ${isActive('/content-types') 
                ? 'text-primary bg-primary-light font-medium' 
                : 'text-neutral-600 hover:bg-neutral-50 hover:text-primary'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="flex items-center">
                <Database size={16} className="mr-3" />
                Content Types
              </div>
            </Link>
            <Link 
              to="/content" 
              className={`block px-3 py-2.5 rounded-md text-sm ${isActive('/content') 
                ? 'text-primary bg-primary-light font-medium' 
                : 'text-neutral-600 hover:bg-neutral-50 hover:text-primary'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="flex items-center">
                <FileText size={16} className="mr-3" />
                Content
              </div>
            </Link>
            <Link 
              to="/media" 
              className={`block px-3 py-2.5 rounded-md text-sm ${isActive('/media') 
                ? 'text-primary bg-primary-light font-medium' 
                : 'text-neutral-600 hover:bg-neutral-50 hover:text-primary'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="flex items-center">
                <Image size={16} className="mr-3" />
                Media
              </div>
            </Link>
            <Link 
              to="/settings" 
              className={`block px-3 py-2.5 rounded-md text-sm ${isActive('/settings') 
                ? 'text-primary bg-primary-light font-medium' 
                : 'text-neutral-600 hover:bg-neutral-50 hover:text-primary'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="flex items-center">
                <Settings size={16} className="mr-3" />
                Settings
              </div>
            </Link>
            
            <div className="border-t border-neutral-200 mt-2 pt-2">
              <button
                className="flex w-full items-center px-3 py-2.5 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-primary rounded-md"
                onClick={() => {
                  document.cookie = "user_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                  window.location.href = "/login";
                }}
              >
                <LogOut size={16} className="mr-3" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
