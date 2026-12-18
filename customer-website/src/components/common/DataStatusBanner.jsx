import React from 'react';
import { Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

export default function DataStatusBanner() {
  const { loading, error, refreshSiteData } = useSite();

  if (!loading && !error) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      {loading && (
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-charcoal-900/90 border border-gold-500/20 text-xs text-warm-200">
          <Loader2 className="w-4 h-4 text-gold-400 animate-spin shrink-0" />
          <span>Syncing latest MNL GROUP updates...</span>
        </div>
      )}

      {!loading && error && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={refreshSiteData}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 font-semibold transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}
    </div>
  );
}
