import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Filter, 
  Download, 
  Calendar,
  Package,
  Store,
  Target,
  AlertTriangle,
  ArrowUp,
  ArrowDown,
  Eye,
  ExternalLink
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter
} from 'recharts';

const PerformanceHub = () => {
  const [filters, setFilters] = useState({
    module: 'all',
    dateRange: 'last-30',
    region: 'all',
    category: 'all',
    scenario: 'all'
  });

  // Cross-module KPI data
  const crossModuleKPIs = {
    revenueImpact: { value: 2.4, unit: 'M', variance: 8.2 },
    strVsPlan: { value: 84.7, variance: 6.3 },
    osaPercent: { value: 96.2, variance: 2.1 },
    stockoutsAvoided: { value: 127, variance: -12 },
    overstockReduced: { value: 89, variance: 15.4 },
    gmroi: { value: 18.9, variance: 4.7 }
  };

  // Contribution waterfall data
  const contributionData = [
    { stage: 'Baseline', value: 2200, cumulative: 2200, type: 'base' },
    { stage: 'Allocation Impact', value: 180, cumulative: 2380, type: 'positive' },
    { stage: 'Replenishment Impact', value: 45, cumulative: 2425, type: 'positive' },
    { stage: 'Market Factors', value: -25, cumulative: 2400, type: 'negative' }
  ];

  // Weekly performance trend
  const weeklyTrend = [
    { week: 'W1', allocation: 82.4, replenishment: 91.7, target: 80.0 },
    { week: 'W2', allocation: 79.8, replenishment: 89.3, target: 80.0 },
    { week: 'W3', allocation: 85.1, replenishment: 92.1, target: 80.0 },
    { week: 'W4', allocation: 83.7, replenishment: 90.8, target: 80.0 }
  ];

  // Exception leaderboard
  const exceptionLeaderboard = [
    {
      entity: 'Downtown Flagship',
      type: 'Store',
      module: 'Allocation',
      issue: 'Overperforming by 15%',
      impact: 'High',
      action: 'Increase future allocation',
      priority: 'Medium'
    },
    {
      entity: 'SKU-DN-002',
      type: 'Product',
      module: 'Replenishment', 
      issue: 'Stockout risk in 2 days',
      impact: 'High',
      action: 'Emergency replenishment',
      priority: 'High'
    },
    {
      entity: 'Harbor Centre',
      type: 'Store',
      module: 'Allocation',
      issue: 'Below MDQ threshold',
      impact: 'Medium',
      action: 'Review allocation strategy',
      priority: 'Low'
    }
  ];

  // Variance matrix data (Store vs SKU performance)
  const varianceMatrix = [
    { store: 'Downtown', allocation: 15.2, replenishment: 8.3, combined: 11.8 },
    { store: 'Westside', allocation: -5.1, replenishment: 12.7, combined: 3.8 },
    { store: 'Harbor', allocation: 2.4, replenishment: -3.2, combined: -0.4 },
    { store: 'University', allocation: -8.7, replenishment: 6.9, combined: -0.9 },
    { store: 'Mall Center', allocation: 18.9, replenishment: -2.1, combined: 8.4 }
  ];

  // Coverage timeline data
  const coverageTimeline = [
    { week: 'W1', allocation: 18.5, replenishment: 21.3, target: 16.0 },
    { week: 'W2', allocation: 16.2, replenishment: 19.8, target: 16.0 },
    { week: 'W3', allocation: 14.7, replenishment: 18.1, target: 16.0 },
    { week: 'W4', allocation: 13.9, replenishment: 16.7, target: 16.0 },
    { week: 'W5', allocation: 12.4, replenishment: 15.2, target: 16.0 },
    { week: 'W6', allocation: 11.1, replenishment: 13.8, target: 16.0 }
  ];

  const getVarianceColor = (variance: number) => {
    if (variance > 5) return 'text-green-600';
    if (variance > 0) return 'text-green-500'; 
    if (variance > -5) return 'text-amber-600';
    return 'text-red-600';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  const moduleColors = {
    Allocation: '#059669',
    Replenishment: '#3b82f6'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Performance Hub</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Unified analytics across Allocation and Replenishment modules
          </p>
        </div>
        <button className="btn-export-report flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
          <Download className="w-4 h-4" />
          <span>Export Performance Pack</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Module
            </label>
            <select
              value={filters.module}
              onChange={(e) => setFilters({...filters, module: e.target.value})}
              className="filter-module w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Modules</option>
              <option value="allocation">First Allocation</option>
              <option value="replenishment">Replenishment</option>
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
              <option value="ytd">Year to Date</option>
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
              <option value="midwest">Midwest</option>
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
              <option value="accessories">Accessories</option>
              <option value="outerwear">Outerwear</option>
            </select>
          </div>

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
              <option value="q1-basics">Q1 Basics Replenishment</option>
              <option value="winter-clearance">Winter Clearance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cross-Module KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Revenue Impact</div>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">${crossModuleKPIs.revenueImpact.value}{crossModuleKPIs.revenueImpact.unit}</div>
          <div className={`text-sm font-medium flex items-center ${getVarianceColor(crossModuleKPIs.revenueImpact.variance)}`}>
            {crossModuleKPIs.revenueImpact.variance > 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
            {Math.abs(crossModuleKPIs.revenueImpact.variance)}% vs plan
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">STR vs Plan</div>
            <Target className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{crossModuleKPIs.strVsPlan.value}%</div>
          <div className={`text-sm font-medium flex items-center ${getVarianceColor(crossModuleKPIs.strVsPlan.variance)}`}>
            {crossModuleKPIs.strVsPlan.variance > 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
            {Math.abs(crossModuleKPIs.strVsPlan.variance)}%
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">OSA %</div>
            <Package className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{crossModuleKPIs.osaPercent.value}%</div>
          <div className={`text-sm font-medium flex items-center ${getVarianceColor(crossModuleKPIs.osaPercent.variance)}`}>
            {crossModuleKPIs.osaPercent.variance > 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
            {Math.abs(crossModuleKPIs.osaPercent.variance)}%
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Stockouts Avoided</div>
            <AlertTriangle className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{crossModuleKPIs.stockoutsAvoided.value}</div>
          <div className={`text-sm font-medium flex items-center ${getVarianceColor(crossModuleKPIs.stockoutsAvoided.variance)}`}>
            {crossModuleKPIs.stockoutsAvoided.variance > 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
            {Math.abs(crossModuleKPIs.stockoutsAvoided.variance)}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Overstock Reduced</div>
            <TrendingDown className="w-5 h-5 text-teal-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{crossModuleKPIs.overstockReduced.value}</div>
          <div className={`text-sm font-medium flex items-center ${getVarianceColor(crossModuleKPIs.overstockReduced.variance)}`}>
            {crossModuleKPIs.overstockReduced.variance > 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
            {Math.abs(crossModuleKPIs.overstockReduced.variance)}%
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">GMROI</div>
            <BarChart3 className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{crossModuleKPIs.gmroi.value}%</div>
          <div className={`text-sm font-medium flex items-center ${getVarianceColor(crossModuleKPIs.gmroi.variance)}`}>
            {crossModuleKPIs.gmroi.variance > 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
            {Math.abs(crossModuleKPIs.gmroi.variance)}%
          </div>
        </div>
      </div>

      {/* Charts Row 1 - Contribution & Weekly Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contribution Waterfall */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
            Contribution Waterfall ($K)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={contributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="stage" stroke="#6b7280" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="value" fill="#059669" />
              <Line type="monotone" dataKey="cumulative" stroke="#dc2626" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Performance Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-emerald-600" />
            Module Performance vs Target
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyTrend}>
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
              <Line type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" name="Target" />
              <Line type="monotone" dataKey="allocation" stroke="#059669" strokeWidth={3} name="Allocation" />
              <Line type="monotone" dataKey="replenishment" stroke="#3b82f6" strokeWidth={3} name="Replenishment" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 - Coverage & Variance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Coverage Timeline */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-purple-600" />
            Coverage Timeline (Days)
          </h3>
          <div className="chart-coverage">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={coverageTimeline}>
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
                <Area type="monotone" dataKey="allocation" stackId="1" stroke="#059669" fill="#059669" fillOpacity={0.3} />
                <Area type="monotone" dataKey="replenishment" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Line type="monotone" dataKey="target" stroke="#dc2626" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Variance Matrix */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2 text-amber-600" />
            Store Performance Matrix
          </h3>
          <div className="heatmap-variance space-y-3">
            {varianceMatrix.map((store, index) => (
              <div key={store.store} className="flex items-center space-x-4">
                <div className="w-20 text-sm font-medium text-gray-900 dark:text-white">
                  {store.store}
                </div>
                <div className="flex-1 grid grid-cols-3 gap-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                    <span className={`text-sm font-medium ${getVarianceColor(store.allocation)}`}>
                      {store.allocation > 0 ? '+' : ''}{store.allocation}%
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className={`text-sm font-medium ${getVarianceColor(store.replenishment)}`}>
                      {store.replenishment > 0 ? '+' : ''}{store.replenishment}%
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className={`text-sm font-medium ${getVarianceColor(store.combined)}`}>
                      {store.combined > 0 ? '+' : ''}{store.combined}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  <span>Allocation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Replenishment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Combined</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exception Leaderboard */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2 text-amber-600" />
          Exception Leaderboard - Top Actions Needed
        </h3>

        <div className="space-y-3">
          {exceptionLeaderboard.map((exception, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`w-2 h-16 rounded-full ${
                    exception.module === 'Allocation' ? 'bg-teal-500' : 'bg-blue-500'
                  }`}></div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="font-medium text-gray-900 dark:text-white">{exception.entity}</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">•</span>
                      <span className="text-sm text-gray-600 dark:text-gray-300">{exception.type}</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">•</span>
                      <span className="text-sm font-medium" style={{ color: moduleColors[exception.module as keyof typeof moduleColors] }}>
                        {exception.module}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">{exception.issue}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      <strong>Recommended:</strong> {exception.action}
                    </div>
                    <div className="text-xs text-gray-400 mt-2">
                      Impact: {exception.impact}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(exception.priority)}`}>
                    {exception.priority}
                  </span>
                  <button className="text-gray-400 hover:text-teal-600 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inventory Runway Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <Package className="w-5 h-5 mr-2 text-purple-600" />
          Inventory Runway & Risk Analysis
        </h3>
        <div className="chart-runway">
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={coverageTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" stroke="#6b7280" />
              <YAxis yAxisId="left" stroke="#6b7280" />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar yAxisId="left" dataKey="allocation" fill="#059669" fillOpacity={0.8} name="Allocation Coverage" />
              <Bar yAxisId="left" dataKey="replenishment" fill="#3b82f6" fillOpacity={0.8} name="Replenishment Coverage" />
              <Line yAxisId="right" type="monotone" dataKey="target" stroke="#dc2626" strokeWidth={2} strokeDasharray="5 5" name="Target Coverage" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 rounded-lg p-6 border border-teal-200 dark:border-teal-700">
          <h4 className="font-semibold text-teal-900 dark:text-teal-100 mb-3">Allocation Insights</h4>
          <div className="space-y-2 text-sm text-teal-800 dark:text-teal-200">
            <div>• 89% of scenarios exceed Week 1 STR targets</div>
            <div>• Downtown stores show +15% performance boost</div>
            <div>• New SKU launch success rate: 92%</div>
            <div>• DC utilization optimized to 84%</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-6 border border-blue-200 dark:border-blue-700">
          <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3">Replenishment Insights</h4>
          <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
            <div>• Stockout prevention rate: 96.2%</div>
            <div>• Average coverage maintained at 19.5 days</div>
            <div>• Forecast accuracy improved to 91%</div>
            <div>• Emergency replenishments reduced 34%</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-6 border border-purple-200 dark:border-purple-700">
          <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-3">AI Recommendations</h4>
          <div className="space-y-2 text-sm text-purple-800 dark:text-purple-200">
            <div>• 12 stores ready for capacity increases</div>
            <div>• 8 SKUs trending above forecast</div>
            <div>• Consider Q2 early launch for 3 styles</div>
            <div>• Optimize pack sizes for 15% efficiency gain</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceHub;