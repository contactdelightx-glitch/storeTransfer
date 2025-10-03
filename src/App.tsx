import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider } from './contexts/NotificationContext';
import ModuleSelection from './pages/ModuleSelection';
import AllocationModule from './modules/allocation/AllocationModule';
import ReplenishmentModule from './modules/replenishment/ReplenishmentModule';
import DataIngestionCenter from './pages/DataIngestionCenter';
import PerformanceHub from './pages/PerformanceHub';
import Layout from './components/Layout';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Routes>
              <Route
                path="/"
                element={
                  <Layout>
                    <ModuleSelection />
                  </Layout>
                }
              />
              <Route
                path="/allocation/*"
                element={
                  <Layout>
                    <AllocationModule />
                  </Layout>
                }
              />
              <Route
                path="/replenishment/*"
                element={
                  <Layout>
                    <ReplenishmentModule />
                  </Layout>
                }
              />
              <Route
                path="/data-ingestion"
                element={
                  <Layout>
                    <DataIngestionCenter />
                  </Layout>
                }
              />
              <Route
                path="/performance"
                element={
                  <Layout>
                    <PerformanceHub />
                  </Layout>
                }
              />
            </Routes>
          </div>
        </Router>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;