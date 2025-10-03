import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import Breadcrumbs from './Breadcrumbs';
import NotificationToasts from './NotificationToasts';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="flex flex-col">
        <Breadcrumbs />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
      <NotificationToasts />
    </div>
  );
};

export default Layout;