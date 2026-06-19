/**
 * Header: 상단 네비게이션 바 (로고 + 검색)
 */

"use client";

import SearchBar from "./SearchBar";
import Link from "next/link";

interface HeaderProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export default function Header({ onSearch, searchQuery = "" }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-b from-black/80 via-black/50 to-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* 로고 */}
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="text-red-600 font-bold text-2xl">N</div>
              <span className="text-white font-bold hidden sm:inline text-sm">Netflix Admin Clone</span>
            </div>
          </Link>

          {/* 검색바 */}
          <div className="flex-1 max-w-md">
            <SearchBar onSearch={onSearch} initialQuery={searchQuery} />
          </div>

          {/* 네비게이션 메뉴 (우측) */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/?category=now_playing" className="text-white/70 hover:text-white text-sm transition-colors">
              새로운 콘텐츠
            </Link>
            <Link href="/?category=popular" className="text-white/70 hover:text-white text-sm transition-colors">
              인기
            </Link>
            <Link href="/?category=top_rated" className="text-white/70 hover:text-white text-sm transition-colors">
              평가 높음
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
