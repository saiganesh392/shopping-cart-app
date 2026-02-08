import React, { useState } from 'react';
import { apiService } from '../apiService';
import { LogIn } from 'lucide-react';

function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let response;
      if (isSignup) {
        // Signup
        response = await apiService.signup(username, password);
        setError('');
        alert('Signup successful! Now please login with your credentials.');
        setIsSignup(false);
        setPassword('');
      } else {
        // Login
        response = await apiService.login(username, password);
        const { token, userId } = response.data;

        // Store token and userId in localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('userId', userId);
        localStorage.setItem('username', username);

        onLoginSuccess();
      }
    } catch (err) {
      const message = err.response?.data?.message || (isSignup ? 'Error creating account' : 'Invalid username/password');
      
      if (message.includes('cannot login on another device')) {
        alert('You cannot login on another device.');
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <div className="flex items-center justify-center mb-6">
          <LogIn className="text-blue-600 mr-3" size={32} />
          <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
        </div>
        
        <h2 className="text-xl font-semibold text-center text-gray-700 mb-6">
          {isSignup ? 'Create Account' : 'Login'}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Enter your username"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
            {loading ? (isSignup ? 'Creating Account...' : 'Logging in...') : (isSignup ? 'Sign Up' : 'Login')}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-center text-gray-600 text-sm mb-4">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}
          </p>
          <button
            onClick={() => {
              setIsSignup(!isSignup);
              setError('');
              setPassword('');
            }}
            className="w-full px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-lg transition duration-200"
          >
            {isSignup ? 'Go to Login' : 'Create New Account'}
          </button>
        </div>

        <p className="text-center text-gray-600 text-xs mt-4">
          {isSignup ? 'Enter a username and password to create a new account' : 'Demo: Create a new account or login with existing credentials'}
        </p>
      </div>
    </div>
  );
}

export default Login;
