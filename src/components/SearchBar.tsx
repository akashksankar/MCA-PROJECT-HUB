import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight } from 'lucide-react';
import type { SearchSuggestion } from '../utils/searchUtils';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  suggestions: SearchSuggestion[];
  onSelectSuggestion: (suggestion: SearchSuggestion) => void;
  placeholder?: string;
  onSubmit?: () => void;
}

export function SearchBar({
  value,
  onChange,
  suggestions,
  onSelectSuggestion,
  placeholder = 'Search by title, Python, React, RAG, Cybersecurity, IoT...',
  onSubmit,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const showDropdown = focused && value.trim().length > 0 && suggestions.length > 0;

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setFocused(false);
          onSubmit?.();
        }}
        className={`flex items-center w-full bg-white dark:bg-[#1A1B1F] rounded-xl border transition-colors ${
          focused
            ? 'border-[#222225] dark:border-[#F5AF19] ring-2 ring-[#F5AF19]/30'
            : 'border-[#D4D7DD] dark:border-[#2C2F36]'
        }`}
      >
        <Search className="w-5 h-5 ml-4 text-[#56585E] dark:text-[#A1A5B0] shrink-0" />
        <input
          type="search"
          value={value}
          onFocus={() => setFocused(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setFocused(true);
          }}
          placeholder={placeholder}
          aria-label="Search academic projects"
          className="w-full px-3.5 py-3.5 bg-transparent text-sm sm:text-base text-[#222225] dark:text-[#F2F3F5] placeholder:text-[#56585E]/70 dark:placeholder:text-[#A1A5B0]/70 focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="p-2 mr-1 rounded-lg text-[#56585E] hover:text-[#222225] dark:text-[#A1A5B0] dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          className="mr-2 px-4 py-2 rounded-lg bg-[#F5AF19] text-[#1C1C1E] text-xs sm:text-sm font-semibold hover:bg-[#E09C0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Search
        </button>
      </form>

      <AnimatePresence>
        {showDropdown && (
          <motion.ul
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.14 }}
            role="listbox"
            className="absolute z-30 left-0 right-0 mt-2 bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-xl shadow-lg overflow-hidden divide-y divide-[#EAECEF] dark:divide-[#2C2F36]"
          >
            {suggestions.map((item) => (
              <li key={`${item.type}:${item.label}`}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSuggestion(item);
                    setFocused(false);
                  }}
                  className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#F4F5F7] dark:hover:bg-[#22242A] transition-colors cursor-pointer"
                >
                  <span className="text-sm font-medium text-[#222225] dark:text-[#F2F3F5] truncate">
                    {item.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#56585E] dark:text-[#A1A5B0] shrink-0">
                    <span>{item.type}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
