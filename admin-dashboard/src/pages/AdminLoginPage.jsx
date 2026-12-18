import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, Eye, EyeOff, AlertCircle, ServerCrash } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { ApiService } from '../data/apiService';

export default function AdminLoginPage() {
  const { login, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setError(result.error || 'Invalid credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-charcoal-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-charcoal-900 border border-gold-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 p-0.5 shadow-gold-glow mx-auto mb-4 flex items-center justify-center">
            <div className="w-full h-full bg-charcoal-950 rounded-[14px] flex items-center justify-center">
              <span className="font-serif font-black text-2xl gold-gradient-text">M</span>
            </div>
          </div>
          <h1 className="font-serif font-bold text-2xl text-warm-50">
            MNL GROUP
          </h1>
          <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold mt-1">
            Admin Management Console
          </p>
        </div>

        {!ApiService.isConfigured ? (
          <div className="mb-6 p-4 rounded-xl bg-amber-950/50 border border-amber-500/40 text-xs text-amber-200 space-y-1">
            <div className="flex items-center gap-2 text-amber-400 font-semibold">
              <ServerCrash className="w-4 h-4 shrink-0" />
              <span>Backend API URL Not Configured</span>
            </div>
            <p className="text-[11px] text-amber-200/80 leading-relaxed">
              Set <code className="text-amber-300">VITE_API_URL</code> in your environment (e.g.{' '}
              <code className="text-amber-300">http://localhost:5000</code> locally or your Render URL on Vercel) to enable authentication.
            </p>
          </div>
        ) : (
          <div className="mb-6 p-4 rounded-xl bg-charcoal-850 border border-charcoal-700/80 text-xs text-warm-300 space-y-1">
            <div className="flex items-center gap-2 text-gold-400 font-semibold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Protected Administrator Access</span>
            </div>
            <p className="text-[11px] text-warm-400 leading-relaxed">
              Authenticated via encrypted JWT sessions against the MNL GROUP backend. Credentials are never stored in browser storage.
            </p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-warm-300 font-semibold mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-warm-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@mnlgroup.com"
                autoComplete="email"
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-charcoal-850 border border-charcoal-700 focus:border-gold-500 focus:outline-none text-warm-100 text-sm transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-warm-300 font-semibold mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-warm-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter administrator password"
                autoComplete="current-password"
                required
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-charcoal-850 border border-charcoal-700 focus:border-gold-500 focus:outline-none text-warm-100 text-sm transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-warm-400 hover:text-warm-100"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 disabled:opacity-60 text-charcoal-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 gold-glow-btn transition-all duration-300 mt-2"
          >
            {loading ? (
              <span>Verifying Credentials...</span>
            ) : (
              <>
                <span>Sign In to Admin Portal</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
