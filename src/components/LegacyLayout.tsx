// Shell for the old skills marketplace. Its translations, login state and
// menu load with this file, so the premium pages do not download them.
import { Outlet } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import '../i18n'
import { AuthProvider } from '../context/AuthContext'
import Navbar from './Navbar'

export default function LegacyLayout() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Outlet />
        </div>
      </AuthProvider>
    </HelmetProvider>
  )
}
