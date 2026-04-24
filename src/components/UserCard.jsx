import React from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const UserCard = ({ user, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="user-card glass glass-hover"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div className="user-avatar">
          {user.name.charAt(0)}
        </div>
        <div className="user-info">
          <h3>{user.name}</h3>
          <p>@{user.username.toLowerCase()}</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
        <p><Mail size={14} /> {user.email}</p>
        <p><Phone size={14} /> {user.phone}</p>
        <p><MapPin size={14} /> {user.address.city}</p>
      </div>

      <div className="card-footer">
        <span className="status-badge">Active</span>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'var(--primary)', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.9rem',
            fontWeight: '500'
          }}
        >
          Details <ExternalLink size={14} />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default UserCard;
