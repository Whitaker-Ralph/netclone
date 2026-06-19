"use client";

import { useEffect, useState } from "react";
import Header from "@/app/components/Header";
import { getMovieDetail, getMovieVideos, getYouTubeTrailerUrl, getBackdropUrl, getStarRating } from "@/app/lib/tmdb";
import { MovieDetail, MovieVideos } from "@/app/types/tmdb";
import Image from "next/image";
import Link from "next/link";

interface MovieDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function MovieDetailPage({ params }: MovieDetailPageProps) {
  const [movieId, setMovieId] = useState<number | null>(null);
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [videos, setVideos] = useState<MovieVideos | null>(null);
  const [trailerUrl, setTrailerUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const resolvedParams = await params;
        setMovieId(Number(resolvedParams.id));
      } catch (err) {
        console.error("❌ 파라미터 해석 오류:", err);
      }
    })();
  }, [params]);

  useEffect(() => {
    if (!movieId) return;

    const fetchMovieData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const [movieData, videosData] = await Promise.all([getMovieDetail(movieId), getMovieVideos(movieId)]);

        setMovie(movieData);
        setVideos(videosData);

        // YouTube 예고편 추출
        const trailer = getYouTubeTrailerUrl(videosData);
        setTrailerUrl(trailer);
      } catch (err) {
        console.error("❌ 영화 상세 정보 조회 실패:", err);
        setError("영화 정보를 불러올 수 없습니다.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieData();
  }, [movieId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="max-w-5xl mx-auto px-4 py-20">
          <div className="space-y-4">
            <div className="h-64 bg-gradient-to-b from-zinc-700 to-zinc-800 rounded-lg animate-pulse" />
            <div className="h-4 bg-zinc-700 rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-zinc-700 rounded w-1/2 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="max-w-5xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">😕 오류 발생</h1>
          <p className="text-zinc-400 mb-6">{error || "영화를 찾을 수 없습니다."}</p>
          <Link href="/" className="inline-block px-6 py-2 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-colors">
            돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const starRating = getStarRating(movie.vote_average);
  const backdropUrl = getBackdropUrl(movie.backdrop_path);

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <main className="pb-20">
        {/* 배경 이미지 */}
        <div className="relative h-96 overflow-hidden">
          <Image src={backdropUrl} alt={movie.title} fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>

        {/* 영화 정보 */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-32 mb-12">
            <div className="flex flex-col md:flex-row gap-8">
              {/* 포스터 */}
              <div className="flex-shrink-0">
                <div className="relative w-48 h-72 rounded-lg overflow-hidden shadow-2xl">
                  <Image src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
                </div>
              </div>

              {/* 정보 */}
              <div className="flex-1 pt-32 md:pt-0">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{movie.title}</h1>

                {movie.tagline && <p className="text-xl text-zinc-400 mb-4 italic">"{movie.tagline}"</p>}

                {/* 메타정보 */}
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-zinc-300">
                  {movie.release_date && <span>📅 {new Date(movie.release_date).getFullYear()}년</span>}
                  {movie.runtime && <span>⏱️ {movie.runtime}분</span>}
                  <span>⭐ {starRating.toFixed(1)} / 5</span>
                  <span>👍 {movie.vote_count.toLocaleString()}명</span>
                </div>

                {/* 장르 */}
                {movie.genres && movie.genres.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {movie.genres.map(genre => (
                      <span key={genre.id} className="px-3 py-1 bg-red-600/20 text-red-400 rounded-full text-sm font-semibold">
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* 버튼 */}
                <div className="flex gap-4 mb-8">
                  <button className="px-6 py-2 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-colors">▶️ 시청하기</button>
                  <button className="px-6 py-2 bg-white/20 text-white rounded-full font-semibold hover:bg-white/30 transition-colors">➕ 찜하기</button>
                </div>

                {/* 개요 */}
                <div>
                  <h2 className="text-lg font-semibold text-white mb-2">개요</h2>
                  <p className="text-zinc-300 leading-relaxed">{movie.overview || "정보가 준비 중입니다."}</p>
                </div>
              </div>
            </div>
          </div>

          {/* YouTube 예고편 */}
          {trailerUrl && (
            <div className="mt-16 mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">🎬 예고편</h2>
              <div className="relative w-full bg-black rounded-lg overflow-hidden aspect-video">
                <iframe
                  src={trailerUrl}
                  title="YouTube Trailer"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* 추가 정보 */}
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {/* 제작사 */}
            {movie.production_companies && movie.production_companies.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">제작사</h3>
                <div className="space-y-2">
                  {movie.production_companies.slice(0, 5).map(company => (
                    <p key={company.id} className="text-zinc-300">
                      {company.name}
                      {company.origin_country && <span className="text-zinc-500 ml-2">({company.origin_country})</span>}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* 상태 정보 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">상태</h3>
              <div className="space-y-2">
                <p className="text-zinc-300">
                  <span className="text-white font-semibold">상태:</span> {movie.status}
                </p>
                {movie.release_date && (
                  <p className="text-zinc-300">
                    <span className="text-white font-semibold">개봉일:</span> {new Date(movie.release_date).toLocaleDateString("ko-KR")}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 뒤로가기 */}
          <div className="mt-16">
            <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 text-zinc-400 hover:text-white transition-colors">
              <span>←</span>
              돌아가기
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
