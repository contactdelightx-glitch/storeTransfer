import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  const getBreadcrumbName = (segment: string) => {
    const names: { [key: string]: string } = {
      'allocation': 'First Allocation',
      'replenishment': 'Replenishment',
      'data-ingestion': 'Data Ingestion',
      'performance': 'Performance Hub',
      'scenarios': 'Scenarios',
      'new': 'New Scenario',
      'products': 'Product Selection',
      'stores': 'Store Selection',
      'simulation': 'Simulation',
      'approval': 'Approval',
      'detail': 'Details'
    };
    return names[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  if (pathSegments.length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-3">
      <nav className="flex items-center space-x-2 text-sm">
        <Link
          to="/"
          className="flex items-center text-gray-500 hover:text-teal-600 dark:text-gray-400 dark:hover:text-teal-400"
        >
          <Home className="w-4 h-4 mr-1" />
          Home
        </Link>
        
        {pathSegments.map((segment, index) => {
          const isLast = index === pathSegments.length - 1;
          const href = '/' + pathSegments.slice(0, index + 1).join('/');
          
          return (
            <React.Fragment key={segment}>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              {isLast ? (
                <span className="text-gray-900 dark:text-white font-medium">
                  {getBreadcrumbName(segment)}
                </span>
              ) : (
                <Link
                  to={href}
                  className="text-gray-500 hover:text-teal-600 dark:text-gray-400 dark:hover:text-teal-400"
                >
                  {getBreadcrumbName(segment)}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </div>
  );
};

export default Breadcrumbs;