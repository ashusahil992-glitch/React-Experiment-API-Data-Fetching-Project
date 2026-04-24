import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import UserCard from './components/UserCard';
import { Loader, ErrorMessage } from './components/Status';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Failed to fetch data');
      const data = await response.json();
      setUsers(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setTimeout(() => setLoading(false), 800); // Small delay for smooth transition
    }
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main>
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <h2 style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
                Showing {filteredUsers.length} members
              </h2>
            </motion.div>

            <div className="grid-layout">
              <AnimatePresence mode="popLayout">
                {filteredUsers.map((user, index) => (
                  <UserCard key={user.id} user={user} index={index} />
                ))}
              </AnimatePresence>
            </div>

            {filteredUsers.length === 0 && (
              <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                <p style={{ fontSize: '1.2rem' }}>No members found matching "{searchTerm}"</p>
              </div>
            )}
          </>
        )}
      </main>

      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', paddingBottom: '2rem' }}>
        <p>&copy; 2026 TeamExplorer API Experiment. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
