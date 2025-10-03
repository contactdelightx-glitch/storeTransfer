import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Calendar, 
  Package, 
  Store, 
  Target,
  Sparkles,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { useNotifications } from '../../../contexts/NotificationContext';

const CreateScenario = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    storeCategory: '',
    sourceWarehouse: '',
    planningHorizon: '28',
    brand: '',
    season: '',
    targetServiceLevel: '95'
  });
  
  const [aiSuggestions, setAiSuggestions] = useState([
    {
      sku: 'SKU-BS-001',
      product: 'Cotton Basic Tee - Black',
      reason: 'Low coverage (3.2 days) • High demand spike',
      confidence: 94,
      urgency: 'High'
    },
    {
      sku: 'SKU-DN-005',
      product: 'Stretch Skinny Jeans - Indigo',
      reason: 'Below safety stock • Seasonal trend up',
      confidence: 87,
      urgency: 'Medium'
    },
    {
      sku: 'SKU-SW-012',
      product: 'Merino Cardigan - Cream',
      reason: 'Promotional spike detected',
      confidence: 78,
      urgency: 'Low'
    }
  ]);

  const [selectedSuggestions, setSelectedSuggestions] = useState<string[]>([]);
  const { addNotification } = useNotifications();

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleRunAI = () => {
    addNotification({
      type: 'info',
      title: 'AI Analysis Running',
      message: 'Analyzing products needing replenishment...',
      duration: 3000
    });
  };

  const handleCreateScenario = () => {
    addNotification({
      type: 'success',
      title: 'Scenario Created',
      message: `"${formData.name}" has been created successfully.`,
      action: {
        label: 'View Scenario',
        onClick: () => {}
      }
    });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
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

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create Replenishment Scenario</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-1">
          Set up a new replenishment plan with AI-powered recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuration Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <Target className="w-5 h-5 mr-2 text-emerald-600" />
              Scenario Configuration
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Scenario Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Q1 Core Basics Replenishment"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Product Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Select category</option>
                  <option value="basics">Basics</option>
                  <option value="denim">Denim</option>
                  <option value="accessories">Accessories</option>
                  <option value="outerwear">Outerwear</option>
                  <option value="activewear">Activewear</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Store Category
                </label>
                <select
                  value={formData.storeCategory}
                  onChange={(e) => handleInputChange('storeCategory', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">All stores</option>
                  <option value="flagship">Flagship</option>
                  <option value="core">Core</option>
                  <option value="outlet">Outlet</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Source Warehouse
                </label>
                <select
                  value={formData.sourceWarehouse}
                  onChange={(e) => handleInputChange('sourceWarehouse', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Select warehouse</option>
                  <option value="DC-EAST">DC East</option>
                  <option value="DC-WEST">DC West</option>
                  <option value="DC-CENTRAL">DC Central</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Planning Horizon (Days)
                </label>
                <select
                  value={formData.planningHorizon}
                  onChange={(e) => handleInputChange('planningHorizon', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="14">14 days</option>
                  <option value="21">21 days</option>
                  <option value="28">28 days</option>
                  <option value="42">42 days</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Brand Filter
                </label>
                <select
                  value={formData.brand}
                  onChange={(e) => handleInputChange('brand', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">All brands</option>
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
                  value={formData.season}
                  onChange={(e) => handleInputChange('season', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">All seasons</option>
                  <option value="spring-2024">Spring 2024</option>
                  <option value="summer-2024">Summer 2024</option>
                  <option value="fall-2024">Fall 2024</option>
                </select>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={handleRunAI}
                className="btn-run-ai-match w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
              >
                <Sparkles className="w-5 h-5" />
                <span>Run AI Replenishment Analysis</span>
              </button>
            </div>
          </div>
        </div>

        {/* AI Suggestions Panel */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-purple-600" />
              AI Suggestions
            </h3>
            
            {aiSuggestions.length === 0 ? (
              <div className="text-center py-8">
                <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Run AI analysis to get product recommendations
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {aiSuggestions.map((suggestion) => (
                  <div
                    key={suggestion.sku}
                    className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:border-emerald-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {suggestion.product}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {suggestion.sku}
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(suggestion.urgency)}`}>
                        {suggestion.urgency}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                      {suggestion.reason}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Confidence: {suggestion.confidence}%
                      </span>
                      <button
                        onClick={() => {
                          if (selectedSuggestions.includes(suggestion.sku)) {
                            setSelectedSuggestions(selectedSuggestions.filter(s => s !== suggestion.sku));
                          } else {
                            setSelectedSuggestions([...selectedSuggestions, suggestion.sku]);
                          }
                        }}
                        className={`text-xs px-3 py-1 rounded transition-colors ${
                          selectedSuggestions.includes(suggestion.sku)
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200'
                            : 'bg-gray-100 text-gray-700 hover:bg-emerald-100 dark:bg-gray-700 dark:text-gray-200'
                        }`}
                      >
                        {selectedSuggestions.includes(suggestion.sku) ? 'Selected' : 'Select'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {selectedSuggestions.length > 0 && (
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-6 border border-emerald-200 dark:border-emerald-700">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-emerald-900 dark:text-emerald-100">
                  Selected Products
                </h4>
                <span className="text-sm text-emerald-600 dark:text-emerald-400">
                  {selectedSuggestions.length} products
                </span>
              </div>
              
              <button
                onClick={handleCreateScenario}
                disabled={!formData.name || !formData.category}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
              >
                <span>Create Scenario</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Planning Parameters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
          <Calendar className="w-5 h-5 mr-2 text-blue-600" />
          Planning Parameters
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Target Service Level
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="90"
                  max="99"
                  value={formData.targetServiceLevel}
                  onChange={(e) => handleInputChange('targetServiceLevel', e.target.value)}
                  className="flex-1"
                />
                <span className="text-sm font-medium text-gray-900 dark:text-white w-12">
                  {formData.targetServiceLevel}%
                </span>
              </div>
            </div>

            <div className="text-sm text-gray-500 dark:text-gray-400">
              Higher service levels reduce stockouts but increase inventory costs
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Package className="w-4 h-4 text-blue-600 mr-2" />
                <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  Lead Time Analysis
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-blue-700 dark:text-blue-300">Avg Lead Time:</span>
                  <span className="font-medium">3.2 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-700 dark:text-blue-300">Variability:</span>
                  <span className="font-medium">± 1.1 days</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 mr-2" />
                <span className="text-sm font-medium text-amber-900 dark:text-amber-100">
                  Forecast Confidence
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-amber-700 dark:text-amber-300">7-Day:</span>
                  <span className="font-medium">92%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-700 dark:text-amber-300">28-Day:</span>
                  <span className="font-medium">84%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Preview */}
      {formData.name && formData.category && (
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Scenario Preview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-emerald-600">{selectedSuggestions.length}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Products</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">245</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Stores</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{formData.planningHorizon}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Days Horizon</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-600">{formData.targetServiceLevel}%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Service Level</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateScenario;