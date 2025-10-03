import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ScenariosList from './pages/ScenariosList';
import ProductSelector from './pages/ProductSelector';
import LookAlikePlanning from './pages/LookAlikePlanning';
import StoreSelection from './pages/StoreSelection';
import SimulationStrategy from './pages/SimulationStrategy';
import ApprovalWorkflow from './pages/ApprovalWorkflow';
import ScenarioDetail from './pages/ScenarioDetail';
import PerformanceDashboard from './pages/PerformanceDashboard';

const AllocationModule = () => {
  return (
    <Routes>
      <Route path="/" element={<ScenariosList />} />
      <Route path="/scenarios" element={<ScenariosList />} />
      <Route path="/scenarios/new/products" element={<ProductSelector />} />
      <Route path="/scenarios/new/planning" element={<LookAlikePlanning />} />
      <Route path="/scenarios/new/stores" element={<StoreSelection />} />
      <Route path="/scenarios/new/simulation" element={<SimulationStrategy />} />
      <Route path="/scenarios/:id/approval" element={<ApprovalWorkflow />} />
      <Route path="/scenarios/:id" element={<ScenarioDetail />} />
      <Route path="/performance" element={<PerformanceDashboard />} />
    </Routes>
  );
};

export default AllocationModule;