/**
 * SearchBar: 영화 검색 입력창
 */

"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  initialQuery?: string;
}

export default function SearchBar({ onSearch, initialQuery = "" }: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();

  const handleSearch = useCallback(() => {
    if (query.trim()) {
      if (onSearch) {
        onSearch(query);
      } else {
        router.push(`/?search=${encodeURIComponent(query)}`);
      }
    }
  }, [query, onSearch, router]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    } else if (e.key === "Escape") {
      setQuery("");
      setIsFocused(false);
    }
  };

  return (
    <div className="relative w-full max-w-md">
      <div
        className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-300 ${
          isFocused ? "bg-white/20 border border-white/30" : "bg-white/10 border border-white/10 hover:bg-white/15"
        }`}
      >
        {/* 검색 아이콘 */}
        <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>

        {/* 입력창 */}
        <input
          type="text"
          placeholder="영화, 배우, 감독 검색..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="flex-1 bg-transparent text-white placeholder-white/50 outline-none text-sm"
        />

        {/* 초기화 버튼 */}
        {query && (
          <button onClick={() => setQuery("")} className="p-1 hover:bg-white/20 rounded-full transition-colors" title="초기화">
            <svg className="w-4 h-4 text-white/70" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}

        {/* 검색 버튼 */}
        <button
          onClick={handleSearch}
          disabled={!query.trim()}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
            query.trim() ? "bg-red-600 text-white hover:bg-red-700 cursor-pointer" : "bg-white/10 text-white/50 cursor-not-allowed"
          }`}
        >
          검색
        </button>
      </div>
    </div>
  );
}
