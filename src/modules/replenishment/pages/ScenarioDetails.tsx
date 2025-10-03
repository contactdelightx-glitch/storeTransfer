import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  Edit, 
  Eye, 
  Download, 
  TrendingUp, 
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Package,
  ArrowRight,
  BarChart3
} from 'lucide-react';

const ScenarioDetails = () => {
  const { id } = useParams();
  const [editMode, setEditMode] = useState(false);

  const scenarioData = {
    id: 'REP-2024-001',
    name: 'Q1 Core Basics Replenishment',
    status: 'approved',
    createdBy: 'Anna Johnson',
    createdAt: '2024-01-16T09:30:00Z',
    category: 'Basics',
    horizon: 28,
    serviceLevel: 95,
    totalReplenishment: 18500,
    storeCount: 245
  };

  const productData = [
    {
      sku: 'SKU-BS-001',
      product: 'Cotton Basic Tee - Black',
      last7d: 145,
      last28d: 612,
      forecast: 890,
      plannedQty: 1200,
      storesImpacted: 89,
      coverageDays: 18,
      trend: 'up',
      confidence: 94
    },
    {
      sku: 'SKU-BS-002',
      product: 'Cotton Basic Tee - White',
      last7d: 132,
      last28d: 548,
      forecast: 765,
      plannedQty: 950,
      storesImpacted: 78,
      coverageDays: 21,
      trend: 'stable',
      confidence: 91
    },
    {
      sku: 'SKU-BS-003',
      product: 'Cotton Basic Tee - Navy',
      last7d: 98,
      last28d: 445,
      forecast: 620,
      plannedQty: 800,
      storesImpacted: 67,
      coverageDays: 24,
      trend: 'down',
      confidence: 87
    }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <div className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Scenario Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {scenarioData.name}
              </h1>
              <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
                {scenarioData.status}
              </span>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
              <span>ID: {scenarioData.id}</span>
              <span>•</span>
              <span>Created by {scenarioData.createdBy}</span>
              <span>•</span>
              <span>{new Date(scenarioData.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setEditMode(!editMode)}
              className="flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <Edit className="w-4 h-4" />
              <span>{editMode ? 'View Mode' : 'Edit Mode'}</span>
            </button>
            
            <button className="btn-export-scenario flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>

            <Link
              to={`/replenishment/scenarios/${id}/approval`}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2"
            >
              <span>Review & Approve</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-emerald-600">{scenarioData.totalReplenishment.toLocaleString()}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Units</div>
            </div>
            <Package className="w-8 h-8 text-emerald-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-600">{scenarioData.storeCount}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Stores Impacted</div>
            </div>
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 text-sm font-bold">{scenarioData.storeCount}</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-purple-600">{scenarioData.horizon}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Days Coverage</div>
            </div>
            <Calendar className="w-8 h-8 text-purple-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-amber-600">{scenarioData.serviceLevel}%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Service Level</div>
            </div>
            <CheckCircle className="w-8 h-8 text-amber-400" />
          </div>
        </div>
      </div>

      {/* Product Replenishment Details */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Replenishment Details</h3>
        </div>
        
        <div className="tbl-products">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Last 7d
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Last 28d
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Forecast
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Replenish Qty
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Stores
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Coverage
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {productData.map((product) => (
                <tr 
                  key={product.sku} 
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center mr-3">
                        <Package className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {product.product}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                          {product.sku}
                          {getTrendIcon(product.trend)}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {product.last7d}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {product.last28d}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">{product.forecast}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{product.confidence}% confidence</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editMode ? (
                      <input
                        type="number"
                        defaultValue={product.plannedQty}
                        className="w-24 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    ) : (
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {product.plannedQty.toLocaleString()}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {product.storesImpacted}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-medium ${
                      product.coverageDays >= 21 ? 'text-green-600' :
                      product.coverageDays >= 14 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {product.coverageDays} days
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <Link
                        to={`/replenishment/scenarios/${id}/product/${product.sku}`}
                        className="text-emerald-600 hover:text-emerald-900 dark:text-emerald-400"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400">
                        <BarChart3 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alerts & Validation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-amber-500" />
            Validation Alerts
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-700">
              <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-amber-900 dark:text-amber-100">
                  SKU-BS-001: Planned quantity exceeds DC stock
                </div>
                <div className="text-xs text-amber-700 dark:text-amber-300">
                  Planned: 1,200 units • Available: 980 units
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  3 stores below minimum pack size
                </div>
                <div className="text-xs text-blue-700 dark:text-blue-300">
                  Consider adjusting allocation strategy
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Summary Metrics</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400">Total Investment</span>
              <span className="text-lg font-bold text-gray-900 dark:text-white">$485K</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400">Projected Sell-Through</span>
              <span className="text-lg font-bold text-green-600">92.4%</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400">Risk Score</span>
              <span className="text-lg font-bold text-amber-600">Medium</span>
            </div>
            
            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">Expected ROI</span>
                <span className="text-lg font-bold text-emerald-600">18.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScenarioDetails;