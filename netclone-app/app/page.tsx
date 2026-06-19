"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "@/app/components/Header";
import HeroSlider from "@/app/components/HeroSlider";
import MovieCard from "@/app/components/MovieCard";
import { searchMovies, getNowPlayingMovies, getPopularMovies, getTopRatedMovies } from "@/app/lib/tmdb";
import { Movie } from "@/app/types/tmdb";

export default function Home() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const category = searchParams.get("category") || "popular";

  const [movies, setMovies] = useState<Movie[]>([]);
  const [heroMovies, setHeroMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        setError(null);

        let data;

        if (searchQuery) {
          // 검색 모드
          const result = await searchMovies(searchQuery);
          data = result.results;
          setHeroMovies([]);
        } else {
          // 카테고리 모드
          let result;
          switch (category) {
            case "now_playing":
              result = await getNowPlayingMovies();
              break;
            case "top_rated":
              result = await getTopRatedMovies();
              break;
            case "popular":
            default:
              result = await getPopularMovies();
              break;
          }
          data = result.results;
          // 히어로 슬라이더용 상위 3개
          setHeroMovies(data?.slice(0, 3) || []);
        }

        setMovies(data || []);

        if (!data || data.length === 0) {
          setError("검색 결과가 없습니다.");
        }
      } catch (err) {
        console.error("❌ 영화 데이터 조회 실패:", err);
        setError("데이터를 불러올 수 없습니다. 잠시 후 다시 시도해주세요.");
        setMovies([]);
        setHeroMovies([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [searchQuery, category]);

  const handleSearch = (query: string) => {
    const params = new URLSearchParams();
    if (query) params.set("search", query);
    window.history.pushState(null, "", `/?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-black">
      <Header onSearch={handleSearch} searchQuery={searchQuery} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!searchQuery && !isLoading && heroMovies.length > 0 && (
          <div className="mb-12">
            <HeroSlider movies={heroMovies} />
          </div>
        )}

        <div className="mb-8">
          {searchQuery ? (
            <h1 className="text-3xl font-bold text-white">
              '<span className="text-red-600">{searchQuery}</span>' 검색 결과
            </h1>
          ) : (
            <h1 className="text-3xl font-bold text-white">{category === "now_playing" ? "🎬 지금 상영 중" : category === "top_rated" ? "⭐ 높은 평점" : "🔥 인기 영화"}</h1>
          )}
          <p className="text-zinc-400 mt-2">{movies.length > 0 ? `총 ${movies.length}개 영화 찾음` : ""}</p>
        </div>

        {isLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="aspect-[2/3] bg-gradient-to-b from-zinc-700 to-zinc-800 rounded-lg animate-pulse" />
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-6xl mb-4">😕</div>
            <h2 className="text-2xl font-bold text-white mb-2">{error}</h2>
            <p className="text-zinc-400 mb-6">다른 검색어를 시도해보세요.</p>
            <a href="/" className="px-6 py-2 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-colors">
              홈으로 돌아가기
            </a>
          </div>
        )}

        {!isLoading && !error && movies.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {!isLoading && !error && movies.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-6xl mb-4">🎥</div>
            <h2 className="text-2xl font-bold text-white mb-2">검색 결과가 없습니다</h2>
            <p className="text-zinc-400">다른 검색어를 입력해보세요.</p>
          </div>
        )}
      </main>
    </div>
  );
}
