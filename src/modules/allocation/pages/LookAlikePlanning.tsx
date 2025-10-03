import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Target, 
  TrendingUp,
  Package,
  BarChart3,
  Calendar,
  Lightbulb,
  AlertCircle
} from 'lucide-react';
import { useNotifications } from '../../../contexts/NotificationContext';

interface ProductSimilarity {
  newSku: string;
  newProduct: string;
  candidateSku: string;
  candidateProduct: string;
  similarity: number;
  similarityFactors: string[];
  benchmarkSTR: number;
  benchmarkAUR: number;
  benchmarkAOV: number;
}

const LookAlikePlanning = () => {
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);
  const [horizonWeeks, setHorizonWeeks] = useState(4);
  const [strPlan, setStrPlan] = useState([
    { week: 1, planned: 78 },
    { week: 2, planned: 72 },
    { week: 3, planned: 68 },
    { week: 4, planned: 65 }
  ]);
  const { addNotification } = useNotifications();

  const productSimilarities: ProductSimilarity[] = [
    {
      newSku: 'SKU-DN-001',
      newProduct: 'Premium Stretch Skinny Jeans',
      candidateSku: 'SKU-DN-REF-001',
      candidateProduct: 'Classic Stretch Skinny Jeans',
      similarity: 94,
      similarityFactors: ['Same silhouette', 'Similar price point', 'Same target demo'],
      benchmarkSTR: 82.5,
      benchmarkAUR: 89.99,
      benchmarkAOV: 127.50
    },
    {
      newSku: 'SKU-DN-001', 
      newProduct: 'Premium Stretch Skinny Jeans',
      candidateSku: 'SKU-DN-REF-002',
      candidateProduct: 'Premium High-Rise Jeans',
      similarity: 87,
      similarityFactors: ['Same brand tier', 'Similar fabric', 'Same season'],
      benchmarkSTR: 76.8,
      benchmarkAUR: 94.99,
      benchmarkAOV: 142.30
    },
    {
      newSku: 'SKU-DN-001',
      newProduct: 'Premium Stretch Skinny Jeans', 
      candidateSku: 'SKU-DN-REF-003',
      candidateProduct: 'Stretch Bootcut Jeans',
      similarity: 78,
      similarityFactors: ['Same fabric tech', 'Similar wash'],
      benchmarkSTR: 71.2,
      benchmarkAUR: 84.99,
      benchmarkAOV: 118.75
    }
  ];

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 90) return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
    if (similarity >= 80) return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200';
    return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200';
  };

  const handleCandidateToggle = (candidateSku: string) => {
    if (selectedCandidates.includes(candidateSku)) {
      setSelectedCandidates(selectedCandidates.filter(sku => sku !== candidateSku));
    } else {
      setSelectedCandidates([...selectedCandidates, candidateSku]);
    }
  };

  const handleStrChange = (week: number, value: number) => {
    setStrPlan(strPlan.map(item => 
      item.week === week ? { ...item, planned: value } : item
    ));
  };

  const handleSavePlan = () => {
    addNotification({
      type: 'success',
      title: 'Plan Saved',
      message: 'Allocation plan configuration has been saved successfully.',
      action: {
        label: 'Continue to Stores',
        onClick: () => {}
      }
    });
  };

  const avgBenchmarkSTR = selectedCandidates.length > 0 
    ? selectedCandidates.reduce((sum, candidateSku) => {
        const candidate = productSimilarities.find(p => p.candidateSku === candidateSku);
        return sum + (candidate?.benchmarkSTR || 0);
      }, 0) / selectedCandidates.length
    : 0;

  const avgSimilarity = selectedCandidates.length > 0
    ? selectedCandidates.reduce((sum, candidateSku) => {
        const candidate = productSimilarities.find(p => p.candidateSku === candidateSku);
        return sum + (candidate?.similarity || 0);
      }, 0) / selectedCandidates.length
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Look Alike & Planning</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            AI-powered similarity analysis and performance planning
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleSavePlan}
            className="btn-save-plan bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <span>Save Plan</span>
          </button>
          <Link
            to="/allocation/scenarios/new/stores"
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <span>Continue to Stores</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* AI Similarity Heatmap */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
          <Sparkles className="w-5 h-5 mr-2 text-purple-600" />
          AI Similarity Analysis
        </h3>

        <div className="space-y-4">
          {productSimilarities.map((match, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{match.candidateProduct}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{match.candidateSku}</div>
                    </div>
                    <div className="text-2xl text-gray-300 dark:text-gray-600">→</div>
                    <div>
                      <div className="font-medium text-teal-700 dark:text-teal-300">{match.newProduct}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{match.newSku}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 mb-4">
                    <div className="text-center">
                      <div className="text-xl font-bold text-gray-900 dark:text-white">{match.benchmarkSTR}%</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Benchmark STR</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-gray-900 dark:text-white">${match.benchmarkAUR}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Avg Unit Retail</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-gray-900 dark:text-white">${match.benchmarkAOV}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Avg Order Value</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {match.similarityFactors.map((factor, i) => (
                      <span key={i} className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200 text-xs px-2 py-1 rounded-full">
                        {factor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getSimilarityColor(match.similarity)}`}>
                      {match.similarity}%
                    </span>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Similarity</div>
                  </div>
                  <button
                    onClick={() => handleCandidateToggle(match.candidateSku)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCandidates.includes(match.candidateSku)
                        ? 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-200'
                        : 'bg-gray-100 text-gray-700 hover:bg-teal-100 dark:bg-gray-700 dark:text-gray-200'
                    }`}
                  >
                    {selectedCandidates.includes(match.candidateSku) ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benchmark Performance Cards */}
      {selectedCandidates.length > 0 && (
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-6 border border-emerald-200 dark:border-emerald-700">
          <h3 className="text-lg font-semibold text-emerald-900 dark:text-emerald-100 mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2" />
            Benchmark Cohort Performance
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-emerald-600">{selectedCandidates.length}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Selected References</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{avgSimilarity.toFixed(1)}%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Avg Similarity</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{avgBenchmarkSTR.toFixed(1)}%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Benchmark STR</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-amber-600">{(avgBenchmarkSTR * 0.95).toFixed(1)}%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Conservative Target</div>
            </div>
          </div>

          <div className="bg-emerald-100 dark:bg-emerald-900/40 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Lightbulb className="w-5 h-5 text-emerald-600 mt-1" />
              <div>
                <div className="font-medium text-emerald-900 dark:text-emerald-100">AI Recommendation</div>
                <div className="text-sm text-emerald-800 dark:text-emerald-200 mt-1">
                  Based on {selectedCandidates.length} similar product(s), we recommend targeting {(avgBenchmarkSTR * 0.95).toFixed(1)}% STR in Week 1, 
                  with {horizonWeeks}-week horizon planning for optimal inventory management.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Planning Horizon & STR Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-blue-600" />
            Planning Horizon
          </h3>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                Horizon: {horizonWeeks} weeks
              </label>
              <input
                type="range"
                min="2"
                max="8"
                value={horizonWeeks}
                onChange={(e) => setHorizonWeeks(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                <span>2 weeks</span>
                <span>4 weeks</span>
                <span>6 weeks</span>
                <span>8 weeks</span>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-3">Horizon Impact Analysis</h4>
              <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                <div className="flex justify-between">
                  <span>Inventory Turn:</span>
                  <span className="font-medium">{(52 / horizonWeeks).toFixed(1)}x</span>
                </div>
                <div className="flex justify-between">
                  <span>Risk Level:</span>
                  <span className="font-medium">{horizonWeeks <= 4 ? 'Low' : horizonWeeks <= 6 ? 'Medium' : 'High'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Forecast Confidence:</span>
                  <span className="font-medium">{Math.max(95 - horizonWeeks * 2, 75)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-emerald-600" />
            Weekly STR Plan
          </h3>

          <div className="space-y-4">
            {strPlan.slice(0, horizonWeeks).map((week) => (
              <div key={week.week} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-12">
                    Week {week.week}
                  </span>
                  <div className="flex-1 max-w-xs">
                    <input
                      type="range"
                      min="50"
                      max="95"
                      value={week.planned}
                      onChange={(e) => handleStrChange(week.week, parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-bold text-teal-600">{week.planned}%</span>
                  <input
                    type="number"
                    value={week.planned}
                    onChange={(e) => handleStrChange(week.week, parseInt(e.target.value))}
                    className="w-16 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    min="50"
                    max="95"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 dark:text-gray-400">Total Horizon STR:</span>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {(strPlan.slice(0, horizonWeeks).reduce((sum, w) => sum + w.planned, 0) / horizonWeeks).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Validation */}
      {selectedCandidates.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2 text-amber-600" />
            Performance Validation
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">Benchmark Cohort</h4>
              <div className="space-y-3">
                {selectedCandidates.map((candidateSku) => {
                  const candidate = productSimilarities.find(p => p.candidateSku === candidateSku);
                  if (!candidate) return null;
                  
                  return (
                    <div key={candidateSku} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {candidate.candidateProduct}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {candidate.similarity}% similar • {candidate.benchmarkSTR}% STR
                        </div>
                      </div>
                      <button
                        onClick={() => handleCandidateToggle(candidateSku)}
                        className="text-red-500 hover:text-red-700 text-xs"
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">Risk Assessment</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Forecast Confidence:</span>
                  <span className="text-sm font-medium text-green-600">91.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Market Risk:</span>
                  <span className="text-sm font-medium text-amber-600">Medium</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Seasonality Factor:</span>
                  <span className="text-sm font-medium text-blue-600">+12%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Competitive Pressure:</span>
                  <span className="text-sm font-medium text-green-600">Low</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">Recommended Actions</h4>
              <div className="space-y-3">
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
                  <div className="text-sm font-medium text-green-900 dark:text-green-100">Conservative Start</div>
                  <div className="text-xs text-green-700 dark:text-green-300">
                    Plan for {(avgBenchmarkSTR * 0.95).toFixed(1)}% Week 1 STR
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                  <div className="text-sm font-medium text-blue-900 dark:text-blue-100">Monitor Closely</div>
                  <div className="text-xs text-blue-700 dark:text-blue-300">
                    Track daily performance vs benchmark
                  </div>
                </div>
                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3">
                  <div className="text-sm font-medium text-amber-900 dark:text-amber-100">Scale Strategy</div>
                  <div className="text-xs text-amber-700 dark:text-amber-300">
                    Prepare rapid scale if overperforming
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Planning Summary */}
      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Planning Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-teal-600">{selectedCandidates.length}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Reference Products</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">{avgSimilarity.toFixed(1)}%</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Avg Similarity</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">{horizonWeeks}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Weeks Horizon</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-emerald-600">{avgBenchmarkSTR.toFixed(1)}%</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Target STR</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-amber-600">
              {(strPlan.slice(0, horizonWeeks).reduce((sum, w) => sum + w.planned, 0) / horizonWeeks).toFixed(1)}%
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Planned Avg STR</div>
          </div>
        </div>

        {selectedCandidates.length === 0 && (
          <div className="text-center py-8">
            <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <div className="text-gray-500 dark:text-gray-400">
              Select benchmark products to generate performance targets and planning recommendations
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LookAlikePlanning;