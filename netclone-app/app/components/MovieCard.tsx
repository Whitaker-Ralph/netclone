/**
 * MovieCard: 영화 포스터와 기본 정보를 표시하는 카드
 */

"use client";

import { Movie } from "@/app/types/tmdb";
import { getPosterUrl, getStarRating } from "@/app/lib/tmdb";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const posterUrl = getPosterUrl(movie.poster_path);
  const starRating = getStarRating(movie.vote_average);

  return (
    <Link href={`/movies/${movie.id}`}>
      <div className="group relative cursor-pointer flex flex-col">
        {/* 포스터 이미지 */}
        <div className="relative flex-shrink-0 bg-zinc-800 rounded-lg overflow-hidden w-full aspect-[2/3]">
          {isImageLoading && <div className="absolute inset-0 bg-gradient-to-b from-zinc-700 to-zinc-800 animate-pulse" />}

          <Image
            src={posterUrl}
            alt={movie.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onLoad={() => setIsImageLoading(false)}
            sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 250px"
          />

          {/* 호버 오버레이 */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />

          {/* 우측 하단 별점 */}
          <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-yellow-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            ⭐ {starRating.toFixed(1)}
          </div>
        </div>

        {/* 제목과 개봉일 (하단) */}
        <div className="mt-3 flex-1 min-h-0 flex flex-col justify-start">
          <h3 className="text-sm font-semibold text-white line-clamp-2 group-hover:text-red-500 transition-colors">{movie.title}</h3>
          <p className="text-xs text-zinc-400 mt-1">{movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A"}</p>
        </div>
      </div>
    </Link>
  );
}
