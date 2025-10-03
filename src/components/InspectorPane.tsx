import React, { useState } from 'react';
import { X, Info, Clock, HelpCircle, Eye, User, Calendar } from 'lucide-react';

interface InspectorPaneProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  entityType: string;
  entityId: string;
}

const InspectorPane = ({ isOpen, onClose, title, entityType, entityId }: InspectorPaneProps) => {
  const [activeTab, setActiveTab] = useState<'details' | 'why' | 'history'>('details');

  if (!isOpen) return null;

  const mockDetails = {
    scenario: {
      id: entityId,
      name: title,
      status: 'approved',
      createdBy: 'Sarah Chen',
      approvedBy: 'Mike Rodriguez',
      totalUnits: 12500,
      totalStores: 89,
      investment: 347000
    },
    reasoning: {
      demandIndex: 0.87,
      seasonalityFactor: 1.12,
      clusterWeight: 0.94,
      constraints: ['MDQ: 20 units', 'Capacity: 500 units', 'Pack size: 12'],
      calculation: 'Base demand (45) × Seasonality (1.12) × Cluster weight (0.94) = 47 units → Pack round up = 48 units'
    },
    auditTrail: [
      { 
        timestamp: '2024-01-16T15:30:00Z', 
        user: 'Mike Rodriguez', 
        action: 'approved', 
        details: 'Scenario approved with comment: Looks good, proceed with execution' 
      },
      { 
        timestamp: '2024-01-16T14:45:00Z', 
        user: 'Sarah Chen', 
        action: 'submitted_for_approval', 
        details: 'Scenario submitted for manager approval' 
      },
      { 
        timestamp: '2024-01-16T14:20:00Z', 
        user: 'Sarah Chen', 
        action: 'updated', 
        details: 'Updated store selection: removed 3 stores below capacity threshold' 
      },
      { 
        timestamp: '2024-01-16T13:15:00Z', 
        user: 'Sarah Chen', 
        action: 'created', 
        details: 'Initial scenario created with 5 products and 92 stores' 
      }
    ]
  };

  return (
    <div className={`fixed inset-y-0 right-0 w-96 bg-white dark:bg-gray-800 shadow-xl border-l border-gray-200 dark:border-gray-700 z-40 transform transition-transform duration-250 ${
      isOpen ? 'translate-x-0' : 'translate-x-full'
    }`}>
      <div className="pane-why flex flex-col h-full">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Inspector</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6">
            {[
              { key: 'details', label: 'Details', icon: Info },
              { key: 'why', label: 'Why', icon: HelpCircle },
              { key: 'history', label: 'History', icon: Clock }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`py-3 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === key
                    ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'details' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">{entityType} Overview</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Status:</span>
                    <span className="text-sm font-medium text-green-600 capitalize">{mockDetails.scenario.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Created by:</span>
                    <span className="text-sm text-gray-900 dark:text-white">{mockDetails.scenario.createdBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Approved by:</span>
                    <span className="text-sm text-gray-900 dark:text-white">{mockDetails.scenario.approvedBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Total Units:</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{mockDetails.scenario.totalUnits.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Total Stores:</span>
                    <span className="text-sm text-gray-900 dark:text-white">{mockDetails.scenario.totalStores}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Investment:</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">${mockDetails.scenario.investment.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h5 className="font-medium text-gray-900 dark:text-white mb-2">Key Metrics</h5>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-teal-600">94.1%</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Coverage</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-emerald-600">18.2%</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">ROI</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'why' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Calculation Breakdown</h4>
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <h5 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Demand Index</h5>
                    <div className="text-sm text-blue-800 dark:text-blue-200">
                      {mockDetails.reasoning.calculation}
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 dark:text-white mb-2">Applied Constraints</h5>
                    <ul className="space-y-1">
                      {mockDetails.reasoning.constraints.map((constraint, index) => (
                        <li key={index} className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                          <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>
                          {constraint}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
                    <h5 className="font-medium text-amber-900 dark:text-amber-100 mb-2">Final Calculation</h5>
                    <div className="text-sm text-amber-800 dark:text-amber-200 space-y-1">
                      <div>Base demand: 45 units</div>
                      <div>Seasonality factor: ×1.12</div>
                      <div>Cluster adjustment: ×0.94</div>
                      <div>Pack rounding: 47 → 48 units</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">Audit Trail</h4>
              <div className="space-y-3">
                {mockDetails.auditTrail.map((entry, index) => (
                  <div key={index} className="border-l-2 border-teal-200 dark:border-teal-700 pl-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                        {entry.action.replace('_', ' ')}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(entry.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-300 mb-2">
                      {entry.details}
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                      <User className="w-3 h-3" />
                      <span>{entry.user}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InspectorPane;