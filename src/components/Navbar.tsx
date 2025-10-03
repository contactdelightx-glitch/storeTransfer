import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Search, 
  Bell, 
  Settings, 
  Moon, 
  Sun, 
  User,
  Database,
  TrendingUp,
} from 'lucide-react';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">RetailFlow</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/data-ingestion"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/data-ingestion')
                  ? 'bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-200'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
              }`}
            >
              <Database className="w-4 h-4 inline mr-2" />
              Data Ingestion
            </Link>
            <Link
              to="/performance"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/performance')
                  ? 'bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-200'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
              }`}
            >
              Performance Hub
            </Link>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search... (⌘K)"
              className="pl-10 pr-4 py-2 w-64 text-sm bg-gray-100 dark:bg-gray-700 border-0 rounded-lg focus:ring-2 focus:ring-teal-500 dark:text-white dark:placeholder-gray-400"
            />
          </div>
          
          <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
            <Bell className="w-5 h-5" />
          </button>
          
          <button
            onClick={toggleTheme}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
            <Settings className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 pl-3 border-l border-gray-200 dark:border-gray-700">
            <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-medium text-gray-900 dark:text-white">Sarah Chen</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Allocator</div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;