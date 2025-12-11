import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  Upload, 
  FileText, 
  Plus, 
  Minus, 
  Sparkles,
  Loader,
  X
} from 'lucide-react';
import { toast } from 'react-toastify';
import { api } from '../../services/api';
import { addThread, updateThreadStatus, updateThreadResult } from '../../store/slices/workflowSlice';
import './GeneratePaper.css';

const GeneratePaper = () => {
  const dispatch = useDispatch();
  const [file, setFile] = useState(null);
  const [totalQuestions, setTotalQuestions] = useState(10);
  const [markingScheme, setMarkingScheme] = useState([
    { marks: 2, num_questions: 5 },
    { marks: 5, num_questions: 3 },
    { marks: 10, num_questions: 2 }
  ]);
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    const total = markingScheme.reduce((sum, item) => sum + item.num_questions, 0);
    setTotalQuestions(total);
  }, [markingScheme]);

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

  const addMarkingSchemeRow = () => {
    setMarkingScheme([...markingScheme, { marks: 5, num_questions: 1 }]);
  };

  const removeMarkingSchemeRow = (index) => {
    if (markingScheme.length > 1) {
      setMarkingScheme(markingScheme.filter((_, i) => i !== index));
    }
  };

  const updateMarkingScheme = (index, field, value) => {
    const updated = [...markingScheme];
    updated[index][field] = parseInt(value) || 0;
    setMarkingScheme(updated);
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
            toast.error('Paper generation completed with errors');
          } else {
            toast.success('Paper generated successfully!');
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

    if (totalQuestions <= 0) {
      toast.error('Total questions must be greater than 0');
      return;
    }

    setLoading(true);

    try {
      console.log('[Submit] Preparing form data...');
      const formData = new FormData();
      formData.append('chapter_pdf', file);
      formData.append('total_questions', totalQuestions);
      formData.append('marking_scheme', JSON.stringify(markingScheme));
      if (additionalInstructions) {
        formData.append('additional_instructions', additionalInstructions);
      }

      console.log('[Submit] Sending request to API...');
      const response = await api.generatePaper(formData);
      console.log('[Submit] Response received:', response);
      
      dispatch(addThread({
        threadId: response.thread_id,
        documentName: file.name,
        processType: 'generate_paper'
      }));

      toast.success('Paper generation started!');
      console.log('[Submit] Starting polling for thread:', response.thread_id);
      pollStatus(response.thread_id);
      
    } catch (error) {
      console.error('[Submit] Error:', error);
      toast.error(error.message || 'Failed to start paper generation');
      setLoading(false);
    }
  };

  const totalMarks = markingScheme.reduce((sum, item) => sum + (item.marks * item.num_questions), 0);

  return (
    <motion.div 
      className="generate-paper"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="section-header-generate">
        <div className="header-icon">
          <Sparkles size={28} />
        </div>
        <div>
          <h2 className="section-title-generate">Generate Question Paper</h2>
          <p className="section-subtitle">Upload your chapter PDF and configure the marking scheme</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="generate-form">
        {/* File Upload */}
        <div className="form-section">
          <label className="form-label">Upload Chapter PDF</label>
          <div
            className={`file-upload-zone ${dragActive ? 'drag-active' : ''} ${file ? 'has-file' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input').click()}
          >
            <input
              id="file-input"
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileChange(e.target.files[0])}
              style={{ display: 'none' }}
            />
            
            {file ? (
              <div className="file-selected">
                <FileText size={48} className="file-icon" />
                <div className="file-info">
                  <p className="file-name">{file.name}</p>
                  <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button
                  type="button"
                  className="file-remove"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <div className="file-upload-prompt">
                <Upload size={48} className="upload-icon" />
                <p className="upload-text">Click to upload or drag and drop</p>
                <p className="upload-subtext">PDF files only (Max 10MB)</p>
              </div>
            )}
          </div>
        </div>

        {/* Marking Scheme */}
        <div className="form-section">
          <div className="label-row">
            <label className="form-label">Marking Scheme</label>
            <div className="total-info">
              <span className="total-label">Total Questions:</span>
              <span className="total-value">{totalQuestions}</span>
              <span className="total-label">Total Marks:</span>
              <span className="total-value">{totalMarks}</span>
            </div>
          </div>
          
          <div className="marking-scheme-list">
            {markingScheme.map((item, index) => (
              <motion.div
                key={index}
                className="marking-scheme-row"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="scheme-inputs">
                  <div className="input-group">
                    <label>Marks per Question</label>
                    <input
                      type="number"
                      min="1"
                      value={item.marks}
                      onChange={(e) => updateMarkingScheme(index, 'marks', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="input-group">
                    <label>Number of Questions</label>
                    <input
                      type="number"
                      min="1"
                      value={item.num_questions}
                      onChange={(e) => updateMarkingScheme(index, 'num_questions', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="scheme-total">
                    <span className="scheme-total-label">Subtotal:</span>
                    <span className="scheme-total-value">{item.marks * item.num_questions} marks</span>
                  </div>
                </div>
                
                {markingScheme.length > 1 && (
                  <button
                    type="button"
                    className="btn-icon btn-remove"
                    onClick={() => removeMarkingSchemeRow(index)}
                  >
                    <Minus size={20} />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
          
          <button
            type="button"
            className="btn btn-outline btn-add-scheme"
            onClick={addMarkingSchemeRow}
          >
            <Plus size={20} />
            Add Marking Scheme
          </button>
        </div>

        {/* Additional Instructions */}
        <div className="form-section">
          <label className="form-label">Additional Instructions (Optional)</label>
          <textarea
            className="form-textarea"
            rows="4"
            placeholder="E.g., Focus on practical applications, Include diagrams, etc."
            value={additionalInstructions}
            onChange={(e) => setAdditionalInstructions(e.target.value)}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary btn-submit"
          disabled={loading || !file}
        >
          {loading ? (
            <>
              <Loader size={20} className="rotating" />
              Generating Paper...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Question Paper
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};

export default GeneratePaper;