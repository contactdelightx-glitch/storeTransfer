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
  Store
} from 'lucide-react';
import { useNotifications } from '../../../contexts/NotificationContext';

const ApprovalWorkflow = () => {
  const { id } = useParams();
  const [comment, setComment] = useState('');
  const [approvalAction, setApprovalAction] = useState<'approve' | 'reject' | null>(null);
  const { addNotification } = useNotifications();

  const scenarioData = {
    id: 'REP-2024-001',
    name: 'Q1 Core Basics Replenishment',
    createdBy: 'Anna Johnson',
    submittedAt: '2024-01-16T14:30:00Z',
    totalInvestment: 485000,
    expectedROI: 18.2,
    riskScore: 'Medium',
    totalUnits: 18500,
    storeCount: 245
  };

  const riskFactors = [
    {
      type: 'warning',
      title: 'High Demand Variance',
      description: '3 SKUs show >20% forecast variance in past 4 weeks',
      impact: 'Medium',
      recommendation: 'Consider reducing quantity by 10% for volatile SKUs'
    },
    {
      type: 'info',
      title: 'Seasonal Trend',
      description: 'Valentine\'s Day promotional period may increase demand',
      impact: 'Low',
      recommendation: 'Monitor first week performance closely'
    }
  ];

  const comparisonMetrics = [
    { label: 'Total Investment', scenario: '$485K', baseline: '$420K', variance: '+15.5%', status: 'warning' },
    { label: 'Expected ROI', scenario: '18.2%', baseline: '16.8%', variance: '+1.4%', status: 'positive' },
    { label: 'Service Level', scenario: '95.2%', baseline: '92.1%', variance: '+3.1%', status: 'positive' },
    { label: 'Coverage Days', scenario: '21.4', baseline: '18.7', variance: '+2.7 days', status: 'positive' }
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

  const getVarianceColor = (status: string) => {
    switch (status) {
      case 'positive':
        return 'text-green-600 dark:text-green-400';
      case 'warning':
        return 'text-amber-600 dark:text-amber-400';
      case 'negative':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link 
            to={`/replenishment/scenarios/${id}`}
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
          <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
          Scenario vs Baseline
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {comparisonMetrics.map((metric) => (
            <div key={metric.label} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">{metric.label}</div>
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Scenario:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{metric.scenario}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Baseline:</span>
                  <span className="text-sm text-gray-600 dark:text-gray-300">{metric.baseline}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-600">
                  <span className="text-xs text-gray-400">Variance:</span>
                  <span className={`text-sm font-medium ${getVarianceColor(metric.status)}`}>
                    {metric.variance}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Assessment */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2 text-amber-600" />
          Risk Assessment
        </h3>

        <div className="space-y-4">
          {riskFactors.map((risk, index) => (
            <div key={index} className={`border rounded-lg p-4 ${
              risk.type === 'warning' 
                ? 'border-amber-200 bg-amber-50 dark:border-amber-700 dark:bg-amber-900/20'
                : 'border-blue-200 bg-blue-50 dark:border-blue-700 dark:bg-blue-900/20'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className={`font-medium mb-1 ${
                    risk.type === 'warning' 
                      ? 'text-amber-900 dark:text-amber-100'
                      : 'text-blue-900 dark:text-blue-100'
                  }`}>
                    {risk.title}
                  </div>
                  <div className={`text-sm mb-2 ${
                    risk.type === 'warning'
                      ? 'text-amber-700 dark:text-amber-200'
                      : 'text-blue-700 dark:text-blue-200'
                  }`}>
                    {risk.description}
                  </div>
                  <div className={`text-xs ${
                    risk.type === 'warning'
                      ? 'text-amber-600 dark:text-amber-300'
                      : 'text-blue-600 dark:text-blue-300'
                  }`}>
                    Recommendation: {risk.recommendation}
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  risk.impact === 'Medium' 
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200'
                }`}>
                  {risk.impact} Impact
                </span>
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
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 resize-none"
            rows={4}
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Final Review</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Total Investment:</span>
              <span className="font-bold text-gray-900 dark:text-white">${scenarioData.totalInvestment.toLocaleString()}</span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Expected ROI:</span>
              <span className="font-bold text-green-600">{scenarioData.expectedROI}%</span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Risk Level:</span>
              <span className="font-bold text-amber-600">{scenarioData.riskScore}</span>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex space-x-3">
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
                className="btn-approve flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white px-4 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
              >
                {approvalAction === 'approve' ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Approve</span>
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