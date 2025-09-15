'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useSubscription } from '@/contexts/SubscriptionContext';

// Mock data for offset projects
const offsetProjects = [
  {
    id: '1',
    name: 'Amazon Rainforest Conservation',
    description: 'Support conservation efforts in the Amazon rainforest to protect biodiversity and sequester carbon.',
    location: 'Brazil',
    type: 'Reforestation',
    pricePerTon: 15,
    imageUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbmZvcmVzdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
    verification: 'Gold Standard',
    available: 1200,
    purchased: 450,
  },
  {
    id: '2',
    name: 'Wind Farm Development',
    description: 'Fund the development of wind farms to replace fossil fuel energy generation.',
    location: 'India',
    type: 'Renewable Energy',
    pricePerTon: 12,
    imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2luZCUyMGZhcm18ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
    verification: 'VCS',
    available: 2500,
    purchased: 1200,
  },
  {
    id: '3',
    name: 'Methane Capture Project',
    description: 'Capture methane emissions from landfills and convert them to energy.',
    location: 'United States',
    type: 'Methane Capture',
    pricePerTon: 18,
    imageUrl: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bGFuZGZpbGx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
    verification: 'American Carbon Registry',
    available: 800,
    purchased: 350,
  },
  {
    id: '4',
    name: 'Mangrove Restoration',
    description: 'Restore mangrove ecosystems to protect coastlines and sequester carbon.',
    location: 'Indonesia',
    type: 'Ocean Conservation',
    pricePerTon: 20,
    imageUrl: 'https://images.unsplash.com/photo-1565479535949-5879e4d3c3a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFuZ3JvdmV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
    verification: 'Plan Vivo',
    available: 600,
    purchased: 150,
  },
  {
    id: '5',
    name: 'Solar Power for Schools',
    description: 'Install solar panels in schools to reduce energy costs and carbon emissions.',
    location: 'Kenya',
    type: 'Renewable Energy',
    pricePerTon: 14,
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c29sYXIlMjBwYW5lbHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
    verification: 'Gold Standard',
    available: 1000,
    purchased: 300,
  },
  {
    id: '6',
    name: 'Efficient Cookstoves',
    description: 'Distribute efficient cookstoves to reduce deforestation and indoor air pollution.',
    location: 'Uganda',
    type: 'Energy Efficiency',
    pricePerTon: 10,
    imageUrl: 'https://images.unsplash.com/photo-1563979834-10fe97fce2c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29va3N0b3ZlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60',
    verification: 'VCS',
    available: 1500,
    purchased: 800,
  },
];

// Project Card Component
const ProjectCard = ({ 
  project,
  onPurchase
}: { 
  project: typeof offsetProjects[0];
  onPurchase: (project: typeof offsetProjects[0]) => void;
}) => {
  return (
    <motion.div 
      className="project-card overflow-hidden flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="h-48 relative overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-2 right-2 bg-forest-green text-cream px-2 py-1 rounded text-xs font-semibold">
          {project.type}
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold text-deep-brown">{project.name}</h3>
          <div className="bg-mustard/20 text-mustard px-2 py-1 rounded text-xs font-semibold">
            ${project.pricePerTon}/ton
          </div>
        </div>
        <p className="text-sm text-deep-brown/70 mt-2 flex-1">{project.description}</p>
        <div className="mt-4 flex items-center text-sm text-deep-brown/70">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          {project.location}
        </div>
        <div className="mt-1 text-xs text-deep-brown/60 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          Verified by {project.verification}
        </div>
        <div className="mt-3">
          <div className="text-xs text-deep-brown/70 flex justify-between mb-1">
            <span>Available: {project.available - project.purchased} tons</span>
            <span>{Math.round(((project.available - project.purchased) / project.available) * 100)}% remaining</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-forest-green h-2 rounded-full" 
              style={{ width: `${Math.round(((project.available - project.purchased) / project.available) * 100)}%` }}
            ></div>
          </div>
        </div>
        <button
          onClick={() => onPurchase(project)}
          className="mt-4 bg-orange-red text-cream py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors w-full"
        >
          Purchase Offset
        </button>
      </div>
    </motion.div>
  );
};

// Purchase Modal Component
const PurchaseModal = ({
  project,
  onClose,
  onConfirm
}: {
  project: typeof offsetProjects[0] | null;
  onClose: () => void;
  onConfirm: (amount: number) => void;
}) => {
  const [amount, setAmount] = useState(1);
  
  if (!project) return null;
  
  const totalCost = amount * project.pricePerTon;
  const maxAmount = project.available - project.purchased;
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div 
        className="bg-cream rounded-lg shadow-xl max-w-md w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
      >
        <div className="p-6">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-heading font-bold text-deep-brown">{project.name}</h3>
            <button onClick={onClose} className="text-deep-brown/50 hover:text-deep-brown">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="mt-4">
            <label htmlFor="amount" className="block text-sm font-medium text-deep-brown mb-1">
              Amount to offset (tons of CO2)
            </label>
            <div className="flex items-center">
              <button
                onClick={() => setAmount(Math.max(1, amount - 1))}
                className="bg-forest-green/10 text-forest-green p-2 rounded-l-md hover:bg-forest-green/20"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                </svg>
              </button>
              <input
                type="number"
                id="amount"
                min="1"
                max={maxAmount}
                value={amount}
                onChange={(e) => setAmount(Math.min(maxAmount, Math.max(1, parseInt(e.target.value) || 1)))}
                className="p-2 border-y border-deep-brown/20 text-center w-20 focus:outline-none"
              />
              <button
                onClick={() => setAmount(Math.min(maxAmount, amount + 1))}
                className="bg-forest-green/10 text-forest-green p-2 rounded-r-md hover:bg-forest-green/20"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </button>
            </div>
            <p className="mt-1 text-xs text-deep-brown/60">
              Maximum available: {maxAmount} tons
            </p>
          </div>
          
          <div className="mt-6 bg-forest-green/5 p-4 rounded-md">
            <div className="flex justify-between text-sm text-deep-brown">
              <span>Price per ton:</span>
              <span>${project.pricePerTon.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-deep-brown mt-2">
              <span>Quantity:</span>
              <span>{amount} tons</span>
            </div>
            <div className="border-t border-deep-brown/10 my-2"></div>
            <div className="flex justify-between font-semibold text-deep-brown">
              <span>Total:</span>
              <span>${totalCost.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="mt-6 flex space-x-4">
            <button
              onClick={onClose}
              className="flex-1 py-2 px-4 border border-deep-brown/20 rounded-md hover:bg-deep-brown/5 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => onConfirm(amount)}
              className="flex-1 bg-orange-red text-cream py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors"
            >
              Purchase
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Filter Component
const ProjectFilters = ({
  filters,
  setFilters
}: {
  filters: {
    type: string;
    priceRange: [number, number];
    location: string;
  };
  setFilters: React.Dispatch<React.SetStateAction<{
    type: string;
    priceRange: [number, number];
    location: string;
  }>>;
}) => {
  const types = ['All', 'Reforestation', 'Renewable Energy', 'Methane Capture', 'Ocean Conservation', 'Energy Efficiency'];
  const locations = ['All', 'Brazil', 'India', 'United States', 'Indonesia', 'Kenya', 'Uganda'];
  
  return (
    <div className="paper-effect p-4 rounded-lg mb-6">
      <h3 className="font-medium text-deep-brown mb-4">Filters</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-deep-brown mb-2">Project Type</label>
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="w-full p-2 border border-deep-brown/20 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-green"
          >
            {types.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-deep-brown mb-2">Location</label>
          <select
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            className="w-full p-2 border border-deep-brown/20 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-green"
          >
            {locations.map((location) => (
              <option key={location} value={location}>{location}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-deep-brown mb-2">
            Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
          </label>
          <div className="flex items-center space-x-4">
            <input
              type="range"
              min="5"
              max="30"
              value={filters.priceRange[0]}
              onChange={(e) => setFilters({ 
                ...filters, 
                priceRange: [parseInt(e.target.value), Math.max(filters.priceRange[1], parseInt(e.target.value))] 
              })}
              className="flex-1"
            />
            <input
              type="range"
              min="5"
              max="30"
              value={filters.priceRange[1]}
              onChange={(e) => setFilters({ 
                ...filters, 
                priceRange: [Math.min(filters.priceRange[0], parseInt(e.target.value)), parseInt(e.target.value)] 
              })}
              className="flex-1"
            />
          </div>
        </div>
        
        <button
          onClick={() => setFilters({ type: 'All', priceRange: [5, 30], location: 'All' })}
          className="text-sm text-orange-red hover:underline"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default function Marketplace() {
  const { hasAccess } = useSubscription();
  const [selectedProject, setSelectedProject] = useState<typeof offsetProjects[0] | null>(null);
  const [filters, setFilters] = useState({
    type: 'All',
    priceRange: [5, 30] as [number, number],
    location: 'All',
  });
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  
  // Filter projects based on selected filters
  const filteredProjects = offsetProjects.filter((project) => {
    const typeMatch = filters.type === 'All' || project.type === filters.type;
    const locationMatch = filters.location === 'All' || project.location === filters.location;
    const priceMatch = project.pricePerTon >= filters.priceRange[0] && project.pricePerTon <= filters.priceRange[1];
    return typeMatch && locationMatch && priceMatch;
  });
  
  const handlePurchase = (project: typeof offsetProjects[0]) => {
    setSelectedProject(project);
  };
  
  const handleConfirmPurchase = (amount: number) => {
    // Here you would integrate with Stripe to process the payment
    console.log(`Purchasing ${amount} tons of carbon offsets from ${selectedProject?.name}`);
    setSelectedProject(null);
    setPurchaseSuccess(true);
    setTimeout(() => setPurchaseSuccess(false), 5000);
  };
  
  if (!hasAccess('PRO')) {
    return (
      <DashboardLayout>
        <div className="mb-6">
          <h1 className="text-3xl font-heading font-bold text-cream">Carbon Offset Marketplace</h1>
          <p className="text-cream/80">Purchase carbon offsets from verified projects around the world</p>
        </div>
        
        <div className="paper-effect p-8 rounded-lg text-center">
          <div className="w-16 h-16 bg-orange-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-orange-red">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
          <h2 className="text-2xl font-heading font-bold text-deep-brown mb-2">Pro Feature</h2>
          <p className="text-deep-brown/70 mb-6 max-w-md mx-auto">
            The Templates Library is available exclusively to Pro and Enterprise users.
            Upgrade your plan to access ready-to-run workflow templates.
          </p>
          <button className="bg-orange-red text-cream px-6 py-3 rounded-md font-medium hover:bg-opacity-90 transition-colors">
            Upgrade to Pro
          </button>
        </div>
      </DashboardLayout>
    );
  }
  
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream">Templates Library</h1>
        <p className="text-cream/80">Browse our library of ready-to-run automations</p>
      </div>
      
      {purchaseSuccess && (
        <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative">
          <span className="block sm:inline">Template enabled successfully! Your workflow is now active.</span>
          <button
            onClick={() => setPurchaseSuccess(false)}
            className="absolute top-0 bottom-0 right-0 px-4 py-3"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <ProjectFilters filters={filters} setFilters={setFilters} />
          
          <div className="paper-effect p-4 rounded-lg">
            <h3 className="font-medium text-deep-brown mb-4">Your Impact</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-deep-brown/70">Total Offset</p>
                <p className="text-2xl font-semibold text-deep-brown">450 tons CO2</p>
              </div>
              <div>
                <p className="text-sm text-deep-brown/70">Projects Supported</p>
                <p className="text-2xl font-semibold text-deep-brown">3</p>
              </div>
              <div>
                <p className="text-sm text-deep-brown/70">Carbon Neutral Status</p>
                <div className="flex items-center space-x-2">
                  <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                  <span className="text-green-600 font-medium">Achieved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-3">
          {filteredProjects.length === 0 ? (
            <div className="paper-effect p-8 rounded-lg text-center">
              <p className="text-deep-brown">No projects match your filter criteria. Please try different filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onPurchase={handlePurchase} />
              ))}
            </div>
          )}
        </div>
      </div>
      
      {selectedProject && (
        <PurchaseModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)}
          onConfirm={handleConfirmPurchase}
        />
      )}
    </DashboardLayout>
  );
}
