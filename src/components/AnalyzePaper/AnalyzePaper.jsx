import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { Upload, FileText, BarChart3, Loader, X } from 'lucide-react';
import { toast } from 'react-toastify';
import { api } from '../../services/api';
import { addThread, updateThreadStatus, updateThreadResult } from '../../store/slices/workflowSlice';
import './AnalyzePaper.css';

const AnalyzePaper = () => {
  const dispatch = useDispatch();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (selectedFile) => {
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      toast.success(`File "${selectedFile.name}" selected`);
    } else {
      toast.error('Please select a valid PDF file');
    }
  };

  const pollStatus = async (threadId) => {
    console.log('[Poll] Starting status polling for thread:', threadId);
    const maxAttempts = 60;
    let attempts = 0;

    const poll = setInterval(async () => {
      try {
        attempts++;
        console.log(`[Poll] Attempt ${attempts}/${maxAttempts} for thread:`, threadId);
        
        const status = await api.getStatus(threadId);
        console.log('[Poll] Status received:', status);
        
        dispatch(updateThreadStatus({
          threadId,
          status: status.status,
          hasError: status.has_error,
          errorMessage: status.error_message
        }));

        if (status.status === 'completed' || status.status === 'failed') {
          clearInterval(poll);
          console.log('[Poll] Workflow completed, fetching results...');
          
          const result = await api.getResult(threadId);
          console.log('[Poll] Result received:', result);
          
          dispatch(updateThreadResult({ threadId, result }));
          
          if (status.has_error || status.status === 'failed') {
            toast.error('Paper analysis completed with errors');
          } else {
            toast.success('Paper analyzed successfully!');
          }
          
          setLoading(false);
        }

        if (attempts >= maxAttempts) {
          clearInterval(poll);
          console.error('[Poll] Timeout reached');
          toast.error('Polling timeout - please check status manually');
          setLoading(false);
        }
      } catch (error) {
        console.error('[Poll] Polling error:', error);
        // Don't clear interval on network errors, keep trying
        if (attempts >= maxAttempts) {
          clearInterval(poll);
          toast.error(`Polling failed: ${error.message}`);
          setLoading(false);
        }
      }
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error('Please select a PDF file');
      return;
    }

    setLoading(true);

    try {
      console.log('[Submit] Preparing form data...');
      const formData = new FormData();
      formData.append('paper_pdf', file);

      console.log('[Submit] Sending request to API...');
      const response = await api.analyzePaper(formData);
      console.log('[Submit] Response received:', response);
      
      dispatch(addThread({
        threadId: response.thread_id,
        documentName: file.name,
        processType: 'analyze_paper'
      }));

      toast.success('Paper analysis started!');
      console.log('[Submit] Starting polling for thread:', response.thread_id);
      pollStatus(response.thread_id);
      
    } catch (error) {
      console.error('[Submit] Error:', error);
      toast.error(error.message || 'Failed to start paper analysis');
      setLoading(false);
    }
  };

  return (
    <motion.div 
      className="analyze-paper"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="section-header-analyze">
        <div className="header-icon-analyze">
          <BarChart3 size={28} />
        </div>
        <div>
          <h2 className="section-title-analyze">Analyze Question Paper</h2>
          <p className="section-subtitle-analyze">Upload an existing question paper to analyze topic weightages</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="analyze-form">
        <div className="form-section-analyze">
          <label className="form-label-analyze">Upload Question Paper PDF</label>
          <div
            className={`file-upload-zone-analyze ${dragActive ? 'drag-active' : ''} ${file ? 'has-file' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById('analyze-file-input').click()}
          >
            <input
              id="analyze-file-input"
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileChange(e.target.files[0])}
              style={{ display: 'none' }}
            />
            
            {file ? (
              <div className="file-selected-analyze">
                <FileText size={48} className="file-icon-analyze" />
                <div className="file-info-analyze">
                  <p className="file-name-analyze">{file.name}</p>
                  <p className="file-size-analyze">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button
                  type="button"
                  className="file-remove-analyze"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <div className="file-upload-prompt-analyze">
                <Upload size={48} className="upload-icon-analyze" />
                <p className="upload-text-analyze">Click to upload or drag and drop</p>
                <p className="upload-subtext-analyze">PDF files only (Max 10MB)</p>
              </div>
            )}
          </div>
        </div>

        <div className="analysis-info">
          <h3 className="info-title">What will be analyzed?</h3>
          <ul className="info-list">
            <li>Topic-wise mark distribution</li>
            <li>Question difficulty assessment</li>
            <li>Balance and coverage evaluation</li>
            <li>Curriculum alignment check</li>
          </ul>
        </div>

        <button
          type="submit"
          className="btn btn-secondary btn-submit-analyze"
          disabled={loading || !file}
        >
          {loading ? (
            <>
              <Loader size={20} className="rotating" />
              Analyzing Paper...
            </>
          ) : (
            <>
              <BarChart3 size={20} />
              Analyze Question Paper
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};

export default AnalyzePaper;