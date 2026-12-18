import React, { useState } from 'react';
import { UploadCloud, Link as LinkIcon, X, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { ApiService } from '../data/apiService';

export default function ImageUploadField({
  label = 'Upload Image / Media',
  value = '',
  onChange,
  onUploadMeta,
  folder = '',
  accept = 'image/*,video/*',
  helpText = 'Supports JPEG, PNG, WEBP, or MP4 formats. Uploaded directly to Cloudinary.',
}) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const uploadOrReadFile = async (file) => {
    if (!file) return;
    setUploadError('');

    if (ApiService.isConfigured) {
      setUploading(true);
      try {
        const result = await ApiService.uploadMedia(file, folder);
        if (result?.url) {
          onChange(result.url);
          if (typeof onUploadMeta === 'function') {
            onUploadMeta(result);
          }
        } else {
          setUploadError('Upload succeeded without a media URL.');
        }
      } catch (err) {
        setUploadError(
          err?.message || 'Cloudinary upload failed. You can also paste an external image URL below.'
        );
      } finally {
        setUploading(false);
      }
      return;
    }

    setUploadError(
      'Backend API URL (VITE_API_URL) is required for Cloudinary upload. Paste an image URL below instead.'
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadOrReadFile(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      uploadOrReadFile(file);
    }
  };

  const isVideo = typeof value === 'string' && (value.startsWith('data:video') || value.endsWith('.mp4'));

  return (
    <div className="space-y-3">
      <label className="block text-xs uppercase tracking-wider text-warm-300 font-semibold">
        {label}
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
          dragActive
            ? 'border-gold-400 bg-gold-500/10'
            : 'border-charcoal-700 hover:border-gold-500/50 bg-charcoal-850/50'
        }`}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleFileChange}
          disabled={uploading}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-wait"
        />
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-charcoal-800 border border-charcoal-700 flex items-center justify-center text-gold-400">
            {uploading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <UploadCloud className="w-6 h-6" />
            )}
          </div>
          <p className="text-sm font-medium text-warm-100">
            {uploading ? (
              'Uploading media to Cloudinary...'
            ) : (
              <>
                <span className="text-gold-400 font-semibold">Click to upload</span> or drag & drop
              </>
            )}
          </p>
          <p className="text-xs text-warm-400">{helpText}</p>
        </div>
      </div>

      {uploadError && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-950/50 border border-amber-500/30 text-amber-200 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
          <span>{uploadError}</span>
        </div>
      )}

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <LinkIcon className="w-4 h-4 text-warm-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste image/Cloudinary URL (e.g. https://res.cloudinary.com/...)"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 focus:border-gold-500 focus:outline-none text-warm-100 text-xs transition"
          />
        </div>
      </div>

      {value && (
        <div className="relative rounded-xl overflow-hidden border border-charcoal-700 bg-charcoal-950 p-2 flex items-center gap-3">
          {isVideo ? (
            <video src={value} className="w-20 h-14 object-cover rounded-lg" controls />
          ) : (
            <img
              src={value}
              alt="Preview"
              className="w-20 h-14 object-cover rounded-lg bg-charcoal-800"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Media Ready</span>
            </div>
            <p className="text-[11px] text-warm-400 truncate mt-0.5">{value}</p>
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="p-1.5 rounded-lg bg-charcoal-800 hover:bg-red-950/80 hover:text-red-400 text-warm-400 transition"
            title="Remove media"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
