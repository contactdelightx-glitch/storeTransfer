import React from 'react';
import { Link } from 'react-router-dom';
import { Package, RefreshCw, ArrowRight, Clock, Users, Activity, TrendingUp } from 'lucide-react';

const ModuleSelection = () => {
  // Mock usage data
  const moduleStats = {
    allocation: {
      totalScenarios: 24,
      activeScenarios: 3,
      lastActivity: '2 hours ago',
      weeklyUsage: 89
    },
    replenishment: {
      totalScenarios: 156,
      activeScenarios: 12,
      lastActivity: '15 minutes ago',
      weeklyUsage: 234
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to RetailFlow
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Your unified platform for intelligent fashion retail allocation and replenishment. 
          Select a module below to get started.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* First Allocation Module */}
        <Link
          to="/allocation"
          className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700 p-8 transition-all duration-250 hover:-translate-y-1"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
              <Package className="w-7 h-7 text-white" />
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-teal-600 group-hover:translate-x-1 transition-all" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            First Allocation
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            Plan and execute initial product allocation from DC to stores. 
            AI-powered recommendations for optimal distribution and coverage.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center">
                <Activity className="w-4 h-4 mr-2" />
                Total Scenarios
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {moduleStats.allocation.totalScenarios}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center">
                <Users className="w-4 h-4 mr-2" />
                Active Scenarios
              </span>
              <span className="font-semibold text-amber-600">
                {moduleStats.allocation.activeScenarios}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                Last Activity
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {moduleStats.allocation.lastActivity}
              </span>
            </div>

            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Weekly Usage</span>
                <span className="font-semibold text-teal-600">{moduleStats.allocation.weeklyUsage} actions</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Replenishment Module */}
        <Link
          to="/replenishment"
          className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700 p-8 transition-all duration-250 hover:-translate-y-1"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <RefreshCw className="w-7 h-7 text-white" />
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            Replenishment
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            Maintain optimal inventory levels with intelligent replenishment strategies. 
            Automated demand forecasting and stock optimization.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center">
                <Activity className="w-4 h-4 mr-2" />
                Total Scenarios
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {moduleStats.replenishment.totalScenarios}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center">
                <Users className="w-4 h-4 mr-2" />
                Active Scenarios
              </span>
              <span className="font-semibold text-amber-600">
                {moduleStats.replenishment.activeScenarios}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                Last Activity
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {moduleStats.replenishment.lastActivity}
              </span>
            </div>

            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Weekly Usage</span>
                <span className="font-semibold text-emerald-600">{moduleStats.replenishment.weeklyUsage} actions</span>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/data-ingestion"
            className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-teal-300 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-colors"
          >
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
              <Package className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">Data Center</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Manage data pipelines</div>
            </div>
          </Link>

          <Link
            to="/performance"
            className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
          >
            <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mr-3">
              <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">Performance Hub</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Analytics dashboard</div>
            </div>
          </Link>

          <button className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors">
            <div className="w-8 h-8 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center mr-3">
              <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">Recent Activity</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">View history</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModuleSelection;