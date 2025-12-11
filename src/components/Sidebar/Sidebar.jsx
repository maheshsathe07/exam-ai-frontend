import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Clock, 
  Trash2, 
  CheckCircle, 
  XCircle,
  Loader
} from 'lucide-react';
import { setCurrentThread, deleteThread } from '../../store/slices/workflowSlice';
import { api } from '../../services/api';
import { toast } from 'react-toastify';
import './Sidebar.css';

const Sidebar = () => {
  const dispatch = useDispatch();
  const { threads, currentThread } = useSelector((state) => state.workflow);

  const handleSelectThread = (threadId) => {
    dispatch(setCurrentThread(threadId));
  };

  const handleDeleteThread = async (threadId, e) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this thread?')) {
      return;
    }

    try {
      await api.deleteCheckpoints(threadId);
      dispatch(deleteThread(threadId));
      toast.success('Thread deleted successfully');
    } catch (error) {
      toast.error('Failed to delete thread');
    }
  };

  const threadList = Object.values(threads).sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const getStatusIcon = (status, hasError) => {
    if (hasError) return <XCircle size={16} className="status-icon error" />;
    if (status === 'completed') return <CheckCircle size={16} className="status-icon success" />;
    if (status === 'processing') return <Loader size={16} className="status-icon processing rotating" />;
    return <Clock size={16} className="status-icon" />;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Recent Threads</h2>
        <span className="thread-count">{threadList.length}</span>
      </div>

      <div className="sidebar-content">
        {threadList.length === 0 ? (
          <div className="empty-state">
            <FileText size={48} className="empty-icon" />
            <p className="empty-text">No threads yet</p>
            <p className="empty-subtext">Start by uploading a document</p>
          </div>
        ) : (
          <div className="thread-list">
            {threadList.map((thread) => (
              <motion.div
                key={thread.threadId}
                className={`thread-item ${currentThread === thread.threadId ? 'active' : ''}`}
                onClick={() => handleSelectThread(thread.threadId)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="thread-icon">
                  <FileText size={20} />
                </div>
                
                <div className="thread-info">
                  <div className="thread-header-row">
                    <h3 className="thread-name">{thread.documentName}</h3>
                    {getStatusIcon(thread.status, thread.hasError)}
                  </div>
                  
                  <div className="thread-meta">
                    <span className="thread-type">{thread.processType}</span>
                    <span className="thread-dot">•</span>
                    <span className="thread-time">{formatDate(thread.createdAt)}</span>
                  </div>
                  
                  {thread.hasError && (
                    <div className="thread-error">
                      <XCircle size={14} />
                      <span>Error occurred</span>
                    </div>
                  )}
                </div>
                
                <button
                  className="thread-delete"
                  onClick={(e) => handleDeleteThread(thread.threadId, e)}
                  title="Delete thread"
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;