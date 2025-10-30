import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Search, Menu, X, User, LogOut, Settings, Heart } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import Sidebar from './Sidebar'
import { useState } from 'react'

function Layout() {
  const { user, signOut, profile } = useAuth()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    setUserMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and mobile menu button */}
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              >
                {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <Link to="/" className="flex items-center ml-2 md:ml-0">
                <div className="text-2xl font-poppins font-bold text-purple-600">AIverse</div>
              </Link>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdnX3LsD5NU1_SMq79IRstx2XsZ-Dt76QlDi44R3OP98vDTwA/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors font-inter"
              >
                Submit Tool
              </a>
              
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors font-inter"
                  >
                    <User className="h-4 w-4" />
                    <span>{profile?.full_name || user.email?.split('@')[0] || 'User'}</span>
                  </button>
                  
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border">
                      <Link
                        to="/profile"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-inter"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Settings className="h-4 w-4 mr-2" />
                        Profile Settings
                      </Link>
                      <Link
                        to="/favorites"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-inter"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Heart className="h-4 w-4 mr-2" />
                        My Favorites
                      </Link>
                      <button
                        onClick={handleSignOut}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-inter"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors font-inter"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="btn-standard btn-blue text-sm"
                  >
                    Register
                  </Link>
                </div>
              )}
              
              <Link
                to="/subscribe"
                className="btn-standard btn-purple text-sm"
              >
                Subscribe
              </Link>
            </div>

            {/* Mobile menu for auth */}
            <div className="md:hidden">
              {user ? (
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                >
                  <User className="h-6 w-6" />
                </button>
              ) : (
                <Link
                  to="/login"
                  className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                >
                  <User className="h-6 w-6" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content */}
        <main className="flex-1 md:ml-64">
          <Outlet />
        </main>
      </div>

      {/* Mobile user menu overlay */}
      {userMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setUserMenuOpen(false)}>
          <div className="absolute top-16 right-4 w-48 bg-white rounded-md shadow-lg py-1 border">
            {user ? (
              <>
                <div className="px-4 py-2 border-b">
                  <p className="text-sm font-medium text-gray-900 font-poppins">{profile?.full_name || 'User'}</p>
                  <p className="text-xs text-gray-500 font-inter">{user.email}</p>
                </div>
                <Link
                  to="/profile"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-inter"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Profile Settings
                </Link>
                <Link
                  to="/favorites"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-inter"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Heart className="h-4 w-4 mr-2" />
                  My Favorites
                </Link>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdnX3LsD5NU1_SMq79IRstx2XsZ-Dt76QlDi44R3OP98vDTwA/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-inter"
                  onClick={() => setUserMenuOpen(false)}
                >
                  Submit Tool
                </a>
                <button
                  onClick={handleSignOut}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-inter"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-inter"
                  onClick={() => setUserMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-inter"
                  onClick={() => setUserMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Layout