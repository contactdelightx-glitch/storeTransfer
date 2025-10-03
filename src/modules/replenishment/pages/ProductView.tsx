import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Package, Store, Calendar, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const ProductView = () => {
  const { id, sku } = useParams();

  const productDetails = {
    sku: 'SKU-BS-001',
    name: 'Cotton Basic Tee - Black',
    brand: 'EcoWear',
    category: 'Basics',
    currentStock: 145,
    forecastDemand: 890,
    plannedReplenishment: 1200,
    projectedStockAtDelivery: 67,
    leadTime: 3.2,
    coverageDays: 18
  };

  const forecastData = [
    { week: 'W1', forecast: 220, actual: 195, replenishment: 300 },
    { week: 'W2', forecast: 235, actual: 210, replenishment: 350 },
    { week: 'W3', forecast: 210, actual: null, replenishment: 300 },
    { week: 'W4', forecast: 225, actual: null, replenishment: 250 }
  ];

  const storeDistribution = [
    { store: 'Store 001', forecast: 45, stock: 12, replenishment: 60 },
    { store: 'Store 002', forecast: 38, stock: 8, replenishment: 50 },
    { store: 'Store 003', forecast: 52, stock: 15, replenishment: 70 },
    { store: 'Store 004', forecast: 29, stock: 6, replenishment: 40 },
    { store: 'Store 005', forecast: 41, stock: 11, replenishment: 55 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => window.history.back()}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Product Analysis</h1>
            <p className="text-gray-600 dark:text-gray-300">
              {productDetails.name} • {productDetails.sku}
            </p>
          </div>
        </div>
      </div>

      {/* Product Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Current Stock</div>
            <Package className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{productDetails.currentStock}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">units in stores</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Forecast Demand</div>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-600">{productDetails.forecastDemand}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">next 28 days</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Planned Replenishment</div>
            <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded flex items-center justify-center">
              <span className="text-purple-600 text-xs font-bold">R</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-purple-600">{productDetails.plannedReplenishment}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">units to ship</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Coverage Days</div>
            <Calendar className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-600">{productDetails.coverageDays}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">projected coverage</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Forecast Timeline */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Demand Forecast</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={forecastData}>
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
              <Line 
                type="monotone" 
                dataKey="forecast" 
                stroke="#059669" 
                strokeWidth={2}
                name="Forecast"
              />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#2563eb" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Actual"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Store Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Stores Replenishment</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={storeDistribution} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis type="category" dataKey="store" stroke="#6b7280" width={80} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="replenishment" fill="#059669" name="Replenishment" />
              <Bar dataKey="forecast" fill="#3b82f6" name="Forecast" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Reasoning Panel */}
      <div className="pane-why bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2 text-purple-600" />
          AI Reasoning: Why This Replenishment?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Demand Analysis</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li>• 28-day sales: 612 units (↑15% vs prior period)</li>
                <li>• Forecast: 890 units (94% confidence)</li>
                <li>• Seasonal trend: +12% typical for this period</li>
                <li>• Promotional impact: Valentine's Day (+8%)</li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Risk Factors</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li>• Current coverage: 3.2 days (below 7-day minimum)</li>
                <li>• Safety stock: 67% below target level</li>
                <li>• Lead time variability: ±1.1 days</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Calculation Logic</h4>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <div>Base demand: 890 units</div>
                <div>Safety stock (95% SL): +180 units</div>
                <div>Presentation minimum: +50 units</div>
                <div>Pack rounding: +80 units</div>
                <div className="pt-2 border-t border-gray-300 dark:border-gray-600 font-medium">
                  Total recommended: 1,200 units
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-4">
              <h4 className="font-medium text-emerald-900 dark:text-emerald-100 mb-2">Expected Outcomes</h4>
              <ul className="space-y-1 text-sm text-emerald-700 dark:text-emerald-300">
                <li>• Service level: 95.2% (target: 95%)</li>
                <li>• Coverage: 18 days post-delivery</li>
                <li>• Stockout risk: 4.8%</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductView;