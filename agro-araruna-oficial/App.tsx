import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { RequestForm } from './pages/RequestForm';
import { RequestList } from './pages/RequestList';
import { FarmerList } from './pages/FarmerList';
import { ServiceRequest, Farmer } from './types';
import { Menu } from 'lucide-react';
import { useFarmers } from './utils/useFarmers';
import { useServiceRequests } from './utils/useServiceRequests';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [editingRequest, setEditingRequest] = useState<ServiceRequest | null>(null);

  // Use Supabase hooks instead of LocalStorage
  const {
    farmers,
    loading: farmersLoading,
    error: farmersError,
    addFarmer,
    updateFarmer,
    deleteFarmer
  } = useFarmers();

  const {
    requests,
    loading: requestsLoading,
    error: requestsError,
    addRequest,
    updateRequest,
    deleteRequest,
    updateStatus
  } = useServiceRequests();

  // Farmer Handlers
  const handleSaveFarmer = async (farmer: Farmer) => {
    try {
      if (farmers.some(f => f.id === farmer.id)) {
        await updateFarmer(farmer);
      } else {
        await addFarmer(farmer);
      }
    } catch (err) {
      console.error('Error saving farmer:', err);
    }
  };

  const handleDeleteFarmer = async (id: string) => {
    try {
      await deleteFarmer(id);
    } catch (err) {
      console.error('Error deleting farmer:', err);
    }
  };

  // Request Handlers
  const handleSaveRequest = async (request: ServiceRequest) => {
    try {
      if (editingRequest) {
        await updateRequest(request);
      } else {
        await addRequest(request);
      }
      setEditingRequest(null);
      setActiveTab('services'); // Redirect to services list
    } catch (err) {
      console.error('Error saving request:', err);
    }
  };

  const handleEditRequest = (request: ServiceRequest) => {
    setEditingRequest(request);
    setActiveTab('new_service');
  };

  const handleDeleteRequest = async (id: string) => {
    try {
      await deleteRequest(id);
    } catch (err) {
      console.error('Error deleting request:', err);
    }
  };

  const handleStatusChange = async (id: string, newStatus: ServiceRequest['status'], date?: string) => {
    try {
      await updateStatus(id, newStatus, date);
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'new_service') setEditingRequest(null);
        }}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Mobile Header */}
        <header className="bg-emerald-900 shadow-md lg:hidden h-16 flex items-center px-4 justify-between z-10">
          <button onClick={() => setIsSidebarOpen(true)} className="text-white hover:bg-emerald-800 p-2 rounded-lg transition">
            <Menu size={24} />
          </button>
          <span className="font-bold text-lg text-white tracking-wide">AgroGestão</span>
          <div className="w-10"></div> {/* Spacer to balance the menu button */}
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Show loading state */}
            {(farmersLoading || requestsLoading) && (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Carregando dados...</p>
                </div>
              </div>
            )}

            {/* Show error state */}
            {(farmersError || requestsError) && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <p className="text-red-800 font-medium">Erro ao carregar dados:</p>
                <p className="text-red-600">{farmersError || requestsError}</p>
              </div>
            )}

            {/* Show content when not loading */}
            {!farmersLoading && !requestsLoading && (
              <>
                {activeTab === 'dashboard' && <Dashboard requests={requests} />}

                {activeTab === 'farmers' && (
                  <FarmerList
                    farmers={farmers}
                    requests={requests}
                    onSaveFarmer={handleSaveFarmer}
                    onDeleteFarmer={handleDeleteFarmer}
                    onSaveService={handleSaveRequest}
                  />
                )}

                {activeTab === 'new_service' && (
                  <RequestForm
                    onSave={handleSaveRequest}
                    onCancel={() => {
                      setEditingRequest(null);
                      setActiveTab('services');
                    }}
                    existingRequest={editingRequest}
                    farmers={farmers}
                    onRequestNewFarmer={() => setActiveTab('farmers')}
                  />
                )}

                {(activeTab === 'services' || activeTab === 'reports') && (
                  <RequestList
                    requests={requests}
                    onEdit={handleEditRequest}
                    onDelete={handleDeleteRequest}
                    onStatusChange={handleStatusChange}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;