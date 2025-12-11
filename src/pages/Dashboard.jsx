import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Home } from 'lucide-react';
import { toggleSidebar } from '../store/slices/uiSlice';
import Sidebar from '../components/Sidebar/Sidebar';
import GeneratePaper from '../components/GeneratePaper/GeneratePaper';
import AnalyzePaper from '../components/AnalyzePaper/AnalyzePaper';
import ResultDisplay from '../components/ResultDisplay/ResultDisplay';
import './Dashboard.css';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sidebarOpen } = useSelector((state) => state.ui);
  const { currentThread, threads } = useSelector((state) => state.workflow);
  const [activeTab, setActiveTab] = useState('generate');

  const currentThreadData = currentThread ? threads[currentThread] : null;

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <button
            className="menu-btn"
            onClick={() => dispatch(toggleSidebar())}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="logo">
            <FileText size={24} />
            <span>Question Paper Agent</span>
          </div>
        </div>
        
        <div className="header-center">
          <div className="tab-selector">
            <button
              className={`tab-btn ${activeTab === 'generate' ? 'active' : ''}`}
              onClick={() => setActiveTab('generate')}
            >
              Generate Paper
            </button>
            <button
              className={`tab-btn ${activeTab === 'analyze' ? 'active' : ''}`}
              onClick={() => setActiveTab('analyze')}
            >
              Analyze Paper
            </button>
          </div>
        </div>
        
        <div className="header-right">
          <button
            className="btn-home"
            onClick={() => navigate('/')}
            title="Go to Home"
          >
            <Home size={18} />
            <span>Home</span>
          </button>
          
          {currentThreadData && (
            <div className="current-status">
              <div className={`status-indicator ${currentThreadData.status}`}>
                <span className="status-dot"></span>
                <span className="status-text">{currentThreadData.status}</span>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="dashboard-body">
        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <Sidebar />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="dashboard-main">
          <div className="content-wrapper">
            <AnimatePresence mode="wait">
              {activeTab === 'generate' && (
                <motion.div
                  key="generate"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <GeneratePaper />
                </motion.div>
              )}
              
              {activeTab === 'analyze' && (
                <motion.div
                  key="analyze"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <AnalyzePaper />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Result Display */}
            {currentThreadData?.result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <ResultDisplay />
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;