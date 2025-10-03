import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Grid3X3, 
  Table, 
  Plus, 
  Sparkles,
  ShoppingCart,
  ArrowRight,
  Package,
  Star,
  TrendingUp,
  Database,
  ExternalLink
} from 'lucide-react';
import { useNotifications } from '../../../contexts/NotificationContext';

interface Product {
  sku_id: string;
  style_id: string;
  style_desc: string;
  brand: string;
  category: string;
  season: string;
  size_group_id: string;
  pack_size: number;
  MRP: number;
  available_qty: number;
  planned_launch_date: string;
  priority: 'High' | 'Medium' | 'Low';
}

const ProductSelector = () => {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    brand: 'all',
    season: 'all',
    priceRange: 'all'
  });
  const { addNotification } = useNotifications();

  const mockProducts: Product[] = [
    {
      sku_id: 'SKU-DN-001',
      style_id: 'STY-Premium-Denim-01',
      style_desc: 'Premium Stretch Skinny Jeans',
      brand: 'Urban Elite',
      category: 'Denim',
      season: 'Spring 2024',
      size_group_id: 'SG-Women-Denim',
      pack_size: 12,
      MRP: 89.99,
      available_qty: 2400,
      planned_launch_date: '2024-02-15',
      priority: 'High'
    },
    {
      sku_id: 'SKU-TS-002',
      style_id: 'STY-Cotton-Tee-02',
      style_desc: 'Organic Cotton Basic Tee',
      brand: 'EcoWear',
      category: 'Tops',
      season: 'Spring 2024',
      size_group_id: 'SG-Unisex-Tops',
      pack_size: 24,
      MRP: 24.99,
      available_qty: 5600,
      planned_launch_date: '2024-02-01',
      priority: 'Medium'
    },
    {
      sku_id: 'SKU-SW-003',
      style_id: 'STY-Merino-Cardigan-03',
      style_desc: 'Merino Wool Button Cardigan',
      brand: 'Luxe Knits',
      category: 'Sweaters',
      season: 'Spring 2024',
      size_group_id: 'SG-Women-Sweaters',
      pack_size: 8,
      MRP: 159.99,
      available_qty: 800,
      planned_launch_date: '2024-03-01',
      priority: 'High'
    }
  ];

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

  const handleAddToBasket = (skuId: string) => {
    if (!selectedProducts.includes(skuId)) {
      setSelectedProducts([...selectedProducts, skuId]);
      addNotification({
        type: 'success',
        title: 'Product Added',
        message: 'Product added to selection basket',
        duration: 2000
      });
    }
  };

  const handleRunAILookAlike = () => {
    if (selectedProducts.length === 0) {
      addNotification({
        type: 'warning',
        title: 'No Products Selected',
        message: 'Please select at least one product to run AI analysis.',
        duration: 3000
      });
      return;
    }
    
    addNotification({
      type: 'info',
      title: 'AI Analysis Running',
      message: 'Finding similar products based on your selection...',
      duration: 3000
    });
  };

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.style_desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku_id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Product Selection</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Choose products for your allocation scenario
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {selectedProducts.length > 0 && (
            <div className="bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-200 px-4 py-2 rounded-lg flex items-center space-x-2">
              <ShoppingCart className="w-4 h-4" />
              <span className="font-medium">{selectedProducts.length} selected</span>
            </div>
          )}
          <Link
            to="/data-ingestion"
            className="flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <Database className="w-4 h-4" />
            <span>Data Center</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
          <Link
            to="/allocation/scenarios/new/planning"
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <span>Continue to Planning</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Search Products
            </label>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, SKU, brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="filter-product pl-10 pr-4 py-2 w-full text-sm bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:text-white"
              />
            </div>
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
              <option value="activewear">Activewear</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Brand
            </label>
            <select
              value={filters.brand}
              onChange={(e) => setFilters({...filters, brand: e.target.value})}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Brands</option>
              <option value="urban-elite">Urban Elite</option>
              <option value="ecowear">EcoWear</option>
              <option value="luxe-knits">Luxe Knits</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Season
            </label>
            <select
              value={filters.season}
              onChange={(e) => setFilters({...filters, season: e.target.value})}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Seasons</option>
              <option value="spring-2024">Spring 2024</option>
              <option value="summer-2024">Summer 2024</option>
              <option value="fall-2024">Fall 2024</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleRunAILookAlike}
              className="btn-run-ai-match bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Similar</span>
            </button>
            
            <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 text-teal-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded-md ${viewMode === 'table' ? 'bg-white dark:bg-gray-600 text-teal-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Table className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Data Source Note */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-700">
        <div className="flex items-start space-x-3">
          <Database className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-blue-900 dark:text-blue-100">
              Products sourced from PRODUCT_MASTER
            </div>
            <div className="text-sm text-blue-700 dark:text-blue-200 mt-1">
              Last updated: Jan 16, 2024 06:00 AM • 45,689 products available
              <Link 
                to="/data-ingestion" 
                className="ml-2 text-blue-600 hover:text-blue-700 font-medium underline"
              >
                Manage data →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid/Table */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.sku_id}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow elevation-card"
            >
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                <Package className="w-16 h-16 text-gray-400" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(product.priority)}`}>
                    <Star className="w-3 h-3 mr-1" />
                    {product.priority}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {product.style_desc}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {product.brand} • {product.season}
                </p>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">SKU:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{product.sku_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">MRP:</span>
                    <span className="font-medium text-gray-900 dark:text-white">${product.MRP}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">Available:</span>
                    <span className="font-medium text-green-600">{product.available_qty.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">Pack Size:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{product.pack_size}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleAddToBasket(product.sku_id)}
                  disabled={selectedProducts.includes(product.sku_id)}
                  className={`w-full px-4 py-2 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors ${
                    selectedProducts.includes(product.sku_id)
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-200 cursor-not-allowed'
                      : 'bg-teal-600 hover:bg-teal-700 text-white hover-glow'
                  }`}
                >
                  {selectedProducts.includes(product.sku_id) ? (
                    <span>Added to Basket</span>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Add to Basket</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden elevation-card">
          <div className="tbl-products">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700 table-sticky-header">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Brand
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Season
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    MRP
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Available Qty
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredProducts.map((product) => (
                  <tr key={product.sku_id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center mr-3">
                          <Package className="w-5 h-5 text-gray-400" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {product.style_desc}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {product.sku_id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {product.brand}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {product.season}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      ${product.MRP}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-medium">
                      {product.available_qty.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(product.priority)}`}>
                        {product.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleAddToBasket(product.sku_id)}
                        disabled={selectedProducts.includes(product.sku_id)}
                        className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                          selectedProducts.includes(product.sku_id)
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-200 cursor-not-allowed'
                            : 'bg-teal-600 hover:bg-teal-700 text-white'
                        }`}
                      >
                        {selectedProducts.includes(product.sku_id) ? 'Added' : 'Add'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Selection Basket Sidebar */}
      {selectedProducts.length > 0 && (
        <div className="fixed right-6 top-1/2 transform -translate-y-1/2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-6 animate-slide-in elevation-modal">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Selection Basket</h3>
            <span className="bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-200 text-xs px-2 py-1 rounded-full">
              {selectedProducts.length} items
            </span>
          </div>
          
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {selectedProducts.map((skuId) => {
              const product = mockProducts.find(p => p.sku_id === skuId);
              if (!product) return null;
              
              return (
                <div key={skuId} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {product.style_desc}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {product.brand} • {product.available_qty.toLocaleString()} units
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProducts(selectedProducts.filter(id => id !== skuId))}
                    className="text-red-500 hover:text-red-700 text-xs"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
            <button
              onClick={handleRunAILookAlike}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Run AI Analysis</span>
            </button>
            
            <Link
              to="/allocation/scenarios/new/planning"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
            >
              <span>Continue to Planning</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No products found</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Try adjusting your search filters or check the Data Ingestion Center for product updates
          </p>
          <Link
            to="/data-ingestion"
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center space-x-2"
          >
            <Database className="w-5 h-5" />
            <span>Go to Data Center</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProductSelector;