/**
 * HeroSlider: 메인 페이지 상단 영화 슬라이드
 * - 자동 회전 (5초마다)
 * - 터치/마우스 드래그 미지원 (단순 구현)
 * - 점 네비게이션
 */

"use client";

import { useEffect, useState } from "react";
import { Movie } from "@/app/types/tmdb";
import { getBackdropUrl, getStarRating } from "@/app/lib/tmdb";
import Image from "next/image";
import Link from "next/link";

interface HeroSliderProps {
  movies: Movie[];
}

export default function HeroSlider({ movies }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // 자동 슬라이드 (5초마다)
  useEffect(() => {
    if (!isAutoPlay || movies.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % movies.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlay, movies.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
    // 3초 후 자동 슬라이드 재개
    setTimeout(() => setIsAutoPlay(true), 3000);
  };

  if (movies.length === 0) return null;

  const movie = movies[currentIndex];
  const starRating = getStarRating(movie.vote_average);
  const backdropUrl = getBackdropUrl(movie.backdrop_path);

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-lg" onMouseEnter={() => setIsAutoPlay(false)} onMouseLeave={() => setIsAutoPlay(true)}>
      {/* 배경 이미지 */}
      <Image src={backdropUrl} alt={movie.title} fill className="object-cover" priority sizes="100vw" />

      {/* 어두운 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      {/* 컨텐츠 */}
      <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 text-white">
        <div className="max-w-2xl">
          {/* 제목 */}
          <h1 className="text-3xl sm:text-5xl font-bold mb-3 line-clamp-3">{movie.title}</h1>

          {/* 메타 정보 */}
          <div className="flex flex-wrap items-center gap-4 mb-4 text-sm sm:text-base">
            <div className="flex items-center gap-1">
              <span>⭐</span>
              <span className="font-semibold">{starRating.toFixed(1)}/5</span>
            </div>
            {movie.release_date && <span className="text-zinc-400">📅 {new Date(movie.release_date).getFullYear()}</span>}
            <span className="text-zinc-400">👥 {movie.vote_count.toLocaleString()}명</span>
          </div>

          {/* 설명 */}
          <p className="text-sm sm:text-base text-zinc-300 mb-6 line-clamp-2">{movie.overview || "시놉시스가 준비 중입니다."}</p>

          {/* 버튼 */}
          <div className="flex gap-3">
            <Link href={`/movies/${movie.id}`} className="px-6 py-2 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-colors inline-flex items-center gap-2">
              <span>▶️</span> 상세보기
            </Link>
            <button className="px-6 py-2 bg-white/20 text-white rounded-full font-semibold hover:bg-white/30 transition-colors">➕ 찜하기</button>
          </div>
        </div>
      </div>

      {/* 점 네비게이션 */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? "bg-red-600 w-8" : "bg-white/50 hover:bg-white/70"}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
