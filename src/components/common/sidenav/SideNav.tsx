import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiHome, FiBox, FiSettings, FiLogOut } from 'react-icons/fi';
import { FaStore } from 'react-icons/fa6';

export function SideNav() {
  const [isOpen, setIsOpen] = useState(true);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <FiHome className="text-xl" /> },
    { path: '/productos', label: 'Productos', icon: <FiBox className="text-xl" /> },
    { path: '/locales', label: 'Locales', icon: <FaStore className="text-xl" /> },
  ];

  const toggleSideNav = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Button para abrir/cerrar en móvil */}
      <button
        onClick={toggleSideNav}
        className="fixed top-4 left-4 z-50 md:hidden bg-white p-2 rounded-lg shadow-lg"
      >
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Overlay en móvil */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SideNav */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-gray-900 text-white transition-all duration-300 z-40 ${
          isOpen ? 'w-64' : 'w-20'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-center h-20 border-b border-gray-800">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-xl font-bold">SM</span>
          </div>
          {isOpen && <span className="ml-3 font-bold text-lg hidden sm:inline">StoreManager</span>}
        </div>

        {/* Navigation Items */}
        <nav className="pt-8 px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg transition-colors mb-4 ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              {item.icon}
              {isOpen && <span className="font-medium">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout - Bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <button
            className="flex items-center gap-4 px-4 py-3 w-full rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <FiLogOut className="text-xl" />
            {isOpen && <span className="font-medium">Salir</span>}
          </button>
        </div>
      </aside>

      {/* Spacer para desktop */}
      <div className={`hidden md:block transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`} />
    </>
  );
}
