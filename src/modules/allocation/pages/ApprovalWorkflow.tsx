import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  MessageSquare, 
  Clock,
  AlertTriangle,
  TrendingUp,
  Package,
  BarChart3
} from 'lucide-react';
import { useNotifications } from '../../../contexts/NotificationContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ApprovalWorkflow = () => {
  const { id } = useParams();
  const [comment, setComment] = useState('');
  const [approvalAction, setApprovalAction] = useState<'approve' | 'reject' | null>(null);
  const { addNotification } = useNotifications();

  const scenarioData = {
    id: 'SC-2024-001',
    name: 'Spring Collection Launch - Premium Denim',
    createdBy: 'Sarah Chen',
    submittedAt: '2024-01-15T16:30:00Z',
    totalInvestment: 347000,
    expectedWeek1STR: '78-85%',
    riskScore: 'Low',
    totalUnits: 12500,
    totalStores: 89,
    dcRemaining: 2400
  };

  const comparisonData = [
    { metric: 'Units', scenario: 12500, baseline: 11200, variance: 11.6 },
    { metric: 'Stores', scenario: 89, baseline: 95, variance: -6.3 },
    { metric: 'Coverage', scenario: 16.8, baseline: 14.2, variance: 18.3 },
    { metric: 'Investment', scenario: 347, baseline: 312, variance: 11.2 }
  ];

  const riskFactors = [
    {
      type: 'info',
      title: 'Seasonal Demand Pattern',
      description: 'Spring denim typically shows 15-20% higher STR in week 2-3',
      impact: 'Positive'
    },
    {
      type: 'warning', 
      title: 'New SKU Risk',
      description: '2 SKUs have no historical performance data',
      impact: 'Monitor'
    },
    {
      type: 'info',
      title: 'Market Conditions',
      description: 'Competitor pricing 8% higher, favorable positioning',
      impact: 'Positive'
    }
  ];

  const handleApproval = async (action: 'approve' | 'reject') => {
    setApprovalAction(action);
    
    // Simulate API call
    setTimeout(() => {
      addNotification({
        type: action === 'approve' ? 'success' : 'warning',
        title: action === 'approve' ? 'Scenario Approved' : 'Scenario Rejected',
        message: `"${scenarioData.name}" has been ${action}d successfully.`,
        action: {
          label: 'View Details',
          onClick: () => {}
        }
      });
      setApprovalAction(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link 
            to={`/allocation/scenarios/${id}`}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Approval Review</h1>
            <p className="text-gray-600 dark:text-gray-300">
              {scenarioData.name} • Submitted by {scenarioData.createdBy}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-amber-500" />
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Submitted {new Date(scenarioData.submittedAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Scenario vs Baseline Comparison */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
          Scenario vs Baseline Performance
        </h3>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="metric" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
              formatter={(value, name) => [`${value}${name === 'scenario' || name === 'baseline' ? (typeof value === 'number' && value < 100 ? ' days' : '') : '%'}`, name === 'scenario' ? 'Scenario' : name === 'baseline' ? 'Baseline' : 'Variance']}
            />
            <Bar dataKey="scenario" fill="#059669" name="scenario" />
            <Bar dataKey="baseline" fill="#3b82f6" name="baseline" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Total Investment</div>
            <Package className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">${scenarioData.totalInvestment.toLocaleString()}</div>
          <div className="text-sm text-emerald-600">+11.2% vs baseline</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Expected Week 1 STR</div>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-600">{scenarioData.expectedWeek1STR}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">confidence band</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">Risk Assessment</div>
            <AlertTriangle className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-green-600">{scenarioData.riskScore}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">risk level</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-500 dark:text-gray-400">DC Remaining</div>
            <div className="w-5 h-5 bg-amber-100 dark:bg-amber-900/30 rounded flex items-center justify-center">
              <span className="text-amber-600 text-xs font-bold">DC</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-amber-600">{scenarioData.dcRemaining.toLocaleString()}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">units left</div>
        </div>
      </div>

      {/* Risk Factors */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2 text-amber-600" />
          Risk Assessment & Market Conditions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {riskFactors.map((factor, index) => (
            <div key={index} className={`border rounded-lg p-4 ${
              factor.type === 'warning' 
                ? 'border-amber-200 bg-amber-50 dark:border-amber-700 dark:bg-amber-900/20'
                : 'border-blue-200 bg-blue-50 dark:border-blue-700 dark:bg-blue-900/20'
            }`}>
              <div className={`font-medium mb-2 ${
                factor.type === 'warning' 
                  ? 'text-amber-900 dark:text-amber-100'
                  : 'text-blue-900 dark:text-blue-100'
              }`}>
                {factor.title}
              </div>
              <div className={`text-sm mb-2 ${
                factor.type === 'warning'
                  ? 'text-amber-700 dark:text-amber-200'
                  : 'text-blue-700 dark:text-blue-200'
              }`}>
                {factor.description}
              </div>
              <div className={`text-xs font-medium ${
                factor.impact === 'Positive' ? 'text-green-600 dark:text-green-400' :
                factor.impact === 'Monitor' ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'
              }`}>
                Impact: {factor.impact}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comments & Approval Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <MessageSquare className="w-5 h-5 mr-2 text-gray-600" />
            Approval Comments
          </h3>
          
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add your review comments (optional)..."
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500 resize-none"
            rows={4}
          />

          <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Comments will be visible to scenario creator and stakeholders
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Final Decision</h3>
          
          <div className="space-y-4">
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">Recommendation: Approve</h4>
              <ul className="space-y-1 text-sm text-green-700 dark:text-green-300">
                <li>• Strong historical performance indicators</li>
                <li>• Conservative allocation strategy</li>
                <li>• Low risk profile with positive market conditions</li>
              </ul>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => handleApproval('reject')}
                disabled={approvalAction !== null}
                className="btn-reject flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-4 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
              >
                {approvalAction === 'reject' ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <XCircle className="w-5 h-5" />
                    <span>Reject</span>
                  </>
                )}
              </button>
              
              <button
                onClick={() => handleApproval('approve')}
                disabled={approvalAction !== null}
                className="btn-approve flex-1 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white px-4 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
              >
                {approvalAction === 'approve' ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Approve Scenario</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApprovalWorkflow;