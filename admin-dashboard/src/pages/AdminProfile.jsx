import React, { useState, useEffect } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { ApiService } from '../data/apiService';
import ImageUploadField from '../components/ImageUploadField';
import { KeyRound, LogOut, CheckCircle2, Server, AlertCircle, User, Save } from 'lucide-react';

export default function AdminProfile() {
  const { adminUser, logout, updateProfile, changePassword } = useAdminAuth();
  const [health, setHealth] = useState(null);
  const [healthLoading, setHealthLoading] = useState(false);

  const [name, setName] = useState(adminUser?.name || '');
  const [email, setEmail] = useState(adminUser?.email || '');
  const [avatar, setAvatar] = useState(adminUser?.avatar || '');
  const [profileStatus, setProfileStatus] = useState({ type: '', message: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState({ type: '', message: '' });
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    setName(adminUser?.name || '');
    setEmail(adminUser?.email || '');
    setAvatar(adminUser?.avatar || '');
  }, [adminUser]);

  useEffect(() => {
    if (!ApiService.isConfigured) return;
    setHealthLoading(true);
    ApiService.checkHealth()
      .then((res) => setHealth(res))
      .catch(() => setHealth({ success: false }))
      .finally(() => setHealthLoading(false));
  }, []);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileStatus({ type: '', message: '' });
    setSavingProfile(true);
    try {
      await updateProfile({
        name: name.trim(),
        email: email.trim(),
        avatar: avatar.trim(),
      });
      setProfileStatus({ type: 'success', message: 'Administrator profile & photo updated in database.' });
    } catch (err) {
      setProfileStatus({ type: 'error', message: err.message || 'Failed to update profile.' });
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordStatus({ type: '', message: '' });
    if (newPassword.length < 8) {
      setPasswordStatus({ type: 'error', message: 'New password must be at least 8 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'error', message: 'New password and confirmation do not match.' });
      return;
    }
    setSavingPassword(true);
    try {
      await changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordStatus({ type: 'success', message: 'Password updated securely in database.' });
    } catch (err) {
      setPasswordStatus({ type: 'error', message: err.message || 'Failed to update password.' });
    } finally {
      setSavingPassword(false);
    }
  };

  const apiUrl = import.meta.env.VITE_API_URL || 'Not Configured';

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-serif font-bold text-white">Administrator Profile & System</h1>
        <p className="text-sm text-gray-400 mt-1">
          Manage your active JWT session, account credentials, and inspect backend infrastructure health.
        </p>
      </div>

      {/* Profile Header Card */}
      <div className="bg-[#121316] border border-[#23262d] rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#23262d] pb-6">
          <div className="flex items-center gap-4">
            {adminUser?.avatar ? (
              <img
                src={adminUser.avatar}
                alt={adminUser?.name || 'Administrator'}
                className="w-16 h-16 rounded-2xl object-cover border border-[#c5a059]/40 shadow-lg shadow-[#c5a059]/15"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#c5a059] to-[#d4af37] flex items-center justify-center text-black font-bold text-2xl shadow-lg shadow-[#c5a059]/20 font-serif">
                {adminUser?.name ? adminUser.name.charAt(0).toUpperCase() : 'A'}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-serif font-semibold text-white">
                  {adminUser?.name || 'Administrator'}
                </h2>
                <span className="text-[10px] tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/30 font-semibold">
                  {adminUser?.role || 'Super Administrator'}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">{adminUser?.email}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 hover:bg-rose-500/25 transition text-sm font-semibold w-fit"
          >
            <LogOut size={16} />
            <span>Sign Out Session</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#181a1f] border border-[#2b2e37] space-y-1">
            <div className="text-gray-400">Authentication Method</div>
            <div className="font-mono text-white text-xs">JWT Bearer Token (Session Scoped)</div>
          </div>
          <div className="p-4 rounded-xl bg-[#181a1f] border border-[#2b2e37] space-y-1">
            <div className="text-gray-400">Last Login</div>
            <div className="text-white text-xs">{adminUser?.lastLogin || 'Current Session'}</div>
          </div>
        </div>
      </div>

      {/* Edit Profile */}
      <form onSubmit={handleProfileSubmit} className="bg-[#121316] border border-[#23262d] rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-serif font-semibold text-white flex items-center gap-2">
          <User className="text-[#c5a059]" size={18} />
          Update Profile Details
        </h2>

        {profileStatus.message && (
          <div
            className={`flex items-center gap-2 p-3 rounded-xl text-xs border ${
              profileStatus.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            {profileStatus.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            <span>{profileStatus.message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181a1f] border border-[#2b2e37] text-white text-sm focus:border-[#c5a059] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181a1f] border border-[#2b2e37] text-white text-sm focus:border-[#c5a059] focus:outline-none"
            />
          </div>
        </div>

        <ImageUploadField
          label="Profile Photo"
          value={avatar}
          onChange={setAvatar}
          folder="mnl-group/admin"
          accept="image/*"
          helpText="Upload a profile photo (JPEG, PNG, WEBP) via Cloudinary or paste an image URL."
        />

        <button
          type="submit"
          disabled={savingProfile}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-semibold text-xs uppercase tracking-wider transition disabled:opacity-60"
        >
          <Save size={14} />
          <span>{savingProfile ? 'Saving...' : 'Save Profile'}</span>
        </button>
      </form>

      {/* Change Password */}
      <form onSubmit={handlePasswordSubmit} className="bg-[#121316] border border-[#23262d] rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-serif font-semibold text-white flex items-center gap-2">
          <KeyRound className="text-[#c5a059]" size={18} />
          Change Administrator Password
        </h2>

        {passwordStatus.message && (
          <div
            className={`flex items-center gap-2 p-3 rounded-xl text-xs border ${
              passwordStatus.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            {passwordStatus.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            <span>{passwordStatus.message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181a1f] border border-[#2b2e37] text-white text-sm focus:border-[#c5a059] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">New Password (min 8 chars)</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={8}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181a1f] border border-[#2b2e37] text-white text-sm focus:border-[#c5a059] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181a1f] border border-[#2b2e37] text-white text-sm focus:border-[#c5a059] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={savingPassword}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#c5a059]/40 text-[#c5a059] hover:bg-[#c5a059]/10 font-semibold text-xs uppercase tracking-wider transition disabled:opacity-60"
        >
          <KeyRound size={14} />
          <span>{savingPassword ? 'Updating...' : 'Update Password'}</span>
        </button>
      </form>

      {/* Backend Infrastructure Status */}
      <div className="bg-[#121316] border border-[#23262d] rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-serif font-semibold text-white flex items-center gap-2">
          <Server className="text-[#c5a059]" size={18} />
          Backend Infrastructure Status
        </h2>

        <div className="p-4 rounded-xl bg-[#181a1f] border border-[#2b2e37] space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">API Endpoint (`VITE_API_URL`):</span>
            <span className="px-2 py-0.5 rounded bg-[#2b2e37] text-gray-200 font-mono text-[11px]">
              {healthLoading ? 'Checking...' : health?.success ? 'Online' : ApiService.isConfigured ? 'Configured' : 'Missing'}
            </span>
          </div>
          <div className="font-mono text-white break-all">{apiUrl}</div>

          {health && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#2b2e37]">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Neon PostgreSQL:</span>
                <span className={health.database === 'connected' ? 'text-emerald-400 font-semibold' : 'text-amber-400'}>
                  {health.database || 'Unknown'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Cloudinary Media:</span>
                <span className={health.cloudinary === 'configured' ? 'text-emerald-400 font-semibold' : 'text-amber-400'}>
                  {health.cloudinary || 'Not Configured'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
