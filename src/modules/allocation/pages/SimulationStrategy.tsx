import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Settings, 
  Target, 
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Package,
  Store,
  Calculator
} from 'lucide-react';
import { useNotifications } from '../../../contexts/NotificationContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SimulationStrategy = () => {
  const [strategy, setStrategy] = useState({
    mdq: '100',
    capPerStore: '500',
    coverDays: '14',
    packRule: 'round-up',
    demandWeights: {
      history: 40,
      forecast: 35,
      footfall: 15,
      cluster: 10
    }
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const { addNotification } = useNotifications();

  const simulationResults = {
    totalUnits: 12500,
    totalStores: 89,
    dcRemaining: 2400,
    avgCoverage: 16.8,
    exceptions: 12
  };

  const allocationData = [
    { size: 'XS', allocated: 850, remaining: 150, stores: 45 },
    { size: 'S', allocated: 2100, remaining: 300, stores: 67 },
    { size: 'M', allocated: 3200, remaining: 400, stores: 78 },
    { size: 'L', allocated: 2800, remaining: 350, stores: 72 },
    { size: 'XL', allocated: 1950, remaining: 250, stores: 58 },
    { size: 'XXL', allocated: 950, remaining: 150, stores: 34 }
  ];

  const exceptionData = [
    {
      store: 'Downtown Flagship',
      sku: 'SKU-DN-001',
      exception: 'CAP_TRIM',
      severity: 'Medium',
      description: 'Capacity limit reduced allocation by 15 units'
    },
    {
      store: 'Westside Mall',
      sku: 'SKU-DN-001', 
      exception: 'PACK_ROUND_UP',
      severity: 'Low',
      description: 'Pack size rounding added 3 units'
    },
    {
      store: 'Harbor Centre',
      sku: 'SKU-DN-001',
      exception: 'MDQ_TRIM',
      severity: 'High',
      description: 'Below MDQ threshold, allocation removed'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200';
      case 'Low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const handleRunSimulation = () => {
    addNotification({
      type: 'info',
      title: 'Simulation Running',
      message: 'Running allocation simulation with your strategy...',
      duration: 3000
    });
  };

  const handleSaveAndSubmit = () => {
    addNotification({
      type: 'success',
      title: 'Scenario Submitted',
      message: 'Scenario has been saved and submitted for approval.',
      action: {
        label: 'View Approval',
        onClick: () => {}
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Simulation & Strategy</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Configure allocation strategy and run simulation
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleRunSimulation}
            className="btn-run-simulation bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <Calculator className="w-5 h-5" />
            <span>Run Simulation</span>
          </button>
          <button
            onClick={handleSaveAndSubmit}
            className="btn-submit-approval bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <span>Submit for Approval</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Strategy Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Settings className="w-5 h-5 mr-2 text-teal-600" />
            Strategy Controls
          </h3>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Minimum Display Quantity (MDQ)
                </label>
                <input
                  type="number"
                  value={strategy.mdq}
                  onChange={(e) => setStrategy({...strategy, mdq: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Max Units per Store
                </label>
                <input
                  type="number"
                  value={strategy.capPerStore}
                  onChange={(e) => setStrategy({...strategy, capPerStore: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Cover Days
                </label>
                <select
                  value={strategy.coverDays}
                  onChange={(e) => setStrategy({...strategy, coverDays: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
                >
                  <option value="7">7 days</option>
                  <option value="14">14 days</option>
                  <option value="21">21 days</option>
                  <option value="28">28 days</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Pack Rounding Rule
                </label>
                <select
                  value={strategy.packRule}
                  onChange={(e) => setStrategy({...strategy, packRule: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
                >
                  <option value="round-up">Round Up</option>
                  <option value="round-down">Round Down</option>
                  <option value="nearest">Nearest</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Demand Weights (Total: 100%)
                </label>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="text-xs text-teal-600 hover:text-teal-700"
                >
                  {showAdvanced ? 'Hide' : 'Show'} Advanced
                </button>
              </div>
              
              <div className="space-y-3">
                {Object.entries(strategy.demandWeights).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-3">
                    <label className="w-20 text-sm text-gray-600 dark:text-gray-300 capitalize">
                      {key}:
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={(e) => setStrategy({
                        ...strategy,
                        demandWeights: {
                          ...strategy.demandWeights,
                          [key]: parseInt(e.target.value)
                        }
                      })}
                      className="flex-1"
                    />
                    <span className="w-12 text-sm font-medium text-gray-900 dark:text-white text-right">
                      {value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Simulation Results */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Target className="w-5 h-5 mr-2 text-blue-600" />
            Simulation Results
          </h3>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-teal-50 dark:bg-teal-900/20 rounded-lg p-4 text-center">
              <Package className="w-6 h-6 text-teal-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-teal-600">{simulationResults.totalUnits.toLocaleString()}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Total Units</div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
              <Store className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-blue-600">{simulationResults.totalStores}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Total Stores</div>
            </div>

            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-4 text-center">
              <div className="text-xl font-bold text-emerald-600">{simulationResults.avgCoverage} days</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Avg Coverage</div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4 text-center">
              <div className="text-xl font-bold text-amber-600">{simulationResults.exceptions}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Exceptions</div>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-300">DC Remaining:</span>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {simulationResults.dcRemaining.toLocaleString()} units
              </span>
            </div>
            <div className="mt-2">
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div 
                  className="bg-teal-600 h-2 rounded-full"
                  style={{ width: `${((simulationResults.totalUnits) / (simulationResults.totalUnits + simulationResults.dcRemaining)) * 100}%` }}
                />
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {Math.round(((simulationResults.totalUnits) / (simulationResults.totalUnits + simulationResults.dcRemaining)) * 100)}% allocated
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Size Allocation Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
          Size Allocation Breakdown
        </h3>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={allocationData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="size" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="allocated" fill="#059669" name="Allocated" />
            <Bar dataKey="remaining" fill="#94a3b8" name="Remaining" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Exceptions Grid */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2 text-amber-600" />
          Allocation Exceptions ({simulationResults.exceptions})
        </h3>

        <div className="space-y-3">
          {exceptionData.map((exception, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="font-medium text-gray-900 dark:text-white">{exception.store}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">•</span>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{exception.sku}</span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(exception.severity)}`}>
                      {exception.severity}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{exception.description}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-mono">
                    Exception: {exception.exception}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Size Totals Strip */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Size Distribution Summary</h3>
        
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {allocationData.map((size) => (
            <div key={size.size} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-lg font-bold text-gray-900 dark:text-white mb-1">{size.size}</div>
              <div className="space-y-1">
                <div className="text-sm font-medium text-teal-600">{size.allocated.toLocaleString()}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">allocated</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{size.stores} stores</div>
              </div>
              
              <div className="mt-3">
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div 
                    className="bg-teal-600 h-2 rounded-full"
                    style={{ width: `${(size.allocated / (size.allocated + size.remaining)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Summary */}
      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Ready for Approval</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center mb-6">
          <div>
            <div className="text-2xl font-bold text-teal-600">{simulationResults.totalUnits.toLocaleString()}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Units to Allocate</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">{simulationResults.totalStores}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Stores Selected</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-emerald-600">{simulationResults.avgCoverage}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Avg Coverage Days</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">$347K</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Estimated Value</div>
          </div>
        </div>

        <div className="flex justify-center">
          <Link
            to="/allocation/scenarios/REP-2024-001/approval"
            onClick={handleSaveAndSubmit}
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Save & Submit for Approval</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SimulationStrategy;