import React from 'react';
import { Search, Globe, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = ({ searchTerm, setSearchTerm }) => {
  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="header glass"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div className="user-avatar" style={{ width: '40px', height: '40px', fontSize: '1rem' }}>
          <Globe size={20} />
        </div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-0.02em' }}>
          Team<span style={{ color: 'var(--primary)' }}>Explorer</span>
        </h1>
      </div>

      <div className="search-container">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Search team members..." 
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }} className="hide-mobile">
         <Users size={20} />
         <span style={{ fontSize: '0.9rem' }}>Directory</span>
      </div>
    </motion.header>
  );
};

export default Header;
