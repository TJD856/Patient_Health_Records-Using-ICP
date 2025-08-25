import React, { useState, useEffect } from 'react';
import { useAuth } from '../services/auth';
import { HealthRecordsService, HealthRecord } from '../services/healthRecords';
import '../styles/Dashboard.css';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [recordsData, statsData] = await Promise.all([
        HealthRecordsService.getUserRecords(),
        HealthRecordsService.getUserStats()
      ]);
      setRecords(recordsData);
      setStats(statsData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">🔄 Loading your health records...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🏥 HealthHub Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button onClick={logout} className="logout-button">🚪 Logout</button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        {/* Blockchain Identity Card */}
        <div className="blockchain-card">
          <h3>🔗 Your Blockchain Identity</h3>
          <div className="blockchain-details">
            <p><strong>Address:</strong> <code>{user?.blockchain_identity.address}</code></p>
            <p><strong>Status:</strong> <span className="verified">✅ Verified</span></p>
            <p><strong>Public Key:</strong> <code>{user?.blockchain_identity.public_key.substring(0, 32)}...</code></p>
          </div>
        </div>

        {/* Statistics */}
        {stats && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <h4>Total Records</h4>
                <p className="stat-number">{stats.total_records}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-content">
                <h4>Appointments</h4>
                <p className="stat-number">{stats.appointments}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💊</div>
              <div className="stat-content">
                <h4>Prescriptions</h4>
                <p className="stat-number">{stats.prescriptions}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🧪</div>
              <div className="stat-content">
                <h4>Lab Results</h4>
                <p className="stat-number">{stats.lab_results}</p>
              </div>
            </div>
          </div>
        )}

        {/* Health Records */}
        <div className="records-section">
          <div className="section-header">
            <h2>📋 Your Health Records</h2>
            <button 
              onClick={() => setShowAddForm(true)}
              className="add-button"
            >
              ➕ Add Record
            </button>
          </div>

          <div className="records-grid">
            {records.map((record) => (
              <div key={record.id} className="record-card">
                <div className="record-header">
                  <h3>{record.title}</h3>
                  <span className={`importance ${record.importance}`}>
                    {record.importance}
                  </span>
                </div>
                <div className="record-meta">
                  <span>📅 {record.date}</span>
                  <span>👨‍⚕️ {record.provider}</span>
                </div>
                <p className="record-description">{record.description}</p>
                <div className="record-footer">
                  <div className="tags">
                    {record.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                  <span className="blockchain-hash" title="Blockchain Hash">
                    🔗 {record.blockchain_hash}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {records.length === 0 && (
            <div className="empty-state">
              <h3>📋 No health records yet</h3>
              <p>Start by adding your first health record to get started!</p>
              <button 
                onClick={() => setShowAddForm(true)}
                className="add-button"
              >
                ➕ Add Your First Record
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Add Record Modal - Simple version for now */}
      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Health Record</h3>
            <p>Feature coming soon! Your canister is ready for health record management.</p>
            <button onClick={() => setShowAddForm(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
