import React, { useState } from 'react';
import { 
  Calendar, 
  Filter, 
  Download,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Target,
  Package,
  Store
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const PerformanceDashboard = () => {
  const [filters, setFilters] = useState({
    scenario: 'all',
    dateRange: 'last-30',
    region: 'all',
    category: 'all'
  });

  // Performance data
  const kpiData = {
    strVsPlan: { actual: 82.4, plan: 78.5, variance: 5.0 },
    unitsVsPlan: { actual: 11850, plan: 12500, variance: -5.2 },
    coverage: 94.1,
    dcRemaining: 2400,
    underperformingSKUs: 8
  };

  const scenarioComparison = [
    { scenario: 'Spring Denim', plan: 78.5, actual: 82.4, week: 'W1' },
    { scenario: 'Spring Denim', plan: 75.2, actual: 79.8, week: 'W2' },
    { scenario: 'Spring Denim', plan: 72.1, actual: 74.2, week: 'W3' },
    { scenario: 'Spring Denim', plan: 68.9, actual: 71.5, week: 'W4' }
  ];

  const skuPerformance = [
    { sku: 'SKU-DN-001', str: 85.2, plan: 82.5, variance: 3.3, status: 'outperform' },
    { sku: 'SKU-DN-002', str: 76.8, plan: 79.1, variance: -2.9, status: 'underperform' },
    { sku: 'SKU-DN-003', str: 78.9, plan: 74.3, variance: 6.2, status: 'outperform' }
  ];

  const inventoryRunway = [
    { week: 'W1', inventory: 100, sales: 18 },
    { week: 'W2', inventory: 82, sales: 16 },
    { week: 'W3', inventory: 66, sales: 14 },
    { week: 'W4', inventory: 52, sales: 12 },
    { week: 'W5', inventory: 40, sales: 10 },
    { week: 'W6', inventory: 30, sales: 8 }
  ];

  const alertsData = [
    {
      type: 'warning',
      store: 'Downtown Flagship',
      sku: 'SKU-DN-002',
      issue: 'Below plan by 15%',
      action: 'Consider markdown or transfer',
      priority: 'Medium'
    },
    {
      type: 'error',
      store: 'Harbor Centre',
      sku: 'SKU-DN-001',
      issue: 'Stockout risk in 3 days',
      action: 'Emergency replenishment needed',
      priority: 'High'
    },
    {
      type: 'info',
      store: 'Westside Mall',
      sku: 'SKU-DN-003',
      issue: 'Outperforming plan by 22%',
      action: 'Consider increasing allocation',
      priority: 'Low'
    }
  ];

  const getVarianceColor = (variance: number) => {
    if (variance > 5) return 'text-green-600';
    if (variance < -5) return 'text-red-600';
    return 'text-amber-600';
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'info':
        return <TrendingUp className="w-4 h-4 text-blue-500" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Performance Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Post-launch performance tracking and analytics
          </p>
        </div>
        <button className="btn-export-report flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
          <Download className="w-4 h-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Scenario
            </label>
            <select
              value={filters.scenario}
              onChange={(e) => setFilters({...filters, scenario: e.target.value})}
              className="filter-scenario w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Scenarios</option>
              <option value="spring-denim">Spring Denim Launch</option>
              <option value="summer-activewear">Summer Activewear</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Date Range
            </label>
            <select
              value={filters.dateRange}
              onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
              className="filter-date w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="last-7">Last 7 days</option>
              <option value="last-30">Last 30 days</option>
              <option value="last-90">Last 90 days</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Region
            </label>
            <select
              value={filters.region}
              onChange={(e) => setFilters({...filters, region: e.target.value})}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Regions</option>
              <option value="northeast">Northeast</option>
              <option value="west">West</option>
              <option value="southeast">Southeast</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({...filters, category: e.target.value})}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Categories</option>
              <option value="denim">Denim</option>
              <option value="tops">Tops</option>
              <option value="sweaters">Sweaters</option>
            </select>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">WTD STR vs Plan</div>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{kpiData.strVsPlan.actual}%</div>
          <div className={`text-sm font-medium ${getVarianceColor(kpiData.strVsPlan.variance)}`}>
            {kpiData.strVsPlan.variance > 0 ? '+' : ''}{kpiData.strVsPlan.variance}% vs plan
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Units vs Plan</div>
            <Package className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{kpiData.unitsVsPlan.actual.toLocaleString()}</div>
          <div className={`text-sm font-medium ${getVarianceColor(kpiData.unitsVsPlan.variance)}`}>
            {kpiData.unitsVsPlan.variance > 0 ? '+' : ''}{kpiData.unitsVsPlan.variance}% vs plan
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Coverage %</div>
            <Target className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-600">{kpiData.coverage}%</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">store coverage</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">DC Remaining</div>
            <div className="w-5 h-5 bg-amber-100 dark:bg-amber-900/30 rounded flex items-center justify-center">
              <span className="text-amber-600 text-xs font-bold">DC</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-amber-600">{kpiData.dcRemaining.toLocaleString()}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">units available</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Underperforming</div>
            <AlertTriangle className="w-5 h-5 text-red-400" />
          </div>
          <div className="text-2xl font-bold text-red-600">{kpiData.underperformingSKUs}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">SKUs need attention</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scenario Comparator */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
            Plan vs Actual Performance
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={scenarioComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="plan" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" name="Plan" />
              <Line type="monotone" dataKey="actual" stroke="#059669" strokeWidth={2} name="Actual" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Inventory Runway */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Package className="w-5 h-5 mr-2 text-purple-600" />
            Inventory Runway
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={inventoryRunway}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="inventory" fill="#3b82f6" name="Inventory %" />
              <Bar dataKey="sales" fill="#059669" name="Sales %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SKU Performance Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">SKU Performance Breakdown</h3>
        </div>
        
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                SKU
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Actual STR
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Planned STR
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Variance
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {skuPerformance.map((sku) => (
              <tr key={sku.sku} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                  {sku.sku}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {sku.str}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                  {sku.plan}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-sm font-medium ${getVarianceColor(sku.variance)}`}>
                    {sku.variance > 0 ? '+' : ''}{sku.variance}%
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    sku.status === 'outperform' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
                      : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200'
                  }`}>
                    {sku.status === 'outperform' ? 'Outperforming' : 'Underperforming'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Alerts Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2 text-amber-600" />
          Exception Alerts & Recommended Actions
        </h3>

        <div className="space-y-3">
          {alertsData.map((alert, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 dark:text-white">
                      {alert.store} • {alert.sku}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                      {alert.issue}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      <strong>Recommended:</strong> {alert.action}
                    </div>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  alert.priority === 'High' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200'
                    : alert.priority === 'Medium'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200'
                }`}>
                  {alert.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PerformanceDashboard;