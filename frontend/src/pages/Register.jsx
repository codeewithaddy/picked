import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(username, email, password);
      navigate('/');
    } catch (err) {
      // Error is handled by store
    }
  };

  return (
    <div className="w-full max-w-md px-6 py-12 flex flex-col items-center">
      <h1 className="text-3xl font-medium tracking-tight mb-8">join picked.</h1>
      
      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
        {error && (
          <div className="p-3 rounded-md bg-danger/20 border border-danger text-danger text-sm font-medium">
            {error}
          </div>
        )}
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-secondary">Username</label>
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-bg-surface border border-border-dim rounded-cards p-3 text-text-primary focus:outline-none focus:border-accent transition-colors"
            required
            minLength={3}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-secondary">Email</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-bg-surface border border-border-dim rounded-cards p-3 text-text-primary focus:outline-none focus:border-accent transition-colors"
            required
          />
        </div>
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-secondary">Password</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-bg-surface border border-border-dim rounded-cards p-3 text-text-primary focus:outline-none focus:border-accent transition-colors"
            required
            minLength={6}
          />
        </div>
        
        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full mt-4 py-3 bg-accent hover:bg-accent-glow border border-accent rounded-cards text-text-primary font-medium tracking-wide transition-all disabled:opacity-50"
        >
          {isLoading ? 'registering...' : 'register'}
        </button>
      </form>
      
      <p className="mt-8 text-sm text-text-secondary">
        already have an account? <Link to="/login" className="text-accent hover:underline">log in</Link>
      </p>
    </div>
  );
}
