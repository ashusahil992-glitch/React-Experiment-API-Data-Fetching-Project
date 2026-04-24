import React from 'react';

export const Loader = () => {
  return (
    <div className="grid-layout">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="skeleton-card"></div>
      ))}
    </div>
  );
};

export const ErrorMessage = ({ message }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '4rem 2rem',
      textAlign: 'center',
      gap: '1rem'
    }} className="fade-in">
      <div style={{ fontSize: '3rem' }}>😕</div>
      <h2 style={{ color: '#ef4444' }}>Something went wrong</h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '400px' }}>
        {message || "We couldn't fetch the team data. Please check your connection and try again."}
      </p>
      <button 
        onClick={() => window.location.reload()}
        style={{
          background: 'var(--primary)',
          color: 'white',
          border: 'none',
          padding: '0.8rem 1.5rem',
          borderRadius: '12px',
          cursor: 'pointer',
          fontWeight: '600',
          marginTop: '1rem'
        }}
      >
        Retry Connection
      </button>
    </div>
  );
};
