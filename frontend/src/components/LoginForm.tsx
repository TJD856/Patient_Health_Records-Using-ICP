import React, { useState } from 'react';
import { useAuth } from '../services/auth';
import '../styles/LoginForm.css';

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [blockchainStatus, setBlockchainStatus] = useState('');

  const { login, register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setBlockchainStatus('');

    try {
      if (isRegistering) {
        setBlockchainStatus('🔗 Generating blockchain identity...');
        await register(email, password, name);
        setBlockchainStatus('✅ Blockchain identity created successfully!');
      } else {
        setBlockchainStatus('🔍 Validating credentials...');
        await login(email, password);
        setBlockchainStatus('✅ Authentication successful! Blockchain verified.');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
      setBlockchainStatus('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <h1>🏥 HealthHub</h1>
        <p>Blockchain-powered health records platform</p>
      </div>

      <div className="login-form">
        <h2>{isRegistering ? 'Create Account' : 'Secure Login'}</h2>

        {error && <div className="error-message">❌ {error}</div>}
        {blockchainStatus && <div className="blockchain-status">{blockchainStatus}</div>}

        <form onSubmit={handleSubmit}>
          {isRegistering && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button 
            type="submit" 
            className="login-button"
            disabled={loading}
          >
            {loading ? (
              isRegistering ? '🔗 Creating Blockchain Identity...' : '🔍 Validating...'
            ) : (
              isRegistering ? '🔐 Register & Generate Identity' : '🚀 Login & Verify'
            )}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => setIsRegistering(!isRegistering)}
              className="switch-button"
            >
              {isRegistering ? 'Login here' : 'Register here'}
            </button>
          </p>
        </div>

        {!isRegistering && (
          <div className="demo-info">
            <p><strong>Demo Account:</strong></p>
            <p>📧 Email: demo@healthhub.com</p>
            <p>🔑 Password: Demo123!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginForm;
