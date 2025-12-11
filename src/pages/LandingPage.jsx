import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Zap, 
  Brain, 
  CheckCircle, 
  ArrowRight,
  Sparkles,
  BookOpen,
  BarChart3
} from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Brain className="feature-icon" />,
      title: 'AI-Powered Generation',
      description: 'Advanced LLM technology analyzes your chapters and generates contextually relevant questions.'
    },
    {
      icon: <Zap className="feature-icon" />,
      title: 'Lightning Fast',
      description: 'Get your question papers in minutes, not hours. Our multi-agent system works in parallel.'
    },
    {
      icon: <CheckCircle className="feature-icon" />,
      title: 'Quality Assured',
      description: 'Built-in evaluation panel ensures every question meets educational standards.'
    },
    {
      icon: <BarChart3 className="feature-icon" />,
      title: 'Topic Analysis',
      description: 'Analyze existing papers to understand topic weightage and question distribution.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Upload Document',
      description: 'Upload your chapter PDF or existing question paper'
    },
    {
      number: '02',
      title: 'Configure Settings',
      description: 'Set marking scheme, total questions, and preferences'
    },
    {
      number: '03',
      title: 'AI Processing',
      description: 'Our multi-agent system analyzes and generates'
    },
    {
      number: '04',
      title: 'Get Results',
      description: 'Download your perfectly crafted question paper'
    }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles size={16} />
              <span>Powered by Advanced AI</span>
            </motion.div>
            
            <h1 className="hero-title">
              Generate Perfect
              <span className="gradient-text"> Question Papers</span>
              <br />with AI
            </h1>
            
            <p className="hero-description">
              Transform your educational content into professionally crafted question papers.
              Our AI-powered multi-agent system analyzes, generates, and validates questions
              with unmatched precision.
            </p>
            
            <div className="hero-buttons">
              <button 
                className="btn btn-primary btn-large"
                onClick={() => navigate('/app')}
              >
                Get Started
                <ArrowRight size={20} />
              </button>
              
              <button 
                className="btn btn-outline btn-large"
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
              >
                <BookOpen size={20} />
                Learn More
              </button>
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Papers Generated</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">95%</div>
                <div className="stat-label">Quality Score</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5min</div>
                <div className="stat-label">Avg. Generation Time</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              Why Choose Our <span className="gradient-text">Question Paper Agent</span>?
            </h2>
            <p className="section-description">
              Cutting-edge AI technology meets educational excellence
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
              >
                <div className="feature-icon-wrapper">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="section-description">
              Four simple steps to your perfect question paper
            </p>
          </motion.div>

          <div className="steps-container">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="step-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="step-number">{step.number}</div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="step-connector"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="cta-title">
              Ready to Transform Your
              <span className="gradient-text"> Question Paper Creation</span>?
            </h2>
            <p className="cta-description">
              Join thousands of educators who trust our AI-powered platform
            </p>
            <button 
              className="btn btn-primary btn-large"
              onClick={() => navigate('/app')}
            >
              Start Creating Now
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <FileText size={32} />
              <span>Question Paper Agent</span>
            </div>
            <p className="footer-text">
              Powered by LangGraph, Groq, and MongoDB
            </p>
            <p className="footer-copyright">
              © 2024 Question Paper Agent. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;