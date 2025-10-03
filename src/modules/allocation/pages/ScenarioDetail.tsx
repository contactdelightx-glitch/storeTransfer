import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Package, 
  Store, 
  TrendingUp,
  Download,
  Eye,
  ChevronDown,
  ChevronRight,
  BarChart3
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ScenarioDetail = () => {
  const { id } = useParams();
  const [expandedSku, setExpandedSku] = useState<string | null>(null);

  const scenarioSummary = {
    id: 'SC-2024-001',
    name: 'Spring Collection Launch - Premium Denim',
    totalUnits: 12500,
    totalStores: 89,
    coveragePercent: 94.1,
    dcRemaining: 2400
  };

  const productAllocation = [
    {
      sku: 'SKU-DN-001',
      product: 'Premium Stretch Skinny Jeans',
      availableQty: 5000,
      allocatedQty: 3800,
      benchmark: 76.2,
      plannedSTR: 82.5,
      stores: 67
    },
    {
      sku: 'SKU-DN-002', 
      product: 'High-Rise Wide Leg Jeans',
      availableQty: 3500,
      allocatedQty: 2900,
      benchmark: 71.8,
      plannedSTR: 79.1,
      stores: 58
    },
    {
      sku: 'SKU-DN-003',
      product: 'Vintage Straight Leg Jeans',
      availableQty: 4200,
      allocatedQty: 3100,
      benchmark: 68.9,
      plannedSTR: 74.3,
      stores: 52
    }
  ];

  const sizeBreakdown = [
    { size: 'XS', total: 850, allocated: 750, remaining: 100, stores: 45 },
    { size: 'S', total: 2100, allocated: 1950, remaining: 150, stores: 67 },
    { size: 'M', total: 3200, allocated: 3000, remaining: 200, stores: 78 },
    { size: 'L', total: 2800, allocated: 2600, remaining: 200, stores: 72 },
    { size: 'XL', total: 1950, allocated: 1800, remaining: 150, stores: 58 },
    { size: 'XXL', total: 950, allocated: 850, remaining: 100, stores: 34 }
  ];

  const dcUtilization = [
    { category: 'Allocated', value: 12500, color: '#059669' },
    { category: 'Reserved', value: 1200, color: '#3b82f6' },
    { category: 'Available', value: 2400, color: '#94a3b8' }
  ];

  const storeSkuDetails = [
    { store_id: 'ST-001', store_name: 'Downtown Flagship', size: 'M', rec_units: 45, mdq: 20, capacity: 60, cap_trim: false },
    { store_id: 'ST-002', store_name: 'Westside Mall', size: 'M', rec_units: 38, mdq: 20, capacity: 50, cap_trim: false },
    { store_id: 'ST-003', store_name: 'Harbor Centre', size: 'M', rec_units: 32, mdq: 20, capacity: 40, cap_trim: true },
    { store_id: 'ST-004', store_name: 'University District', size: 'M', rec_units: 25, mdq: 20, capacity: 35, cap_trim: false }
  ];

  const toggleSkuExpansion = (sku: string) => {
    setExpandedSku(expandedSku === sku ? null : sku);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{scenarioSummary.name}</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">Scenario ID: {scenarioSummary.id}</p>
        </div>
        <button className="btn-export-scenario flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
          <Download className="w-4 h-4" />
          <span>Export Details</span>
        </button>
      </div>

      {/* Summary Chips */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-teal-600">{scenarioSummary.totalUnits.toLocaleString()}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Units Allocated</div>
            </div>
            <Package className="w-6 h-6 text-teal-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-blue-600">{scenarioSummary.totalStores}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Stores</div>
            </div>
            <Store className="w-6 h-6 text-blue-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-emerald-600">{scenarioSummary.coveragePercent}%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Coverage</div>
            </div>
            <TrendingUp className="w-6 h-6 text-emerald-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-amber-600">{scenarioSummary.dcRemaining.toLocaleString()}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">DC Remaining</div>
            </div>
            <div className="w-6 h-6 bg-amber-100 dark:bg-amber-900/30 rounded flex items-center justify-center">
              <span className="text-amber-600 text-xs font-bold">DC</span>
            </div>
          </div>
        </div>
      </div>

      {/* Products Table with Expandable Rows */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Product Allocation Details</h3>
        </div>

        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Available Qty
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Allocated Qty
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Benchmark STR
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Planned STR
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Stores
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {productAllocation.map((product) => (
              <React.Fragment key={product.sku}>
                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <button
                        onClick={() => toggleSkuExpansion(product.sku)}
                        className="mr-3 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                      >
                        {expandedSku === product.sku ? 
                          <ChevronDown className="w-4 h-4 text-gray-500" /> : 
                          <ChevronRight className="w-4 h-4 text-gray-500" />
                        }
                      </button>
                      <div className="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center mr-3">
                        <Package className="w-4 h-4 text-gray-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {product.product}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{product.sku}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {product.availableQty.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-teal-600">
                    {product.allocatedQty.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {product.benchmark}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-medium ${
                      product.plannedSTR > product.benchmark ? 'text-green-600' : 'text-amber-600'
                    }`}>
                      {product.plannedSTR}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {product.stores}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button className="text-teal-600 hover:text-teal-700 dark:text-teal-400">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>

                {/* Expanded Size-Store Breakdown */}
                {expandedSku === product.sku && (
                  <tr>
                    <td colSpan={7} className="px-0 py-0">
                      <div className="bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
                        <div className="px-6 py-4">
                          <h4 className="font-medium text-gray-900 dark:text-white mb-4">Size-Store Breakdown: {product.sku}</h4>
                          <div className="tbl-store-size overflow-x-auto">
                            <table className="min-w-full">
                              <thead>
                                <tr className="border-b border-gray-200 dark:border-gray-600">
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Store</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Size</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Rec Units</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">MDQ</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Capacity</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Cap Trim?</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                                {storeSkuDetails.map((detail, index) => (
                                  <tr key={index} className="hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                                    <td className="px-4 py-2 text-sm text-gray-900 dark:text-white">{detail.store_name}</td>
                                    <td className="px-4 py-2 text-sm text-gray-900 dark:text-white">{detail.size}</td>
                                    <td className="px-4 py-2 text-sm font-medium text-teal-600">{detail.rec_units}</td>
                                    <td className="px-4 py-2 text-sm text-gray-900 dark:text-white">{detail.mdq}</td>
                                    <td className="px-4 py-2 text-sm text-gray-900 dark:text-white">{detail.capacity}</td>
                                    <td className="px-4 py-2">
                                      {detail.cap_trim ? (
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200">
                                          Yes
                                        </span>
                                      ) : (
                                        <span className="text-xs text-gray-500 dark:text-gray-400">No</span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Size Totals */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
            Size Allocation Summary
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sizeBreakdown}>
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

        {/* DC Utilization */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">DC Utilization</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={dcUtilization}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {dcUtilization.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
                formatter={(value) => [`${value.toLocaleString()} units`, 'Quantity']}
              />
            </PieChart>
          </ResponsiveContainer>
          
          <div className="mt-4 space-y-2">
            {dcUtilization.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-300">{item.category}</span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {item.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Size Totals Strip */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Size Distribution Tiles</h3>
        
        <div className="bar-size-alloc-remaining grid grid-cols-3 md:grid-cols-6 gap-4">
          {sizeBreakdown.map((size) => (
            <div key={size.size} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-lg font-bold text-gray-900 dark:text-white mb-2">{size.size}</div>
              
              <div className="space-y-2">
                <div className="text-sm">
                  <div className="text-teal-600 font-medium">{size.allocated.toLocaleString()}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">allocated</div>
                </div>
                
                <div className="text-sm">
                  <div className="text-gray-600 dark:text-gray-300">{size.remaining.toLocaleString()}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">remaining</div>
                </div>
              </div>

              <div className="mt-3">
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div 
                    className="bg-teal-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(size.allocated / size.total) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {Math.round((size.allocated / size.total) * 100)}% allocated
                </div>
              </div>

              <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                {size.stores} stores
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScenarioDetail;