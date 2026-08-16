import React, { useState, useMemo, useRef } from 'react';
import { Search, Plus, X, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiTools } from './data/tools';

import NetworkBackground from './NetworkBackground';
import ConnectionsDiagram from './ConnectionsDiagram';

const BentoCard = ({ tool, onClick, spanClass }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`bento-card ${spanClass}`}
      onMouseMove={handleMouseMove}
      onClick={() => onClick(tool)}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
    >
      <div className="bento-content">
        <div className="tool-header">
          <div className="tool-name">{tool.name}</div>
          <div className="tool-category">{tool.category}</div>
        </div>
        <div className="tool-description">{tool.description}</div>
        <div className="tool-footer">
          <Plus size={16} /> View Pricing Details
        </div>
      </div>
    </motion.div>
  );
};

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Tools');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTool, setSelectedTool] = useState(null);

  const categories = ['All', 'Hosting & Deployment', 'Backend & Data', 'Auth', 'Product Analytics', 'Agentic IDE', 'Testing & QA', 'Design', 'Audio', 'Local AI'];

  const filteredTools = useMemo(() => {
    return aiTools.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            tool.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === 'Tools' || (activeTab === 'Tools I Use' && tool.isUsedByMe);
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
      return matchesSearch && matchesTab && matchesCategory;
    });
  }, [searchQuery, activeTab, selectedCategory]);

  const getSpanClass = (index) => {
    const pattern = ['col-span-8', 'col-span-4', 'col-span-4', 'col-span-4', 'col-span-4', 'col-span-6', 'col-span-6'];
    return pattern[index % pattern.length];
  };

  const getCategoryCount = (category) => {
    return aiTools.filter(tool => {
      const matchesTab = activeTab === 'Tools' || (activeTab === 'Tools I Use' && tool.isUsedByMe);
      const matchesCategory = category === 'All' || tool.category === category;
      return matchesTab && matchesCategory;
    }).length;
  };

  return (
    <>
      <NetworkBackground />
      <div className="app-container">
      <header>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          My AI Tools List
        </motion.h1>

      </header>

      <motion.div 
        className="tabs-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <button 
          className={`tab-btn ${activeTab === 'Tools' ? 'active' : ''}`}
          onClick={() => setActiveTab('Tools')}
        >
          Tools
        </button>
        <button 
          className={`tab-btn ${activeTab === 'Tools I Use' ? 'active' : ''}`}
          onClick={() => setActiveTab('Tools I Use')}
        >
          Tools I Use
        </button>
        <button 
          className={`tab-btn ${activeTab === 'Connections Diagram' ? 'active' : ''}`}
          onClick={() => setActiveTab('Connections Diagram')}
        >
          Connections Diagram
        </button>
        <button 
          className={`tab-btn ${activeTab === "What I've built" ? 'active' : ''}`}
          onClick={() => setActiveTab("What I've built")}
        >
          What I've built
          <span style={{ fontSize: '0.65em', marginLeft: '8px', padding: '2px 6px', background: 'rgba(56, 189, 248, 0.2)', color: '#38bdf8', borderRadius: '12px', border: '1px solid rgba(56, 189, 248, 0.4)', verticalAlign: 'middle', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Under Construction
          </span>
        </button>
      </motion.div>

      {activeTab === 'Connections Diagram' ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ConnectionsDiagram />
        </motion.div>
      ) : activeTab === "What I've built" ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ padding: '2rem 0', marginTop: '2rem' }}
        >
        </motion.div>
      ) : (
        <>
          <motion.div 
            className="search-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="search-bar">
              <Search size={18} color="#666" />
              <input 
                type="text" 
                className="search-input" 
                placeholder="" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </motion.div>

          <motion.div 
            className="category-filters"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            {categories.map(cat => (
              <button 
                key={cat}
                className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat} <span style={{ opacity: 0.7, marginLeft: '4px', fontSize: '0.9em' }}>({getCategoryCount(cat)})</span>
              </button>
            ))}
          </motion.div>

          <motion.div layout className="bento-grid">
            <AnimatePresence>
              {filteredTools.map((tool, index) => (
                <BentoCard 
                  key={tool.id} 
                  tool={tool} 
                  spanClass={getSpanClass(index)}
                  onClick={setSelectedTool}
                />
              ))}
            </AnimatePresence>
            {filteredTools.length === 0 && (
              <div className="col-span-12" style={{ textAlign: 'center', color: '#666', padding: '4rem 0' }}>
                No tools found matching "{searchQuery}".
              </div>
            )}
          </motion.div>
        </>
      )}

      <AnimatePresence>
        {selectedTool && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTool(null)}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedTool(null)}>
                <X size={24} />
              </button>
              
              <h2 className="modal-title">{selectedTool.name}</h2>
              <p className="modal-desc">{selectedTool.description}</p>
              
              <div className="tier-section">
                <div className="tier-label">Free Tier Includes</div>
                <div className="tier-content">{selectedTool.freeTier}</div>
              </div>
              
              <div className="tier-section">
                <div className="tier-label">Paid Upgrades</div>
                <div className="tier-content">{selectedTool.paidTier}</div>
              </div>

              <a href={selectedTool.url} target="_blank" rel="noopener noreferrer" className="visit-btn">
                Visit Website <ExternalLink size={18} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </>
  );
}

export default App;
