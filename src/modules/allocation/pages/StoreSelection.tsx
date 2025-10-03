import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Search, 
  Filter,
  CheckSquare,
  Square,
  MapPin,
  Building,
  Star,
  Target,
  TrendingUp
} from 'lucide-react';
import { useNotifications } from '../../../contexts/NotificationContext';

interface Store {
  store_id: string;
  name: string;
  cluster: string;
  region: string;
  grade: string;
  capacity: number;
  mdq: number;
  eligibility: boolean;
  pastLaunchSTR: number;
  projected_coverage: number;
}

const StoreSelection = () => {
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [filters, setFilters] = useState({
    cluster: 'all',
    region: 'all',
    grade: 'all',
    eligibility: 'all'
  });
  const { addNotification } = useNotifications();

  const mockStores: Store[] = [
    {
      store_id: 'ST-001',
      name: 'Downtown Flagship',
      cluster: 'Urban Core',
      region: 'Northeast',
      grade: 'A+',
      capacity: 2500,
      mdq: 200,
      eligibility: true,
      pastLaunchSTR: 89.2,
      projected_coverage: 94.1
    },
    {
      store_id: 'ST-002',
      name: 'Westside Mall',
      cluster: 'Suburban',
      region: 'West',
      grade: 'A',
      capacity: 1800,
      mdq: 150,
      eligibility: true,
      pastLaunchSTR: 76.4,
      projected_coverage: 87.3
    },
    {
      store_id: 'ST-003',
      name: 'Harbor Centre',
      cluster: 'Tourist',
      region: 'Southeast',
      grade: 'B+',
      capacity: 1200,
      mdq: 100,
      eligibility: true,
      pastLaunchSTR: 82.1,
      projected_coverage: 91.8
    },
    {
      store_id: 'ST-004',
      name: 'University District',
      cluster: 'College',
      region: 'Midwest',
      grade: 'B',
      capacity: 1000,
      mdq: 80,
      eligibility: false,
      pastLaunchSTR: 68.9,
      projected_coverage: 73.2
    }
  ];

  const eligibleStores = mockStores.filter(store => store.eligibility);
  const totalCapacity = selectedStores.reduce((sum, storeId) => {
    const store = mockStores.find(s => s.store_id === storeId);
    return sum + (store?.capacity || 0);
  }, 0);

  const avgProjectedCoverage = selectedStores.length > 0 
    ? selectedStores.reduce((sum, storeId) => {
        const store = mockStores.find(s => s.store_id === storeId);
        return sum + (store?.projected_coverage || 0);
      }, 0) / selectedStores.length
    : 0;

  const handleStoreToggle = (storeId: string) => {
    if (selectedStores.includes(storeId)) {
      setSelectedStores(selectedStores.filter(id => id !== storeId));
    } else {
      setSelectedStores([...selectedStores, storeId]);
    }
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedStores([]);
    } else {
      setSelectedStores(eligibleStores.map(store => store.store_id));
    }
    setSelectAll(!selectAll);
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
    if (grade.startsWith('B')) return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200';
    if (grade.startsWith('C')) return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200';
    return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  };

  const handleContinueToSimulation = () => {
    addNotification({
      type: 'success',
      title: 'Stores Selected',
      message: `${selectedStores.length} stores selected for allocation simulation.`
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Store Selection</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Choose stores for your allocation scenario
          </p>
        </div>
        <Link
          to="/allocation/scenarios/new/simulation"
          onClick={handleContinueToSimulation}
          className="btn-select-stores bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors disabled:opacity-50"
        >
          <span>Continue to Simulation</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* KPIs Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-teal-600">{selectedStores.length}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Selected Stores</div>
            </div>
            <Building className="w-8 h-8 text-teal-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-600">{totalCapacity.toLocaleString()}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Capacity</div>
            </div>
            <Target className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-emerald-600">{avgProjectedCoverage.toFixed(1)}%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Avg Coverage</div>
            </div>
            <TrendingUp className="w-8 h-8 text-emerald-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-purple-600">{eligibleStores.length}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Eligible Stores</div>
            </div>
            <CheckSquare className="w-8 h-8 text-purple-400" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Search Stores
            </label>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, ID..."
                className="filter-store pl-10 pr-4 py-2 w-full text-sm bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Cluster
            </label>
            <select
              value={filters.cluster}
              onChange={(e) => setFilters({...filters, cluster: e.target.value})}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Clusters</option>
              <option value="urban-core">Urban Core</option>
              <option value="suburban">Suburban</option>
              <option value="tourist">Tourist</option>
              <option value="college">College</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Region
            </label>
            <select
              value={filters.region}
              onChange={(e) => setFilters({...filters, region: e.target.value})}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Regions</option>
              <option value="northeast">Northeast</option>
              <option value="west">West</option>
              <option value="southeast">Southeast</option>
              <option value="midwest">Midwest</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Grade
            </label>
            <select
              value={filters.grade}
              onChange={(e) => setFilters({...filters, grade: e.target.value})}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Grades</option>
              <option value="a">A Grade</option>
              <option value="b">B Grade</option>
              <option value="c">C Grade</option>
            </select>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={handleSelectAll}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center space-x-2 transition-colors"
            >
              {selectAll ? <Square className="w-4 h-4" /> : <CheckSquare className="w-4 h-4" />}
              <span>{selectAll ? 'Deselect All' : 'Select All'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stores Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="tbl-store-size">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  <button
                    onClick={handleSelectAll}
                    className="flex items-center space-x-2"
                  >
                    {selectAll ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                    <span>Store</span>
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Cluster
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Region
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Grade
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Capacity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  MDQ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Past STR
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Projected Coverage
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Include?
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {mockStores.map((store) => (
                <tr 
                  key={store.store_id} 
                  className={`hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                    !store.eligibility ? 'opacity-60' : ''
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleStoreToggle(store.store_id)}
                        disabled={!store.eligibility}
                        className="disabled:cursor-not-allowed"
                      >
                        {selectedStores.includes(store.store_id) ? 
                          <CheckSquare className="w-5 h-5 text-teal-600" /> : 
                          <Square className="w-5 h-5 text-gray-400" />
                        }
                      </button>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white flex items-center">
                          {store.name}
                          {store.grade === 'A+' && <Star className="w-4 h-4 text-amber-400 ml-2" />}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{store.store_id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900 dark:text-white">{store.cluster}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {store.region}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getGradeColor(store.grade)}`}>
                      {store.grade}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {store.capacity.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {store.mdq}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-medium ${
                      store.pastLaunchSTR >= 85 ? 'text-green-600' :
                      store.pastLaunchSTR >= 75 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {store.pastLaunchSTR}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2">
                        <div 
                          className="bg-teal-600 h-2 rounded-full"
                          style={{ width: `${Math.min(store.projected_coverage, 100)}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-900 dark:text-white">
                        {store.projected_coverage}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    {store.eligibility ? (
                      <div className="w-3 h-3 bg-green-400 rounded-full mx-auto" title="Eligible" />
                    ) : (
                      <div className="w-3 h-3 bg-red-400 rounded-full mx-auto" title="Ineligible" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selection Summary Sidebar */}
      {selectedStores.length > 0 && (
        <div className="fixed right-6 top-1/2 transform -translate-y-1/2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-6 animate-slide-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Selection Summary</h3>
            <span className="bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-200 text-xs px-2 py-1 rounded-full">
              {selectedStores.length} stores
            </span>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="text-lg font-bold text-gray-900 dark:text-white">{totalCapacity.toLocaleString()}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Total Capacity</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="text-lg font-bold text-teal-600">{avgProjectedCoverage.toFixed(1)}%</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Avg Coverage</div>
              </div>
            </div>

            <div className="space-y-2 max-h-40 overflow-y-auto">
              {selectedStores.slice(0, 5).map((storeId) => {
                const store = mockStores.find(s => s.store_id === storeId);
                if (!store) return null;
                
                return (
                  <div key={storeId} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded text-sm">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{store.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{store.cluster}</div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${getGradeColor(store.grade)}`}>
                      {store.grade}
                    </span>
                  </div>
                );
              })}
              {selectedStores.length > 5 && (
                <div className="text-xs text-gray-500 dark:text-gray-400 text-center py-2">
                  +{selectedStores.length - 5} more stores
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <Link
              to="/allocation/scenarios/new/simulation"
              onClick={handleContinueToSimulation}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors"
            >
              <span>Continue to Simulation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreSelection;