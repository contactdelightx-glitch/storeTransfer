import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ReplenishmentHome from './pages/ReplenishmentHome';
import CreateScenario from './pages/CreateScenario';
import ScenarioDetails from './pages/ScenarioDetails';
import ProductView from './pages/ProductView';
import StoreView from './pages/StoreView';
import ApprovalWorkflow from './pages/ApprovalWorkflow';

const ReplenishmentModule = () => {
  return (
    <Routes>
      <Route path="/" element={<ReplenishmentHome />} />
      <Route path="/scenarios" element={<ReplenishmentHome />} />
      <Route path="/scenarios/new" element={<CreateScenario />} />
      <Route path="/scenarios/:id" element={<ScenarioDetails />} />
      <Route path="/scenarios/:id/product/:sku" element={<ProductView />} />
      <Route path="/scenarios/:id/store/:storeId" element={<StoreView />} />
      <Route path="/scenarios/:id/approval" element={<ApprovalWorkflow />} />
    </Routes>
  );
};

export default ReplenishmentModule;