import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Copy, 
  Check, 
  Download,
  AlertCircle,
  TrendingUp
} from 'lucide-react';
import { toast } from 'react-toastify';
import './ResultDisplay.css';

const ResultDisplay = () => {
  const { currentThread, threads } = useSelector((state) => state.workflow);
  const [copied, setCopied] = useState(false);

  const threadData = currentThread ? threads[currentThread] : null;
  const result = threadData?.result;

  if (!result) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.final_output);
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([result.final_output], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${threadData.documentName.replace('.pdf', '')}_result.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('Downloaded successfully!');
  };

  const getStatusIcon = () => {
    if (result.has_error) {
      return <XCircle size={32} className="status-icon-large error" />;
    }
    if (result.evaluation_passed || result.weightage_passed) {
      return <CheckCircle size={32} className="status-icon-large success" />;
    }
    return <AlertCircle size={32} className="status-icon-large warning" />;
  };

  const getStatusText = () => {
    if (result.has_error) return 'Completed with Errors';
    if (result.evaluation_passed) return 'Quality Check Passed';
    if (result.weightage_passed) return 'Weightage Approved';
    return 'Completed';
  };

  const getStatusClass = () => {
    if (result.has_error) return 'error';
    if (result.evaluation_passed || result.weightage_passed) return 'success';
    return 'warning';
  };

  return (
    <motion.div
      className="result-display"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {/* Header */}
      <div className="result-header">
        <div className="result-status-section">
          {getStatusIcon()}
          <div>
            <h2 className="result-title">Results Ready</h2>
            <p className={`result-status-text ${getStatusClass()}`}>
              {getStatusText()}
            </p>
          </div>
        </div>

        <div className="result-actions">
          <button
            className="btn btn-outline action-btn"
            onClick={handleCopy}
          >
            {copied ? <Check size={20} /> : <Copy size={20} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button
            className="btn btn-primary action-btn"
            onClick={handleDownload}
          >
            <Download size={20} />
            Download
          </button>
        </div>
      </div>

      {/* Metadata */}
      {(result.iteration_count > 0 || result.error) && (
        <div className="result-metadata">
          {result.iteration_count > 0 && (
            <div className="metadata-item">
              <TrendingUp size={18} />
              <span>Iterations: {result.iteration_count}</span>
            </div>
          )}
          {result.error && (
            <div className="metadata-item error-item">
              <AlertCircle size={18} />
              <span>{result.error}</span>
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="result-content">
        <div className="content-header">
          <h3 className="content-title">Generated Output</h3>
          <span className="content-length">
            {result.final_output?.length || 0} characters
          </span>
        </div>
        
        <div className="content-body">
          <pre className="content-text">{result.final_output}</pre>
        </div>
      </div>

      {/* Additional Info */}
      {threadData.processType === 'generate_paper' && result.evaluation_passed !== null && (
        <div className="result-footer">
          <div className={`footer-badge ${result.evaluation_passed ? 'success' : 'warning'}`}>
            {result.evaluation_passed ? (
              <>
                <CheckCircle size={16} />
                <span>Passed Quality Evaluation</span>
              </>
            ) : (
              <>
                <AlertCircle size={16} />
                <span>Needs Improvement</span>
              </>
            )}
          </div>
        </div>
      )}

      {threadData.processType === 'analyze_paper' && result.weightage_passed !== null && (
        <div className="result-footer">
          <div className={`footer-badge ${result.weightage_passed ? 'success' : 'warning'}`}>
            {result.weightage_passed ? (
              <>
                <CheckCircle size={16} />
                <span>Weightage Distribution Approved</span>
              </>
            ) : (
              <>
                <AlertCircle size={16} />
                <span>Weightage Needs Review</span>
              </>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ResultDisplay;