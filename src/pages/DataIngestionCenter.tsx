import React, { useState } from 'react';
import { 
  Database, 
  Upload, 
  Download, 
  Play, 
  Pause, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  MoreVertical,
  Settings,
  RefreshCw,
  FileText,
  Cloud,
  Calendar
} from 'lucide-react';
import { useNotifications } from '../contexts/NotificationContext';

interface Dataset {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'error' | 'pending' | 'disabled';
  lastRun: string;
  rowCount: number;
  errors: number;
  nextRun?: string;
  frequency: string;
}

interface Pipeline {
  id: string;
  name: string;
  source: string;
  destination: string;
  status: 'running' | 'success' | 'failed' | 'scheduled';
  lastRun: string;
  duration: string;
  rowsProcessed: number;
}

const DataIngestionCenter = () => {
  const [activeTab, setActiveTab] = useState<'datasets' | 'pipelines' | 'automations'>('datasets');
  const [selectedDatasets, setSelectedDatasets] = useState<string[]>([]);
  const { addNotification } = useNotifications();

  const mockDatasets: Dataset[] = [
    {
      id: 'product-master',
      name: 'Product Master',
      description: 'SKU attributes, pricing, size groups, launch dates',
      status: 'active',
      lastRun: '2024-01-16T06:00:00Z',
      rowCount: 45689,
      errors: 0,
      nextRun: '2024-01-17T06:00:00Z',
      frequency: 'Daily'
    },
    {
      id: 'store-master',
      name: 'Store Master', 
      description: 'Store locations, clusters, grades, capacity',
      status: 'active',
      lastRun: '2024-01-16T06:15:00Z',
      rowCount: 1247,
      errors: 0,
      nextRun: '2024-01-17T06:15:00Z',
      frequency: 'Daily'
    },
    {
      id: 'sales-history',
      name: 'Sales History',
      description: 'Daily sales by store and SKU',
      status: 'active',
      lastRun: '2024-01-16T07:30:00Z',
      rowCount: 2456789,
      errors: 12,
      nextRun: '2024-01-17T07:30:00Z',
      frequency: 'Daily'
    },
    {
      id: 'forecast-data',
      name: 'Demand Forecast',
      description: 'AI-generated demand predictions by SKU and store',
      status: 'pending',
      lastRun: '2024-01-15T20:00:00Z',
      rowCount: 567234,
      errors: 0,
      nextRun: '2024-01-16T20:00:00Z',
      frequency: 'Weekly'
    },
    {
      id: 'dc-inventory',
      name: 'DC Inventory Snapshot',
      description: 'Distribution center stock levels',
      status: 'error',
      lastRun: '2024-01-16T05:45:00Z',
      rowCount: 23456,
      errors: 156,
      frequency: 'Daily'
    },
    {
      id: 'store-capacity',
      name: 'Store Capacity',
      description: 'Floor capacity and fixture constraints by store',
      status: 'active',
      lastRun: '2024-01-15T23:30:00Z',
      rowCount: 1247,
      errors: 0,
      frequency: 'Weekly'
    }
  ];

  const mockPipelines: Pipeline[] = [
    {
      id: 'daily-refresh',
      name: 'Daily Master Data Refresh',
      source: 'ERP System',
      destination: 'RetailFlow DW',
      status: 'success',
      lastRun: '2024-01-16T06:00:00Z',
      duration: '12 min',
      rowsProcessed: 47000
    },
    {
      id: 'forecast-update',
      name: 'Weekly Forecast Update',
      source: 'ML Platform',
      destination: 'Forecast Tables',
      status: 'scheduled',
      lastRun: '2024-01-15T20:00:00Z',
      duration: '45 min',
      rowsProcessed: 567000
    },
    {
      id: 'inventory-sync',
      name: 'Inventory Sync',
      source: 'WMS',
      destination: 'Inventory Tables',
      status: 'failed',
      lastRun: '2024-01-16T05:45:00Z',
      duration: '8 min',
      rowsProcessed: 0
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
      case 'failed':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'pending':
      case 'scheduled':
        return <Clock className="w-5 h-5 text-amber-500" />;
      case 'running':
        return <RefreshCw className="w-5 h-5 text-blue-500 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'success':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
      case 'error':
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200';
      case 'pending':
      case 'scheduled':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200';
      case 'running':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const handleRunPipeline = (pipelineId: string) => {
    addNotification({
      type: 'info',
      title: 'Pipeline Started',
      message: `Pipeline "${pipelineId}" is now running.`,
      duration: 3000
    });
  };

  const handleUploadDataset = (datasetId: string) => {
    addNotification({
      type: 'success',
      title: 'Upload Started',
      message: 'File upload and validation in progress.',
      duration: 3000
    });
  };

  const totalDatasets = mockDatasets.length;
  const activeDatasets = mockDatasets.filter(d => d.status === 'active').length;
  const datasetsWithErrors = mockDatasets.filter(d => d.errors > 0).length;
  const totalRows = mockDatasets.reduce((sum, d) => sum + d.rowCount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Data Ingestion & Automation Center</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Manage data pipelines, uploads, and automations for the entire platform
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
            <Settings className="w-4 h-4" />
            <span>Configure</span>
          </button>
          <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg text-sm font-medium flex items-center space-x-2">
            <Upload className="w-4 h-4" />
            <span>New Upload</span>
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{totalDatasets}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Datasets</div>
            </div>
            <Database className="w-8 h-8 text-gray-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-green-600">{activeDatasets}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Active Datasets</div>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-red-600">{datasetsWithErrors}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">With Errors</div>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-600">{(totalRows / 1000000).toFixed(1)}M</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Rows</div>
            </div>
            <FileText className="w-8 h-8 text-blue-400" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6">
            {[
              { key: 'datasets', label: 'Datasets', icon: Database },
              { key: 'pipelines', label: 'Pipelines', icon: RefreshCw },
              { key: 'automations', label: 'Cloud Automations', icon: Cloud }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`py-4 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === key
                    ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'datasets' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Dataset Status</h3>
                <button className="text-sm text-teal-600 hover:text-teal-700 dark:text-teal-400">
                  Refresh All
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockDatasets.map((dataset) => (
                  <div key={dataset.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white">{dataset.name}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{dataset.description}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(dataset.status)}
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Rows:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{dataset.rowCount.toLocaleString()}</span>
                      </div>
                      {dataset.errors > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Errors:</span>
                          <span className="font-medium text-red-600">{dataset.errors}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Last Run:</span>
                        <span className="text-gray-600 dark:text-gray-300">
                          {new Date(dataset.lastRun).toLocaleDateString()}
                        </span>
                      </div>
                      {dataset.nextRun && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Next Run:</span>
                          <span className="text-gray-600 dark:text-gray-300">
                            {new Date(dataset.nextRun).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(dataset.status)}`}>
                        {dataset.status}
                      </span>
                      <button
                        onClick={() => handleUploadDataset(dataset.id)}
                        className="text-xs text-teal-600 hover:text-teal-700 dark:text-teal-400 font-medium"
                      >
                        Upload New
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pipelines' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Data Pipelines</h3>
                <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2">
                  <Play className="w-4 h-4" />
                  <span>Run All</span>
                </button>
              </div>

              <div className="space-y-3">
                {mockPipelines.map((pipeline) => (
                  <div key={pipeline.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div className="font-medium text-gray-900 dark:text-white">{pipeline.name}</div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(pipeline.status)}`}>
                            {getStatusIcon(pipeline.status)}
                            <span className="ml-1">{pipeline.status}</span>
                          </span>
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {pipeline.source} → {pipeline.destination}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-2">
                          <span>Last run: {new Date(pipeline.lastRun).toLocaleDateString()}</span>
                          <span>Duration: {pipeline.duration}</span>
                          <span>Rows: {pipeline.rowsProcessed.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleRunPipeline(pipeline.id)}
                          className="p-2 text-gray-400 hover:text-teal-600 transition-colors"
                        >
                          <Play className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Settings className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'automations' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Cloud Automations</h3>
                <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2">
                  <Cloud className="w-4 h-4" />
                  <span>New Automation</span>
                </button>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-700">
                <div className="flex items-start space-x-3">
                  <Cloud className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Cloud Storage Integration</h4>
                    <p className="text-blue-700 dark:text-blue-200 text-sm mb-4">
                      Set up automated ingestion from S3, GCS, or Azure Blob Storage with real-time triggers and transformation pipelines.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="font-medium text-blue-900 dark:text-blue-100">Supported Formats</div>
                        <div className="text-blue-700 dark:text-blue-200">CSV, Excel, Parquet, JSON</div>
                      </div>
                      <div>
                        <div className="font-medium text-blue-900 dark:text-blue-100">Triggers</div>
                        <div className="text-blue-700 dark:text-blue-200">Schedule, File events, Webhooks</div>
                      </div>
                      <div>
                        <div className="font-medium text-blue-900 dark:text-blue-100">Security</div>
                        <div className="text-blue-700 dark:text-blue-200">KMS encryption, OAuth/STS</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 border border-purple-200 dark:border-purple-700">
                <div className="flex items-start space-x-3">
                  <Calendar className="w-6 h-6 text-purple-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">Automated Scheduling</h4>
                    <p className="text-purple-700 dark:text-purple-200 text-sm mb-4">
                      Configure cron-based schedules for regular data refreshes with dependency management and failure recovery.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-medium text-purple-900 dark:text-purple-100">Schedule Options</div>
                        <div className="text-purple-700 dark:text-purple-200">Hourly, Daily, Weekly, Custom cron</div>
                      </div>
                      <div>
                        <div className="font-medium text-purple-900 dark:text-purple-100">Notifications</div>
                        <div className="text-purple-700 dark:text-purple-200">Email, Slack, Teams webhooks</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Job Monitor (Admin only) */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Job Runs</h3>
          <div className="flex space-x-2">
            <button className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
              View All
            </button>
            <button className="text-sm text-teal-600 hover:text-teal-700 dark:text-teal-400">
              Refresh
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Job
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Started
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Rows Processed
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {mockPipelines.map((pipeline) => (
                <tr key={pipeline.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{pipeline.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{pipeline.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(pipeline.status)}`}>
                      {getStatusIcon(pipeline.status)}
                      <span className="ml-1">{pipeline.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {new Date(pipeline.lastRun).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {pipeline.duration}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {pipeline.rowsProcessed.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button className="text-teal-600 hover:text-teal-700 dark:text-teal-400">
                        <Play className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-700 dark:text-gray-400">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataIngestionCenter;