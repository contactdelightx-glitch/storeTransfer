import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Store, TrendingUp, Package, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StoreView = () => {
  const { storeId } = useParams();

  const storeDetails = {
    id: 'ST-001',
    name: 'Downtown Flagship',
    cluster: 'Urban Core',
    grade: 'A+',
    capacity: 2500,
    currentOccupancy: 1890
  };

  const storeProducts = [
    {
      sku: 'SKU-BS-001',
      product: 'Cotton Basic Tee - Black',
      last7d: 24,
      last28d: 98,
      forecast: 145,
      currentStock: 8,
      plannedReplenishment: 60,
      coverageDays: 12
    },
    {
      sku: 'SKU-BS-002', 
      product: 'Cotton Basic Tee - White',
      last7d: 18,
      last28d: 76,
      forecast: 110,
      currentStock: 12,
      plannedReplenishment: 45,
      coverageDays: 15
    },
    {
      sku: 'SKU-DN-005',
      product: 'Stretch Skinny Jeans - Indigo', 
      last7d: 8,
      last28d: 34,
      forecast: 52,
      currentStock: 4,
      plannedReplenishment: 24,
      coverageDays: 18
    }
  ];

  const performanceData = [
    { month: 'Oct', sales: 1250, forecast: 1180, accuracy: 94.4 },
    { month: 'Nov', sales: 1420, forecast: 1380, accuracy: 97.2 },
    { month: 'Dec', sales: 1680, forecast: 1650, accuracy: 98.2 },
    { month: 'Jan', sales: 1340, forecast: 1400, accuracy: 95.7 }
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
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{storeDetails.name}</h1>
            <p className="text-gray-600 dark:text-gray-300">
              {storeDetails.id} • {storeDetails.cluster} • Grade {storeDetails.grade}
            </p>
          </div>
        </div>
      </div>

      {/* Store Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Capacity</div>
            <Store className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{storeDetails.capacity}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">total units</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Current Occupancy</div>
            <Package className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-600">{storeDetails.currentOccupancy}</div>
          <div className="text-sm text-emerald-500">
            {Math.round((storeDetails.currentOccupancy / storeDetails.capacity) * 100)}% utilized
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Planned Replenishment</div>
            <TrendingUp className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-600">129</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">units incoming</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Avg Coverage</div>
            <Calendar className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-600">15</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">days post-delivery</div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Historical Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="sales" fill="#059669" name="Actual Sales" />
            <Bar dataKey="forecast" fill="#3b82f6" name="Forecast" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Store Products Replenishment</h3>
        </div>
        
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
                Forecast
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Current Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Planned Replenishment
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Coverage
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {storeProducts.map((product) => (
              <tr key={product.sku} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center mr-3">
                      <Package className="w-4 h-4 text-gray-400" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {product.product}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {product.sku}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {product.last7d}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {product.forecast}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-sm font-medium ${
                    product.currentStock <= 10 ? 'text-red-600' : 'text-gray-900 dark:text-white'
                  }`}>
                    {product.currentStock}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-emerald-600">
                  {product.plannedReplenishment}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-sm font-medium ${
                    product.coverageDays >= 21 ? 'text-green-600' :
                    product.coverageDays >= 14 ? 'text-amber-600' : 'text-red-600'
                  }`}>
                    {product.coverageDays} days
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StoreView;