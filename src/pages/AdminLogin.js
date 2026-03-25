import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAdmin();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    console.log('Attempting login with password:', password);
    
    const success = login(password);
    
    if (success) {
      console.log('Login successful, redirecting...');
      navigate('/admin/dashboard');
    } else {
      console.log('Login failed');
      setError('❌ Wrong password! Try: admin123');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-jute-light to-white">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🔐</div>
          <h1 className="text-2xl font-bold text-jute-olive">Admin Login</h1>
          <p className="text-gray-600 mt-2">Enter password to manage website</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-jute-primary mb-4"
            autoFocus
            disabled={loading}
          />
          
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-jute-primary text-white py-3 rounded-lg font-semibold hover:bg-jute-dark transition disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800 text-center">
            🔑 Default Password: <strong>admin123</strong>
          </p>
          <p className="text-xs text-blue-600 text-center mt-2">
            Type exactly: admin123
          </p>
        </div>
        
        <div className="mt-4 text-center">
          <a href="/" className="text-sm text-gray-500 hover:text-jute-primary">
            ← Back to Website
          </a>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;