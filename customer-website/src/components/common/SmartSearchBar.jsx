import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  MapPin,
  Layers,
  Briefcase,
  Image as ImageIcon,
  FileText,
  SlidersHorizontal
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { searchWebsite } from '../../utils/searchEngine';
import { ServiceIcon } from '../../pages/ServiceDetailPage';

const QUICK_SEARCH_CHIPS = [
  'House Construction',
  'Modular Kitchen',
  '3D House Design',
  'Painting',
  'Waterproofing',
  'Gomti Nagar',
  'Kanpur',
];

function TypeBadgeIcon({ item }) {
  if (item.icon) return <ServiceIcon name={item.icon} className="w-4 h-4" />;
  switch (item.type) {
    case 'Location':
      return <MapPin className="w-4 h-4" />;
    case 'Project':
      return <Briefcase className="w-4 h-4" />;
    case 'Gallery':
      return <ImageIcon className="w-4 h-4" />;
    case 'Tool':
      return <SlidersHorizontal className="w-4 h-4" />;
    case 'Service Category':
      return <Layers className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
}

export default function SmartSearchBar({
  variant = 'homepage',
  initialQuery = '',
  autoFocus = false,
  onClose,
  showChips = false,
}) {
  const siteData = useSite();
  const navigate = useNavigate();

  const [query, setQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setQuery(initialQuery);
    setDebouncedQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  // Short debounce (150ms) to keep typing crisp and avoid redundant filtering
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 150);
    return () => clearTimeout(timer);
  }, [query]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    if (!debouncedQuery || debouncedQuery.trim().length < 2) return [];
    return searchWebsite(debouncedQuery, siteData, 8);
  }, [debouncedQuery, siteData]);

  const navigateToTarget = (url) => {
    setIsOpen(false);
    setActiveIndex(-1);
    if (onClose) onClose();

    if (url.includes('#')) {
      const [basePath, hash] = url.split('#');
      navigate(basePath || '/');
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      navigate(url);
    }
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    // If keyboard arrow selected a specific suggestion, open it directly
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      navigateToTarget(suggestions[activeIndex].url);
      return;
    }

    setIsOpen(false);
    setActiveIndex(-1);
    if (onClose) onClose();
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      if (onClose) onClose();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) setIsOpen(true);
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    }
  };

  const handleClear = () => {
    setQuery('');
    setDebouncedQuery('');
    setActiveIndex(-1);
    if (inputRef.current) inputRef.current.focus();
  };

  const handleChipClick = (term) => {
    setQuery(term);
    setDebouncedQuery(term);
    navigate(`/search?q=${encodeURIComponent(term)}`);
    setIsOpen(false);
    if (onClose) onClose();
  };

  const showDropdown = isOpen && query.trim().length >= 2;

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={handleSearchSubmit}
        role="search"
        aria-label="Search MNL GROUP services and locations"
        className={`flex items-center w-full rounded-2xl bg-charcoal-900 border transition-all duration-200 shadow-xl ${
          isOpen
            ? 'border-gold-500 ring-2 ring-gold-500/20'
            : 'border-gold-500/35 hover:border-gold-500/60'
        }`}
      >
        <div className="pl-4 pr-2 text-gold-400 shrink-0 flex items-center">
          <Search className="w-5 h-5" />
        </div>

        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => {
            if (query.trim().length >= 2) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="What service are you looking for?"
          aria-label="What service are you looking for?"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          autoComplete="off"
          className={`w-full bg-transparent text-warm-50 placeholder:text-warm-400 focus:outline-none ${
            variant === 'homepage' ? 'py-4 text-sm sm:text-base' : 'py-3 text-sm'
          }`}
        />

        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="p-2 text-warm-400 hover:text-gold-400 transition shrink-0"
            aria-label="Clear search"
            title="Clear"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <button
          type="submit"
          className={`m-1.5 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 font-bold text-xs uppercase tracking-wider shrink-0 flex items-center gap-1.5 transition shadow-gold-glow ${
            variant === 'homepage' ? 'py-3' : 'py-2.5'
          }`}
        >
          <span>Search</span>
          <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
        </button>
      </form>

      {/* Quick Search Suggestion Chips (Optional on Homepage) */}
      {showChips && (
        <div className="mt-3.5 flex items-center justify-center flex-wrap gap-2 text-xs">
          <span className="text-warm-400 text-[11px] uppercase tracking-wider font-semibold mr-1">
            Popular:
          </span>
          {QUICK_SEARCH_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleChipClick(chip)}
              className="px-3 py-1 rounded-full bg-charcoal-850 hover:bg-gold-500 text-warm-300 hover:text-charcoal-950 border border-charcoal-700 hover:border-gold-500 transition text-[11px] font-medium"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Live Suggestions Dropdown */}
      {showDropdown && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl bg-charcoal-900 border border-gold-500/40 shadow-2xl overflow-hidden max-h-[65vh] overflow-y-auto"
        >
          {suggestions.length === 0 ? (
            <div className="p-5 text-center space-y-2">
              <p className="text-sm text-warm-200 font-medium">
                No instant suggestions found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-warm-400">
                Press Enter to see related services or contact us for custom project inquiries.
              </p>
              <button
                type="button"
                onClick={handleSearchSubmit}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-charcoal-850 border border-gold-500/30 text-gold-400 text-xs font-semibold hover:bg-gold-500 hover:text-charcoal-950 transition"
              >
                <span>Open Full Search Results</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div>
              <div className="px-4 py-2.5 bg-charcoal-850/90 border-b border-charcoal-800 flex items-center justify-between text-[11px] text-warm-400">
                <span>Live Suggestions</span>
                <span className="text-gold-400 font-semibold">{suggestions.length} matches</span>
              </div>

              <div className="divide-y divide-charcoal-800/80">
                {suggestions.map((item, idx) => {
                  const isHighlighted = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isHighlighted}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigateToTarget(item.url)}
                      className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition ${
                        isHighlighted
                          ? 'bg-gold-500/15 text-warm-50'
                          : 'hover:bg-charcoal-850/80 text-warm-200'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                            isHighlighted
                              ? 'bg-gold-500 text-charcoal-950 border-gold-500'
                              : 'bg-charcoal-850 text-gold-400 border-charcoal-700'
                          }`}
                        >
                          <TypeBadgeIcon item={item} />
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-warm-50 truncate">
                              {item.title}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-charcoal-800 text-[10px] uppercase tracking-wider text-gold-400 font-semibold shrink-0">
                              {item.type}
                            </span>
                          </div>
                          <p className="text-xs text-warm-400 truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <ArrowRight className="w-4 h-4 text-gold-400 shrink-0 opacity-75" />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleSearchSubmit}
                className="w-full px-4 py-3 bg-charcoal-850 hover:bg-charcoal-800 border-t border-charcoal-800 text-xs font-semibold text-gold-400 flex items-center justify-center gap-2 transition"
              >
                <span>View all results for &ldquo;{query.trim()}&rdquo;</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
